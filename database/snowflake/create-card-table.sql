-- Source: post-cards-creation.xml and get-cards-by-accountnumber.xml.
-- Never store real CVV values in a production card vault; use a compliant tokenization provider.
CREATE TABLE IF NOT EXISTS MYDATABASE.PUBLIC.CARDS (
  CUSTOMER_ID VARCHAR(40),
  ACCOUNTNUMBER VARCHAR(30) NOT NULL,
  CARD_NUMBER VARCHAR(32) NOT NULL,
  CARD_TYPE VARCHAR(30),
  NETWORK VARCHAR(30),
  CVV VARCHAR(4),
  EXPIRY_DATE VARCHAR(10),
  STATUS VARCHAR(20) DEFAULT 'ACTIVE',
  CREATED_DATE TIMESTAMP_NTZ DEFAULT CURRENT_TIMESTAMP()
)
COMMENT = 'Card metadata for demonstration/integration; sensitive card data requires PCI-compliant storage';