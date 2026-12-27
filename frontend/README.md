# Universal Banking Operations Console

A responsive, no-framework frontend for the existing MuleSoft Universal Banking API. The UI is driven by the RAML contract in `../src/main/resources/api/universal-banking-all-services-sapi.raml`.

## Start locally

Prerequisites: Node.js 18+ and the MuleSoft application running on port 8081.

From PowerShell:

```powershell
cd frontend
npm start
```

Open **http://localhost:5173**. The included Node.js server serves the frontend and proxies same-origin `/api/*` requests to `http://localhost:8081/*`. This avoids browser CORS restrictions during local development without changing your existing MuleSoft flows or listener configuration.

To point the proxy to another API host:

```powershell
$env:API_ORIGIN = "https://your-mulesoft-api-host"
npm start
```

If you host the static frontend separately (for example, GitHub Pages), set the API base URL in the UI to your deployed MuleSoft API URL. The API host must allow that frontend origin through its CORS policy. Do not put credentials, API tokens or customer secrets in frontend source code.

## Included modules

- Dashboard and `GET /health`
- Accounts: create, list, get, update, delete, deposit, withdraw, transaction history
- OTP: generate and verify
- Payments: UPI, IMPS, NEFT, RTGS
- Cards: create and list
- Loans: apply, list, retrieve by application ID
- Fixed and recurring deposits: create and list
- Beneficiaries: add, list, get, delete
- Money transfers: create and history
- Salary: credit, history, retrieve by salary ID
- WhatsApp assistance

All operations submit requests to the existing API. The interface does not simulate successful transactions. It displays the HTTP status and response returned by MuleSoft.

## Notes

- Request body fields, query parameters, path parameters and enum values follow the repository RAML contract.
- The WhatsApp token is entered at runtime and sent only as the RAML query parameter; it is not saved by the frontend.
- Destructive operations ask for confirmation.
- Use synthetic test accounts and amounts. These API payment flows are application-side demonstrations, not certified live UPI/IMPS/NEFT/RTGS network connectivity.
- The API contract currently does not define authentication for all operations. Do not expose sensitive operations publicly without appropriate authentication, authorization, TLS, rate limiting and audit controls.
