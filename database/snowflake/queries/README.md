# Snowflake SQL catalogue

This directory is the version-controlled SQL reference for the Snowflake statements currently embedded in the MuleSoft XML flows.

## Layout

| File | Domain |
|---|---|
| [accounts-customers.sql](accounts-customers.sql) | Customer, account creation, profile updates, deposit/withdraw balance operations |
| [loans.sql](loans.sql) | Loan validation, duplicate checks, creation and retrieval |
| [beneficiaries.sql](beneficiaries.sql) | Beneficiary validation, creation, retrieval and deletion |
| [cards.sql](cards.sql) | Card validation, creation and masked retrieval |
| [deposits.sql](deposits.sql) | Fixed and recurring deposits |
| [salary.sql](salary.sql) | Salary credit, status changes and salary history |
| [otp.sql](otp.sql) | OTP generation and verification |
| [transfers-payments.sql](transfers-payments.sql) | Internal transfers, UPI, IMPS, NEFT, RTGS and transaction history |

The table-creation script currently available is [../create-loan-table.sql](../create-loan-table.sql). Other table DDL scripts should be added only after their schemas have been verified against the actual Mule flows and Snowflake environment.

## Important: source of truth and execution

- These files are a **centralized, reviewable SQL catalogue** copied from the current Mule flow definitions. They are not yet wired into the Mule runtime as external SQL resources.
- The Mule XML files under `src/main/mule/` remain the runtime source of truth. Editing a catalogue query alone does not change the deployed application.
- Named placeholders such as `:ACCOUNTNUMBER` are bound through the matching `<snowflake:input-parameters>` map in the source flow. Preserve parameter names and types when reviewing changes.
- Some statements are intentionally grouped by business domain; comments identify the source Mule XML and expected parameters.
- Do not execute the full catalogue as one script. It contains parameterized DML statements and lookup queries intended for individual flow operations.
- Review transaction boundaries, balance checks, idempotency and error handling before running financial DML manually.

## Safe workflow for SQL changes

1. Identify the Mule flow that owns the statement.
2. Update the SQL in the flow and its corresponding catalogue entry in the same change.
3. Keep parameter names aligned with the Mule input-parameter map.
4. Review the query against the target Snowflake schema and least-privilege role.
5. Test with synthetic data in a non-production environment.
6. Include the flow name, test evidence and any schema migration in the pull request.

## Sensitive data

Never commit account credentials, passwords, OTPs, CVVs, full payment-card details, private customer records or production exports. Use environment variables or an approved secret manager for connection settings. Use synthetic test data in examples.
