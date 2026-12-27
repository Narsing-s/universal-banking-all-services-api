-- Snowflake SQL catalog: card operations.
-- Sources: post-cards-creation.xml, get-cards-by-accountnumber.xml
-- NOTE: CVV and full card numbers are sensitive. Use synthetic test data only.

-- Source: post-cards-creation.xml - customer lookup
-- Parameters: accountNumber
SELECT ACCOUNTNUMBER, CUSTOMER_ID
FROM bank_customer_data
WHERE ACCOUNTNUMBER = :accountNumber;

-- Source: post-cards-creation.xml - duplicate active card check
-- Parameters: accountNumber, cardType
SELECT COUNT(*) AS CARD_COUNT
FROM CARDS
WHERE ACCOUNTNUMBER = :accountNumber
  AND CARD_TYPE = :cardType
  AND STATUS = 'ACTIVE';

-- Source: post-cards-creation.xml - create card record
-- Parameters: customerId, accountNumber, cardNumber, cardType,
--             network, cvv, expiryDate
INSERT INTO CARDS
(
    CUSTOMER_ID, ACCOUNTNUMBER, CARD_NUMBER, CARD_TYPE, NETWORK,
    CVV, EXPIRY_DATE, STATUS, CREATED_DATE
)
VALUES
(
    :customerId, :accountNumber, :cardNumber, :cardType, :network,
    :cvv, :expiryDate, 'ACTIVE', CURRENT_TIMESTAMP()
);

-- Source: post-cards-creation.xml - customer notification lookup
-- Parameters: accountNumber
SELECT ACCOUNTNUMBER, CUSTOMER_ID, FULLNAME, EMAIL, MOBILENUMBER
FROM bank_customer_data
WHERE ACCOUNTNUMBER = :accountNumber;

-- Source: get-cards-by-accountnumber.xml
-- Parameters: accountNumber
-- The response masks the card number to the last three digits as in the Mule flow.
SELECT
    CUSTOMER_ID, ACCOUNTNUMBER,
    CONCAT('XXXXXXXXX', RIGHT(CARD_NUMBER, 3)) AS CARD_NUMBER,
    CARD_TYPE, NETWORK, EXPIRY_DATE, STATUS, CREATED_DATE
FROM CARDS
WHERE ACCOUNTNUMBER = :accountNumber;
