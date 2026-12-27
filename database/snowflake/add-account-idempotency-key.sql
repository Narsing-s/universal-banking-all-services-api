-- Apply once to the Snowflake database/schema used by the Mule application.
ALTER TABLE MYDATABASE.PUBLIC.BANK_CUSTOMER_DATA
  ADD COLUMN IF NOT EXISTS IDEMPOTENCY_KEY VARCHAR(128);
