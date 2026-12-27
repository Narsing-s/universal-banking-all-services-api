# Universal Bank — Digital Banking Frontend

A responsive, no-framework digital banking interface for the existing MuleSoft Universal Banking API. The service forms are driven by the RAML contract in `../src/main/resources/api/universal-banking-all-services-sapi.raml`.

## Deploy on Vercel

The frontend calls same-origin `/api/*` routes. The Vercel serverless proxy forwards those requests to the configured MuleSoft endpoint. The deployed CloudHub endpoint is supplied as a server-side default; `MULESOFT_API_URL` can override it per environment.

1. Link this repository to a Vercel project and set its Root Directory to `frontend`.
2. In **Vercel → Project → Settings → Environment Variables**, add:
   - **Name:** `MULESOFT_API_URL`
   - **Value:** your deployed MuleSoft HTTPS base URL (origin only; no `/api` suffix).
   - **Environments:** Production, Preview, and Development as required.
3. Save the variable and redeploy the project.

The backend URL is not embedded in the HTML or browser JavaScript and is not shown to customers. Do not add it to frontend source code, local storage, or a public build-time variable. The proxy validates HTTPS and forwards the existing `/api/*` paths to MuleSoft. If the variable is missing, the proxy returns a configuration error instead of attempting a direct browser request.

## Start locally

Prerequisites: Node.js 18+ and the MuleSoft application running locally or reachable at a configured API origin.

From PowerShell:

```powershell
cd frontend
$env:API_ORIGIN = "http://localhost:8081"
npm start
```

Open **http://localhost:5173**. The included Node.js server serves the frontend and proxies same-origin `/api/*` requests to `API_ORIGIN`. For a deployed MuleSoft endpoint, use:

```powershell
$env:API_ORIGIN = "https://your-mulesoft-api-host"
npm start
```

Local `API_ORIGIN` is read only by the local Node server; it is not sent to the browser.

## Included modules and operations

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

All operations submit requests to the existing API. The interface does not simulate successful transactions; it displays the HTTP status and response returned by MuleSoft.

## Implementation and safety notes

- Request body fields, query parameters, path parameters and enum values follow the repository RAML contract.
- The WhatsApp token is entered at runtime and sent only as the RAML query parameter; it is not saved by the frontend.
- Destructive operations ask for confirmation.
- Use synthetic test accounts and amounts. These API payment flows are application-side demonstrations, not certified live UPI/IMPS/NEFT/RTGS network connectivity.
- The API contract does not define authentication for all operations. Do not expose sensitive operations publicly without appropriate authentication, authorization, TLS, rate limiting and audit controls.
