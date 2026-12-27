-- Apply once to the existing Snowflake schema before deploying the updated Mule flow.
-- The column stores the client-supplied request key so retries can be recognized.
ALTER TABLE MYDATABASE.PUBLIC.BANK_CUSTOMER_DATA
  ADD COLUMN IF NOT EXISTS IDEMPOTENCY_KEY VARCHAR(128);
