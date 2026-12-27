-- Snowflake SQL catalog: OTP generation and verification.
-- Sources: post-otp-generate.xml, post-otp-verify.xml
-- OTP values are sensitive authentication data. Never log or use real OTPs in examples.

-- Source: post-otp-generate.xml - customer lookup by mobile number
-- Parameters: MOBILENUMBER
SELECT ACCOUNTNUMBER, FULLNAME, MOBILENUMBER, Email
FROM BANK_CUSTOMER_DATA
WHERE MOBILENUMBER = :MOBILENUMBER;

-- Source: post-otp-generate.xml - create OTP record
-- Parameters: OTPID, MOBILENUMBER, EMAIL, OTP, PURPOSE
INSERT INTO OTP_DETAILS
(
    OTPID, MOBILENUMBER, EMAIL, OTP, PURPOSE, STATUS, CREATEDDATE, EXPIRESAT
)
VALUES
(
    :OTPID, :MOBILENUMBER, :EMAIL, :OTP, :PURPOSE, 'PENDING',
    CONVERT_TIMEZONE('UTC', 'Asia/Kolkata', CURRENT_TIMESTAMP()),
    DATEADD(
        MINUTE, 5,
        CONVERT_TIMEZONE('UTC', 'Asia/Kolkata', CURRENT_TIMESTAMP())
    )
);

-- Source: post-otp-verify.xml - locate OTP and calculate expiry status
-- Parameters: MOBILENUMBER, OTP
SELECT
    OTPID, MOBILENUMBER, EMAIL, OTP, PURPOSE, STATUS, CREATEDDATE, EXPIRESAT,
    CASE
        WHEN CONVERT_TIMEZONE('UTC', 'Asia/Kolkata', CURRENT_TIMESTAMP()) >= EXPIRESAT
        THEN TRUE
        ELSE FALSE
    END AS ISEXPIRED
FROM OTP_DETAILS
WHERE MOBILENUMBER = :MOBILENUMBER
  AND OTP = :OTP
ORDER BY CREATEDDATE DESC
LIMIT 1;

-- Source: post-otp-verify.xml - mark matching pending OTP as verified
-- Parameters: OTP, MOBILENUMBER
UPDATE OTP_DETAILS
SET STATUS = 'VERIFIED'
WHERE OTP = :OTP
  AND MOBILENUMBER = :MOBILENUMBER
  AND STATUS = 'PENDING'
  AND EXPIRESAT > CONVERT_TIMEZONE('UTC', 'Asia/Kolkata', CURRENT_TIMESTAMP());
