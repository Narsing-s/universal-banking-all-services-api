# Account creation duplicate protection

The account-creation flow checks the existing `BANK_CUSTOMER_DATA` table before inserting a new customer. It does not require a new Snowflake table or a database migration.

The check normalizes bank name, Aadhaar digits, email casing/whitespace, and the last 10 mobile digits. It is independent of the IFSC master lookup, so a missing bank-master row cannot accidentally bypass the duplicate check. A match returns HTTP 409; a new identity proceeds through the existing insert flow.

## Important concurrency limitation

The Mule flow uses `maxConcurrency="1"`, which serializes requests only inside one Mule runtime replica. Because this deployment has four CloudHub replicas, a read-before-insert check cannot guarantee protection against two simultaneous requests routed to different replicas. A strict cross-replica guarantee requires an atomic uniqueness constraint on existing data, a shared distributed lock/idempotency store, or another shared coordination service. This implementation deliberately does not create tables or claim that per-replica serialization is a distributed lock.

## Verification

1. Submit an existing customer's Aadhaar, email, or mobile number for the same bank. Expect HTTP 409.
2. Submit a new customer's details. Expect one account to be created.
3. Repeat the same request after success. Expect HTTP 409.
4. Test simultaneous requests across all four replicas. Treat this as a concurrency limitation test; sequential checks alone do not prove global atomicity.
