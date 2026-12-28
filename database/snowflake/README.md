# Account creation duplicate protection

## What changed

The `POST /api/accounts` flow now reserves normalized customer identifiers in
`BANK_ACCOUNT_CREATION_LOCKS` before inserting the customer row. The registry is
a Snowflake **hybrid table** with an enforced primary key. Aadhaar, email, and
mobile identifiers are SHA-256 hashed in SQL; the registry does not store their
raw values.

The reservation insert and the existing `BANK_CUSTOMER_DATA` insert run in one
Snowflake transaction. This makes the uniqueness check effective across all
CloudHub replicas; Mule's per-replica `maxConcurrency` setting is not relied on
for cross-replica coordination.

A conflict returns HTTP 409. If the registry or database cannot be reached, the
flow fails closed with HTTP 503 and does not create an account. Existing customer
rows and all unrelated banking flows are left unchanged.

## One-time Snowflake setup (required before deploying this change)

1. Open a Snowflake worksheet using the same database and schema that contain
   `BANK_CUSTOMER_DATA`.
2. Run [create-account-identity-locks.sql](./create-account-identity-locks.sql).
3. Grant the role used by Mule's `Snowflake_Config` SELECT and INSERT privileges
   on `BANK_ACCOUNT_CREATION_LOCKS`. The commented GRANT statement in the SQL
   file is a template; replace the role placeholder with the actual runtime role.
4. Confirm the table exists and has its primary key before deploying the Mule app.

Hybrid tables are not supported in Snowflake trial accounts and require a running
warehouse for table creation. Confirm the Snowflake account supports hybrid
tables before running the migration. See the
[Snowflake hybrid-table documentation](https://docs.snowflake.com/en/user-guide/tables-hybrid)
and [limitations](https://docs.snowflake.com/en/user-guide/tables-hybrid-limitations).

## Verification

After the migration and deployment:

1. Submit a valid new account request once. Expect one successful account.
2. Submit the same customer again with the same bank. Expect HTTP 409.
3. Send two identical account requests concurrently (ideally repeatedly) while
   all four CloudHub replicas are running. Expect exactly one account insert;
   all competing requests should receive HTTP 409.
4. Repeat with only the email matching, then only the mobile matching, then
   Aadhaar matching. Each must be rejected as a duplicate.
5. Force a database/registry error in a non-production environment. Expect HTTP
   503 and no customer row. The transaction must roll back both the identity
   reservation and customer insert.

The registry intentionally retains identity claims for successful accounts.
Do not delete registry rows as routine cleanup. If an account creation fails,
first verify that no matching row exists in `BANK_CUSTOMER_DATA` before an
administrator removes the corresponding hashed identity claim.
