# Enterprise Banking Experience — Incremental Enhancement

## Safety boundary

This enhancement is frontend-only. It deliberately leaves MuleSoft XML flows, RAML, Snowflake DDL, API request contracts, payment logic, account creation/idempotency, and existing banking operation forms unchanged.

## What is added

- A premium enterprise intelligence panel on the existing dashboard.
- A user-triggered Customer 360 lookup using the existing read-only resources:
  - `GET /accounts/{accountNumber}`
  - `GET /accounts/{accountNumber}/transactions`
- Transaction count and indicative credit/debit summaries calculated only from records actually returned by the API.
- A responsive transaction activity table.
- Explicit empty/error states instead of fabricated metrics.
- No browser persistence of customer data and no new write requests.

## Deployment and validation

1. Deploy the frontend branch to a preview environment, not the production URL.
2. Confirm the original navigation and every existing operation form still renders.
3. Run the existing API health check.
4. Test Customer 360 with a known test account and verify the profile and transactions match the MuleSoft responses.
5. Test an unknown account, an API outage, and an account with no transactions.
6. Verify mobile layout and browser console/network errors.
7. Promote only after review. No MuleSoft API redeployment is required for this frontend-only change.

## Known limits

This phase does not claim to provide streaming/live push updates, fraud detection, AI decisions, or banking-network connectivity. It uses request/response data from existing API endpoints. The credit/debit summaries are heuristic labels based on the transaction type text returned by the API and should not be treated as ledger reconciliation.
