-- Run this once in the SAME database and schema that contain BANK_CUSTOMER_DATA.
-- The account-creation Mule flow relies on this enforced primary key across all CloudHub replicas.
-- Identity values are SHA-256 hashed by the Mule flow; raw Aadhaar, email, and mobile are not stored here.
CREATE HYBRID TABLE IF NOT EXISTS BANK_ACCOUNT_CREATION_LOCKS (
    IDENTITY_KEY VARCHAR(64) NOT NULL PRIMARY KEY,
    IDENTITY_TYPE VARCHAR(16) NOT NULL,
    REQUEST_ID VARCHAR(64) NOT NULL,
    CREATED_AT TIMESTAMP_NTZ NOT NULL DEFAULT CURRENT_TIMESTAMP()
);

-- Grant the MuleSoft Snowflake connection role the minimum runtime privileges.
-- Replace <MULE_RUNTIME_ROLE> with the role used by Snowflake_Config.
-- GRANT SELECT, INSERT ON TABLE BANK_ACCOUNT_CREATION_LOCKS TO ROLE <MULE_RUNTIME_ROLE>;
