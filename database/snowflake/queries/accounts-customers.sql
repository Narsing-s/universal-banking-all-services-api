-- Snowflake SQL catalog: customer and account operations.
-- Extracted from the Mule flow files listed above each operation.
-- Keep named parameters aligned with the corresponding Mule input-parameters map.

-- Source: get-accounts-by-accountNumber.xml
-- Parameters: account
SELECT * FROM BANK_CUSTOMER_DATA WHERE accountNumber = :account;

-- Source: get-accountsdetailes-by-status.xml
-- Parameters: status
SELECT *
FROM bank_customer_data
WHERE STATUS = :status;

-- Source: post-account-creation.xml - duplicate/customer match and IFSC lookup
-- Parameters: email, dateOfBirth, aadhaarNumber, bankName
SELECT
    c.ACCOUNTNUMBER,
    c.MONTHLYSALARY,
    c.BALANCE,
    i.IFSC_CODE,
    i.BRANCH_NAME
FROM BANK_IFSC_MASTER i
LEFT JOIN BANK_CUSTOMER_DATA c
ON (
       c.EMAIL = :email
    OR c.DATEOFBIRTH = :dateOfBirth
    OR c.AADHAARNUMBER = :aadhaarNumber
)
WHERE UPPER(i.BANK_NAME) = UPPER(:bankName);

-- Source: post-account-creation.xml - create customer/account record
-- Parameters: FullName, dateOfBirth, mobileNumber, bankName, email, address,
--             aadhaarNumber, accountNumber, ifsc_code, branch_name, upiid
INSERT INTO bank_customer_data
    (FullName, dateOfBirth, mobileNumber, bankName, email, address,
     aadhaarNumber, accountNumber, ifsc_code, branch_name, upiid)
VALUES
    (:FullName, :dateOfBirth, :mobileNumber, :bankName, :email, :address,
     :aadhaarNumber, :accountNumber, :ifsc_code, :branch_name, :upiid);

-- Source: post-deposit.xml / post-withdraw.xml - retrieve account
-- Parameters: accountNumber
SELECT * FROM bank_customer_data WHERE accountNumber = :accountNumber;

-- Source: post-deposit.xml - update balance and append transaction event
-- Parameters: amount, accountNumber
UPDATE MYDATABASE.PUBLIC.BANK_CUSTOMER_DATA
SET
    BALANCE = COALESCE(BALANCE, 0) + :amount,
    TRANSACTIONS = ARRAY_APPEND(
        COALESCE(TRANSACTIONS, ARRAY_CONSTRUCT()),
        OBJECT_CONSTRUCT(
            'accountNumber', ACCOUNTNUMBER,
            'transactionType', 'DEPOSIT',
            'amount', :amount,
            'balanceAfterTransaction', COALESCE(BALANCE, 0) + :amount,
            'timestamp', CURRENT_TIMESTAMP()
        )
    ),
    LAST_TRANSACTION_DATE = CURRENT_TIMESTAMP()
WHERE ACCOUNTNUMBER = :accountNumber;

-- Source: post-withdraw.xml - update balance and append transaction event
-- Parameters: balance, amount, accountNumber
UPDATE MYDATABASE.PUBLIC.BANK_CUSTOMER_DATA
SET
    BALANCE = :balance,
    TRANSACTIONS = ARRAY_APPEND(
        COALESCE(TRANSACTIONS, ARRAY_CONSTRUCT()),
        OBJECT_CONSTRUCT(
            'accountNumber', ACCOUNTNUMBER,
            'transactionType', 'WITHDRAW',
            'amount', :amount,
            'balanceAfterTransaction', :balance,
            'timestamp', CURRENT_TIMESTAMP()
        )
    ),
    LAST_TRANSACTION_DATE = CURRENT_TIMESTAMP()
WHERE ACCOUNTNUMBER = :accountNumber;

-- Source: post-deposit.xml / post-withdraw.xml - read back account
-- Parameters: accountNumber
SELECT *
FROM BANK_CUSTOMER_DATA
WHERE ACCOUNTNUMBER = :accountNumber;

-- Source: patch-accountdetailes-by-accountNumber.xml - update profile fields
-- Parameters: FullName, address, mobileNumber, accountNumber
UPDATE bank_customer_data
SET FULLNAME = :FullName,
    ADDRESS = :address,
    MOBILENUMBER = :mobileNumber
WHERE ACCOUNTNUMBER = :accountNumber;

-- Source: delete-accountdeatiles-by-accountNumber.xml - pre-delete lookup
-- Parameters: ACCOUNTNUMBER
SELECT * FROM bank_customer_data WHERE accountNumber = :ACCOUNTNUMBER;

-- Source: delete-accountdeatiles-by-accountNumber.xml - delete account
-- Parameters: accountNumber
DELETE FROM bank_customer_data WHERE ACCOUNTNUMBER = :accountNumber;
