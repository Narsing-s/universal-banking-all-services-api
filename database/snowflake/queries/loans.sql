-- Snowflake SQL catalog: loan application operations.
-- Sources: post-loan-creation.xml, get-loans-by-accountnumber.xml,
--          get-loans-by-applicationId.xml
-- Named parameters are bound by Mule; do not substitute values by string concatenation.

-- Source: post-loan-creation.xml - validate customer account
-- Parameters: accountNumber
SELECT ACCOUNTNUMBER, STATUS
FROM MYDATABASE.PUBLIC.BANK_CUSTOMER_DATA
WHERE ACCOUNTNUMBER = :accountNumber;

-- Source: post-loan-creation.xml - retrieve account financial details
-- Parameters: ACCOUNTNUMBER
SELECT ACCOUNTNUMBER, STATUS, BALANCE, MONTHLYSALARY
FROM MYDATABASE.PUBLIC.BANK_CUSTOMER_DATA
WHERE ACCOUNTNUMBER = :ACCOUNTNUMBER;

-- Source: post-loan-creation.xml - check active/pending loan application
-- Parameters: ACCOUNTNUMBER, LOANTYPE
SELECT APPLICATIONID
FROM LOAN
WHERE ACCOUNTNUMBER = :ACCOUNTNUMBER
  AND LOANTYPE = :LOANTYPE
  AND STATUS IN ('SUBMITTED', 'UNDER_REVIEW', 'APPROVED');

-- Source: post-loan-creation.xml - create loan application
-- Parameters: APPLICATIONID, ACCOUNTNUMBER, LOANTYPE, LOANAMOUNT,
--             TENURE, INTERESTRATE, EMI
INSERT INTO LOAN
(
    APPLICATIONID, ACCOUNTNUMBER, LOANTYPE, LOANAMOUNT,
    TENURE, INTERESTRATE, EMI, STATUS, CREATEDDATE
)
VALUES
(
    :APPLICATIONID, :ACCOUNTNUMBER, :LOANTYPE, :LOANAMOUNT,
    :TENURE, :INTERESTRATE, :EMI, 'SUBMITTED', CURRENT_TIMESTAMP
);

-- Source: get-loans-by-accountnumber.xml
-- Parameters: ACCOUNTNUMBER
SELECT
    APPLICATIONID, ACCOUNTNUMBER, LOANTYPE, LOANAMOUNT,
    TENURE, INTERESTRATE, EMI, STATUS, CREATEDDATE
FROM LOAN
WHERE ACCOUNTNUMBER = :ACCOUNTNUMBER
ORDER BY CREATEDDATE DESC;

-- Source: get-loans-by-applicationId.xml
-- Parameters: APPLICATIONID
SELECT
    APPLICATIONID, ACCOUNTNUMBER, LOANTYPE, LOANAMOUNT,
    TENURE, INTERESTRATE, EMI, STATUS, CREATEDDATE
FROM LOAN
WHERE APPLICATIONID = :APPLICATIONID;
