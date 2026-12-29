/* Enterprise dashboard add-on.
 * Uses only existing read-only RAML resources. It does not alter banking operation flows.
 * Customer data is fetched only after an explicit account-number lookup and is not persisted.
 */
(function () {
  "use strict";

  const grid = document.getElementById("operation-grid");
  if (!grid) return;

  const esc = value => String(value == null ? "" : value).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));

  const money = value => {
    const amount = Number(value);
    return Number.isFinite(amount)
      ? new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(amount)
      : "Not provided by API";
  };

  const asArray = value => {
    if (Array.isArray(value)) return value;
    if (value && Array.isArray(value.data)) return value.data;
    if (value && Array.isArray(value.transactions)) return value.transactions;
    if (value && Array.isArray(value.items)) return value.items;
    return [];
  };

  function addDashboard() {
    const title = document.getElementById("section-title");
    if (!title || title.textContent.trim() !== "Dashboard" || document.getElementById("enterprise-insights")) return;

    const panel = document.createElement("article");
    panel.className = "op-card enterprise-insights";
    panel.id = "enterprise-insights";
    panel.innerHTML = `
      <div class="enterprise-heading">
        <div><span class="eyebrow">ENTERPRISE INTELLIGENCE</span><h3>Banking insight workspace</h3>
        <p>Read-only customer and transaction insights using your existing MuleSoft GET endpoints.</p></div>
        <span class="enterprise-tag">LIVE API DATA</span>
      </div>
      <div class="enterprise-feature-grid">
        <div class="enterprise-feature"><span class="enterprise-feature-icon">◈</span><div><strong>Customer 360</strong><small>Account profile and balance overview</small></div></div>
        <div class="enterprise-feature"><span class="enterprise-feature-icon">↗</span><div><strong>Transaction intelligence</strong><small>Credit/debit summaries from returned records</small></div></div>
        <div class="enterprise-feature"><span class="enterprise-feature-icon">⌁</span><div><strong>Operational transparency</strong><small>Original API status and response details</small></div></div>
      </div>
      <form id="enterprise-account-form" class="enterprise-lookup">
        <label for="enterprise-account-number">Customer account number</label>
        <div class="enterprise-lookup-row"><input id="enterprise-account-number" name="accountNumber" autocomplete="off" inputmode="numeric" placeholder="Enter account number" required>
        <button class="primary" type="submit">Load customer insights</button></div>
        <small>Uses GET /accounts/{accountNumber} and GET /accounts/{accountNumber}/transactions. No account data is stored in the browser by this feature.</small>
      </form>
      <div id="enterprise-result" class="enterprise-result" aria-live="polite"><div class="enterprise-empty">Enter an account number to retrieve live customer and transaction information.</div></div>`;
    grid.appendChild(panel);

    panel.querySelector("#enterprise-account-form").addEventListener("submit", loadCustomer);
  }

  async function getJson(path) {
    const response = await fetch("/api" + path, { method: "GET", headers: { Accept: "application/json" } });
    const raw = await response.text();
    let data;
    try { data = raw ? JSON.parse(raw) : null; } catch (_) { data = raw; }
    if (!response.ok) {
      const message = data && typeof data === "object" && (data.message || data.error);
      throw new Error((message ? String(message) : "HTTP " + response.status) + " (HTTP " + response.status + ")");
    }
    return data;
  }

  function transactionType(item) {
    return String(item.type || item.transactionType || item.transaction_type || item.mode || "").toUpperCase();
  }
  function transactionAmount(item) {
    const value = Number(item.amount);
    return Number.isFinite(value) ? value : 0;
  }
  function transactionDate(item) {
    const value = item.timestamp || item.createdAt || item.transactionDate || item.date;
    if (!value) return "Date not supplied";
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? String(value) : parsed.toLocaleString();
  }

  async function loadCustomer(event) {
    event.preventDefault();
    const input = document.getElementById("enterprise-account-number");
    const button = event.currentTarget.querySelector("button");
    const result = document.getElementById("enterprise-result");
    const accountNumber = input.value.trim();
    if (!accountNumber) return;
    button.disabled = true;
    button.textContent = "Loading…";
    result.innerHTML = '<div class="enterprise-empty">Retrieving account and transaction records from MuleSoft…</div>';
    try {
      const encoded = encodeURIComponent(accountNumber);
      const responses = await Promise.all([
        getJson("/accounts/" + encoded),
        getJson("/accounts/" + encoded + "/transactions")
      ]);
      const account = responses[0] && typeof responses[0] === "object" ? responses[0] : {};
      const transactions = asArray(responses[1]);
      const credits = transactions.filter(t => /CREDIT|DEPOSIT|SALARY|CR/i.test(transactionType(t))).reduce((sum, t) => sum + transactionAmount(t), 0);
      const debits = transactions.filter(t => /DEBIT|WITHDRAW|TRANSFER|PAYMENT|DR/i.test(transactionType(t))).reduce((sum, t) => sum + transactionAmount(t), 0);
      const masked = accountNumber.length > 4 ? "•••• " + accountNumber.slice(-4) : "••••";
      const name = account.FullName || account.fullName || account.customerName || "Not provided by API";
      const status = account.status || "Not provided by API";
      const balance = account.balance !== undefined ? money(account.balance) : "Not provided by API";
      const rows = transactions.length ? transactions.map(t => `<tr><td>${esc(transactionDate(t))}</td><td>${esc(transactionType(t) || "Not specified")}</td><td>${esc(money(t.amount))}</td><td>${esc(t.balance !== undefined ? money(t.balance) : "—")}</td></tr>`).join("") : '<tr><td colspan="4">No transaction records were returned by the API.</td></tr>';
      result.innerHTML = `
        <div class="enterprise-customer-head"><div><span class="enterprise-label">CUSTOMER ACCOUNT</span><h4>${esc(name)}</h4><p>${esc(masked)} · ${esc(status)}</p></div><div class="enterprise-balance"><span>Available balance</span><strong>${esc(balance)}</strong></div></div>
        <div class="enterprise-kpis">
          <div><span>Transactions returned</span><strong>${transactions.length}</strong></div>
          <div><span>Recognised credits</span><strong>${esc(money(credits))}</strong></div>
          <div><span>Recognised debits</span><strong>${esc(money(debits))}</strong></div>
        </div>
        <div class="enterprise-table-heading"><strong>Transaction activity</strong><span>Source: existing account transaction endpoint</span></div>
        <div class="enterprise-table-wrap"><table><thead><tr><th>Date</th><th>Type</th><th>Amount</th><th>Balance</th></tr></thead><tbody>${rows}</tbody></table></div>
        <p class="enterprise-footnote">Credit/debit totals are indicative classifications based on transaction type text returned by the API. Unrecognised transaction types are excluded. No transaction or account data has been modified.</p>`;
    } catch (error) {
      result.innerHTML = '<div class="enterprise-error"><strong>Customer insights could not be loaded.</strong><p>' + esc(error.message) + '</p><small>Confirm the account number and check that the existing MuleSoft GET endpoints are available. No write operation was sent.</small></div>';
    } finally {
      button.disabled = false;
      button.textContent = "Load customer insights";
    }
  }

  const observer = new MutationObserver(addDashboard);
  observer.observe(grid, { childList: true });
  addDashboard();
})();