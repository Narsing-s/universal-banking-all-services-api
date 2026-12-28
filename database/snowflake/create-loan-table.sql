-- Required by POST /loans, GET /loans and GET /loans/{applicationId}.
-- Run this in the Snowflake account/database configured for the Mule application.
-- The current Mule configuration uses MYDATABASE.PUBLIC.
CREATE TABLE IF NOT EXISTS MYDATABASE.PUBLIC.LOAN (
    APPLICATIONID VARCHAR(40) NOT NULL,
    ACCOUNTNUMBER VARCHAR(30) NOT NULL,
    LOANTYPE VARCHAR(30) NOT NULL,
    LOANAMOUNT NUMBER(18, 2) NOT NULL,
    TENURE NUMBER(5, 0) NOT NULL,
    INTERESTRATE NUMBER(7, 4) NOT NULL,
    EMI NUMBER(18, 2) NOT NULL,
    STATUS VARCHAR(30) NOT NULL DEFAULT 'SUBMITTED',
    CREATEDDATE TIMESTAMP_NTZ NOT NULL DEFAULT CURRENT_TIMESTAMP()
)
COMMENT = 'Loan applications created by universal-banking-all-services-sapi';
