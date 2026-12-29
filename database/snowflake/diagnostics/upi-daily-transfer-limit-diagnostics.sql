-- UPI daily transfer-limit diagnostics (read-only)
-- Purpose: inspect today's transfer totals for one sender account when
-- POST /payments/upi returns "Daily transfer limit exceeded."
--
-- Replace <SENDER_ACCOUNT_NUMBER> with a test account number.
-- Run in the same Snowflake database/schema used by the Mule application.
-- These queries do not modify banking data or reset/bypass any limit.

-- 1) Break down today's records by transfer mode and status.
--    This helps identify whether non-UPI or unsuccessful records are
--    contributing to the amount used by the current limit calculation.
SELECT
    TRANSFERMODE,
    STATUS,
    COUNT(*) AS TRANSACTION_COUNT,
    SUM(AMOUNT) AS TOTAL_AMOUNT
FROM MONEY_TRANSFER_DETAILS
WHERE FROMACCOUNT = '<SENDER_ACCOUNT_NUMBER>'
  AND DATE(TRANSACTIONDATE) = CURRENT_DATE()
GROUP BY TRANSFERMODE, STATUS
ORDER BY TRANSFERMODE, STATUS;

-- 2) Overall amount and record count for the sender today.
SELECT
    COUNT(*) AS TRANSACTION_COUNT,
    COALESCE(SUM(AMOUNT), 0) AS TOTAL_AMOUNT
FROM MONEY_TRANSFER_DETAILS
WHERE FROMACCOUNT = '<SENDER_ACCOUNT_NUMBER>'
  AND DATE(TRANSACTIONDATE) = CURRENT_DATE();

-- 3) Latest 20 records in the table (all accounts and dates).
--    Use this to verify whether rows are being inserted at all and inspect
--    the exact sender account/status/mode values stored.
SELECT
    TRANSACTIONID,
    FROMACCOUNT,
    BENEFICIARYACCOUNT,
    TRANSFERMODE,
    AMOUNT,
    STATUS,
    TRANSACTIONDATE
FROM MONEY_TRANSFER_DETAILS
ORDER BY TRANSACTIONDATE DESC
LIMIT 20;

-- 4) Table-wide row count and transaction date range.
--    A zero count indicates that this table has no visible rows in the
--    current Snowflake database/schema/session.
SELECT
    COUNT(*) AS TOTAL_RECORDS,
    MIN(TRANSACTIONDATE) AS FIRST_TRANSACTION,
    MAX(TRANSACTIONDATE) AS LAST_TRANSACTION
FROM MONEY_TRANSFER_DETAILS;

-- 5) Confirm the Snowflake session context and date/time.
--    Compare CURRENT_DATABASE/CURRENT_SCHEMA with the database/schema
--    configured for the Mule application's Snowflake connection.
SELECT
    CURRENT_DATABASE() AS CURRENT_DATABASE,
    CURRENT_SCHEMA() AS CURRENT_SCHEMA,
    CURRENT_DATE() AS CURRENT_DATE,
    CURRENT_TIMESTAMP() AS CURRENT_TIMESTAMP;

-- Interpretation:
-- Compare the totals with the configured daily transfer cap and the
-- requested UPI amount. Confirm the intended business rule before changing
-- the Mule query (for example, whether it should count only successful UPI
-- transfers). Check transaction timestamp timezone and actual column/status
-- values in the target schema before relying on the result.

-- 6) Check the fully qualified table from the repository DDL.
--    DDL location: MYDATABASE.PUBLIC.MONEY_TRANSFER_DETAILS.
--    Compare this result with query 4. If query 4 is zero but this query
--    returns rows, the Mule session's current database/schema may differ.
SELECT
    COUNT(*) AS TOTAL_RECORDS,
    MIN(TRANSACTIONDATE) AS FIRST_TRANSACTION,
    MAX(TRANSACTIONDATE) AS LAST_TRANSACTION
FROM MYDATABASE.PUBLIC.MONEY_TRANSFER_DETAILS;
