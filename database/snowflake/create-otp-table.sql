-- Source: post-otp-generate.xml and post-otp-verify.xml.
-- Restrict access and retention; prefer a salted hash over storing a plaintext OTP in production.
CREATE TABLE IF NOT EXISTS MYDATABASE.PUBLIC.OTP_DETAILS (
  OTPID VARCHAR(50) NOT NULL,
  MOBILENUMBER VARCHAR(20) NOT NULL,
  EMAIL VARCHAR(254),
  OTP VARCHAR(10) NOT NULL,
  PURPOSE VARCHAR(80) NOT NULL,
  STATUS VARCHAR(20) DEFAULT 'PENDING',
  CREATEDDATE TIMESTAMP_NTZ DEFAULT CURRENT_TIMESTAMP(),
  EXPIRESAT TIMESTAMP_NTZ NOT NULL
)
COMMENT = 'Short-lived OTP verification records';