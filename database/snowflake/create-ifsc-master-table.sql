-- Reference/master data read by account creation for IFSC and branch details.
-- Populate this table from an authoritative bank/IFSC dataset before enabling account creation.
CREATE TABLE IF NOT EXISTS MYDATABASE.PUBLIC.BANK_IFSC_MASTER (
  IFSC_CODE VARCHAR(15) NOT NULL,
  BRANCH_NAME VARCHAR(150),
  BANK_NAME VARCHAR(120),
  ADDRESS VARCHAR(500),
  CITY VARCHAR(100),
  STATE VARCHAR(100),
  MICR_CODE VARCHAR(20),
  CONTACT VARCHAR(30)
)
COMMENT = 'IFSC and branch reference data used during account creation';