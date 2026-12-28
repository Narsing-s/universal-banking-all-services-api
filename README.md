# 🏦 Universal Banking — All Services API

<p align="center">
  <strong>ONE ENTRY POINT. MANY BANKING JOURNEYS.</strong>
  <br/>
  <em>An integration-first banking service layer built with MuleSoft, RAML, DataWeave and Snowflake.</em>
</p>

<p align="center">
  <a href="https://github.com/Narsing-s/universal-banking-all-services-api"><img src="https://img.shields.io/badge/PROJECT-UNIVERSAL_BANKING-102A43?style=for-the-badge" alt="Universal Banking project"/></a>
  <img src="https://img.shields.io/badge/MULE_RUNTIME-4.9.0-00A1DF?style=for-the-badge&logo=mulesoft&logoColor=white" alt="Mule Runtime 4.9.0"/>
  <img src="https://img.shields.io/badge/API_CONTRACT-RAML_1.0-5C2D91?style=for-the-badge" alt="RAML 1.0"/>
  <img src="https://img.shields.io/badge/DATAWEAVE-2.0-00A1DF?style=for-the-badge" alt="DataWeave 2.0"/>
  <img src="https://img.shields.io/badge/DATA_LAYER-SNOWFLAKE-29B5E8?style=for-the-badge&logo=snowflake&logoColor=white" alt="Snowflake"/>
  <img src="https://img.shields.io/badge/LICENSE-Apache--2.0-brightgreen?style=for-the-badge" alt="Apache License 2.0"/>
</p>

<p align="center">
  <a href="#-project-vision--what-this-project-is-about">Vision</a> ·
  <a href="#-what-has-been-built">Capabilities</a> ·
  <a href="#-architecture-at-a-glance">Architecture</a> ·
  <a href="#-api-resource-catalogue">API catalogue</a> ·
  <a href="#-run-the-project-locally">Run locally</a> ·
  <a href="CONTRIBUTING.md">Contribute</a>
</p>

---

> **The idea:** give clients one consistent API surface while MuleSoft coordinates the individual banking workflows, data operations and configured customer-notification integrations.

## 🧭 The project at a glance

| Layer | Responsibility | Project technology |
|---|---|---|
| Contract | Define resources, methods, payloads and responses | RAML 1.0 |
| Orchestration | Route requests and coordinate business flows | Mule Runtime 4.9.0 + APIkit |
| Transformation | Validate, calculate and map data | DataWeave 2.0 |
| Persistence | Read and write application banking records | Snowflake |
| Connectivity | HTTP, email and configured messaging integrations | Mule connectors |
| Delivery | Resolve dependencies and package the Mule application | Maven + Mule Maven Plugin |

**Explore by journey:** customer onboarding → accounts → beneficiaries → transfers → cards → loans → deposits → salary → OTP → customer assistance.

<details>
<summary><strong>📚 Navigate the documentation</strong></summary>

- [Project vision](#-project-vision--what-this-project-is-about)
- [Capabilities and service journeys](#-what-has-been-built)
- [Flow-by-flow implementation walkthrough](#-complete-mulesoft-flow-by-flow-walkthrough)
- [Architecture and request lifecycle](#-architecture-at-a-glance)
- [Technology stack](#-technology-stack)
- [API resource catalogue](#-api-resource-catalogue)
- [Repository layout](#-repository-layout)
- [Local setup and build](#-run-the-project-locally)
- [API testing](#-api-testing-workflow)
- [Snowflake data layer](#-snowflake-data-layer)
- [Security and responsible use](#-security-and-responsible-use)
- [Troubleshooting](#-troubleshooting)
- [Future milestones](#-potential-next-milestones)
- [Contribution guide](CONTRIBUTING.md)
- [License](LICENSE)

</details>

## 🌟 Project vision — What this project is about

**The main motto of this project is to build a unified, end-to-end digital banking integration platform that brings multiple banking services into one consistent API ecosystem.**

Instead of treating account management, payments, cards, deposits, loans, salary credits, OTP verification and customer communication as disconnected functions, this project brings those journeys together behind a common MuleSoft System API.

The goal is to demonstrate how a real-world banking integration layer can:

- Connect multiple banking capabilities through a single REST API.
- Validate customer requests before they reach the data layer.
- Read and persist banking information in Snowflake.
- Apply business checks such as duplicate detection, account status, balance availability and transaction limits where implemented.
- Coordinate customer notifications through email and WhatsApp integrations.
- Return consistent, structured API responses for success and failure scenarios.
- Keep the API contract, integration flows and data operations organized and maintainable.

> **In one line:** One unified banking API to manage customer banking journeys — from account onboarding to transactions, deposits, cards, loans and notifications.

This repository is a hands-on integration project and learning/reference implementation. It is not a licensed banking platform or a connection to live payment networks. Payment and banking operations must be tested with controlled data and approved integrations before any real-world use.

## ✨ What has been built

The implementation is organized around banking journeys rather than a collection of unrelated endpoints.

### 1. Customer onboarding and account lifecycle

- Account creation through the `POST /accounts` resource.
- Customer request validation and required-field checks.
- Bank and IFSC information lookup using the bank master data flow.
- Duplicate-customer/account checks against existing Snowflake records.
- Account number generation in the onboarding flow.
- Customer record persistence in Snowflake.
- Account confirmation email with generated account information.
- Account retrieval, status-based account listing, account updates and account deletion resources defined in the API contract.

### 2. Account, balance and transaction visibility

- Retrieve account information using the account number.
- Retrieve accounts by status, such as `ACTIVE` and `INACTIVE`.
- Retrieve transaction history for an account.
- Read customer and transaction information from Snowflake.
- Generate a transaction-statement style response from banking data.
- Keep customer, account and transaction records connected through account identifiers.

### 3. Payments and money movement journeys

The API contract and Mule flows cover multiple transfer channels:

| Transfer channel | Resource | Purpose |
|---|---|---|
| UPI | `POST /payments/upi` | Transfer using a UPI ID |
| IMPS | `POST /payments/imps` | Immediate payment transfer flow |
| NEFT | `POST /payments/neft` | NEFT transfer flow |
| RTGS | `POST /payments/rtgs` | RTGS transfer flow |
| Unified transfer | `/money-transfer` | Money-transfer request and transaction retrieval |

The implemented transfer logic includes checks such as source-account lookup, beneficiary lookup, account status, positive transfer amount, available balance, self-transfer prevention, duplicate transaction checks and daily transfer-limit validation in the applicable flows. Successful operations update account balances and write transaction details to Snowflake.

**Important:** These are application-level integration flows. They do not, by themselves, establish connectivity to NPCI, RBI, UPI, IMPS, NEFT or RTGS production networks.

### 4. Debit and credit card services

- Create card records for a customer account.
- Support the card types and networks described in the RAML contract, including debit/credit and Visa, Mastercard and RuPay.
- Generate card-related values in the card creation flow.
- Check for an existing card before inserting a new record.
- Retrieve cards associated with an account.
- Send card-related customer communication through the configured notification flows.

### 5. Loan application journey

- Submit loan applications against an existing customer account.
- Support loan categories defined in the API contract: personal, home, vehicle, education, gold and business.
- Validate application inputs and retrieve customer information.
- Use available customer salary/balance information in the implemented eligibility checks.
- Calculate EMI-related values in the loan creation flow.
- Generate an application identifier and persist loan application details.
- Retrieve loans by account number or application ID.

Loan decisions in this project are application logic, not a regulated credit approval or underwriting decision.

### 6. Fixed and recurring deposits

**Fixed deposits**
- Create fixed-deposit records for a customer account.
- Validate account, amount and available balance.
- Calculate maturity-related values and dates in the flow.
- Update the customer balance and persist deposit/transaction information.
- Retrieve fixed deposits for an account.

**Recurring deposits**
- Create recurring-deposit records with monthly amount and tenure.
- Track deposit information such as installments, dates and maturity details.
- Update/persist recurring-deposit information.
- Send customer notifications through configured email and WhatsApp integrations.
- Retrieve recurring deposits for an account.

### 7. Beneficiary management

- Add a beneficiary to a customer's account.
- Capture beneficiary name, account number, IFSC, bank name and optional nickname.
- Check for an existing beneficiary before insertion.
- Retrieve beneficiaries by account number or beneficiary ID.
- Delete a beneficiary by beneficiary ID.
- Send a beneficiary-added notification through the configured communication flows.

### 8. Salary credit management

- Submit salary credit details using account number, employer, salary amount and salary date.
- Check customer account information.
- Check for an existing salary credit for the relevant request.
- Persist salary details and update the customer balance.
- Maintain salary/transaction status information.
- Send salary-credit notifications through the configured channels.
- Retrieve salary information by account number or salary ID.

### 9. OTP authentication and customer assistance

- Generate OTP requests for supported purposes such as login, account creation, password reset and money transfer.
- Store OTP records and reference information in Snowflake.
- Verify OTP values and check expiry/verification status.
- Update OTP state after successful verification.
- Coordinate OTP delivery/communication through email and the configured WhatsApp integration.
- Provide a WhatsApp assistance endpoint for customer-oriented requests such as account information, balance and mini-statement responses, based on the implemented flow.

### 10. Health checks and API error handling

- Health endpoint to check service availability.
- APIkit-based request routing from the RAML contract.
- Centralized API error mapping for common APIkit errors, including bad request, not found, method not allowed and unsupported media type.
- Logging at key points in the integration flows to help trace processing.

---

## 🔬 Complete MuleSoft flow-by-flow walkthrough

This section follows the actual Mule XML implementation in `src/main/mule/`. Each flow below explains what enters the flow, the important processing steps, what is read or changed in Snowflake, and what the client receives. Flow names are shown as they appear in the project, with the corresponding API resource where applicable.

> **How to read these flows:** APIkit receives and routes the HTTP request using the RAML contract. The implementation flow then validates input, calls Snowflake or an external connector, applies its Choice routes, transforms the result with DataWeave, and returns a response. Notification delivery is a separate side effect and may fail independently of the core banking database operation.

### 1. API entry, health and shared configuration

| Mule XML / flow | How the flow works |
|---|---|
| `global/api-kit-router.xml` — `universal-banking-all-services-sapi-main` | Receives the request routed from the HTTP Listener and hands it to APIkit. APIkit uses the RAML contract to match the HTTP method and resource to the correct implementation flow. Unsupported paths or methods are handled through the shared error handling. |
| `apiHealthCheck/api-health-check.xml` — `GET /health` | Starts the health-check flow, prepares the API name and version, evaluates the service status, maps the status into a response and returns a lightweight health result. It is intended to confirm that the Mule API is responding; it is not a full Snowflake or external-provider dependency test. |
| `global/global-Elements.xml` — shared configurations | Defines the HTTP Listener and APIkit configuration, Snowflake connection, validation configuration, outbound HTTP requester configurations, SMTP email connection and Amazon SNS configuration. The business flows reuse these shared connectors instead of defining a separate connection for every request. |
| `global/globalError-handling.xml` — `Global_Error_Handler` | Centralizes error-to-response transformation. Errors raised by APIkit, validation or downstream processing are converted into a structured response rather than leaving every flow to build its own generic error body. |
| `global/console.xml` — console flow | Provides the APIkit console support and its response transformation for exploring the API contract during development. |

### 2. Customer account lifecycle

#### `post-account-creation.xml` — `POST /accounts`

1. Receives the new customer details and request attributes.
2. Checks required input and routes invalid data to the validation/error path.
3. Looks up the submitted bank/IFSC details and checks whether the customer/account information already exists.
4. If a matching record exists, returns the duplicate/existing-account response instead of inserting another account.
5. For a new customer, generates an account number and prepares the customer/account values.
6. Inserts the new customer record into `BANK_CUSTOMER_DATA` in Snowflake.
7. Builds an HTML account-confirmation email and sends it through the configured SMTP connector.
8. Returns the account-creation response.

**Key idea:** validate → check existing customer → generate account number → persist customer/account → notify → respond.

#### `get-accounts-by-accountNumber.xml` — `GET /accounts/{accountNumber}`

1. Reads the account number from the URI parameter.
2. Queries Snowflake for the matching account/customer record.
3. If no record is found, follows the account-not-found response path.
4. If found, maps the returned account fields into the response.
5. Retrieves the configured bank/customer information used to prepare an account-details email.
6. Sends the email and returns the account response.

#### `get-accountsdetailes-by-status.xml` — `GET /accounts`

1. Reads the requested account status from the query parameter.
2. Queries the account data for the requested status (for example, active or inactive).
3. Checks whether matching records were returned.
4. Maps the matching account records into the response; if none are found, follows the no-record response path.
5. The flow includes an email notification branch for the returned account information.
6. Returns the status-filtered account data.

#### `patch-accountdetailes-by-accountNumber.xml` — `PATCH /accounts/{accountNumber}`

1. Reads the account number and the fields supplied for update.
2. Looks up the account in Snowflake before attempting the update.
3. If the account does not exist, returns the not-found path.
4. If it exists, applies the requested account/customer field updates.
5. Converts the database result into a JSON response.
6. Builds and attempts to send an account-update email; the email error is handled separately so the response path can report the update result.

#### `delete-accountdeatiles-by-accountNumber.xml` — `DELETE /accounts/{accountNumber}`

1. Reads the account number from the path.
2. Checks Snowflake for the requested account and retrieves the customer name/details needed for the result.
3. If the account is absent, returns the account-not-found response.
4. If it exists, executes the account deletion operation.
5. Builds an account-deletion email and sends it using SMTP.
6. Returns the deletion result.

**Operational note:** deletion is a destructive operation. Use test records and confirm the database-side relationship/retention requirements before using it with real data.

### 3. Cash deposit and withdrawal

#### `post-deposit.xml` — `POST /accounts/{accountNumber}/deposit`

1. Receives the account number and deposit amount.
2. Looks up the account in Snowflake and checks that the requested account exists.
3. On the valid-account path, updates the customer's balance by adding the deposit amount.
4. Prepares the updated balance and transaction/reference information.
5. Uses notification branches for the configured channels: email, UltraMsg WhatsApp, Amazon SNS and Twilio messaging.
6. Returns the deposit result; missing-account and unsuccessful-update paths return their corresponding responses.

#### `post-withdraw.xml` — `POST /accounts/{accountNumber}/withdraw`

1. Receives the account number and requested withdrawal amount.
2. Retrieves the account and current available balance from Snowflake.
3. Routes missing accounts to the record-not-found response and routes an amount greater than the available balance to the insufficient-balance response.
4. Calculates the remaining balance and updates the account record.
5. Checks the update result and prepares the transaction/reference and balance details.
6. Sends configured notifications through email, UltraMsg, Amazon SNS and Twilio branches.
7. Returns the withdrawal result and remaining-balance information.

### 4. Card services

#### `post-cards-creation.xml` — `POST /cards`

1. Receives account number, card type and card network.
2. Retrieves and validates the customer/account from Snowflake.
3. Checks whether a matching card already exists to prevent duplicate card creation.
4. If a duplicate exists, follows the already-exists response path.
5. Otherwise generates the card number, CVV and expiry date in the Mule flow.
6. Inserts the new card record into the `CARDS` data table.
7. Retrieves customer contact details and uses Scatter-Gather to run the configured notification branches, including email and WhatsApp.
8. Returns the card-creation result.

**Security note:** generated card data in this project is for demonstration/testing. Do not use this implementation to issue real payment cards or expose CVV/full card numbers in logs, emails or ordinary API responses.

#### `get-cards-by-accountnumber.xml` — `GET /cards`

1. Reads the account number from the request.
2. Queries the card records associated with that account.
3. Checks whether card records are available.
4. Maps the card information into the response when found.
5. Uses the flow's card-not-found error path when no card is available, and returns the resulting JSON payload.

### 5. Beneficiary management

#### `post-beneficiaries-creation.xml` — `POST /beneficiaries`

1. Receives the owner account number and beneficiary name, account number, IFSC, bank name and optional nickname.
2. Confirms that the owner account exists.
3. Searches for an existing beneficiary matching the account/beneficiary details.
4. If already registered, returns the duplicate-beneficiary path.
5. If new, creates a beneficiary identifier and inserts the record into `BENEFICIARY_DETAILS`.
6. Retrieves customer contact details and uses Scatter-Gather notification branches for email and WhatsApp.
7. Returns the beneficiary-created response.

#### `get-beneficiries-by-accountnumber.xml` — `GET /beneficiaries`

1. Reads the owner account number.
2. Verifies that the customer account exists.
3. Retrieves all beneficiary records associated with that account.
4. Handles the cases where the account is unknown or no beneficiaries are registered.
5. Maps the beneficiary collection into the response.

#### `get-beneficiries-by-beneficiryId.xml` — `GET /beneficiaries/{beneficiaryId}`

1. Reads the beneficiary ID from the URI.
2. Queries the beneficiary data for that ID.
3. Checks whether the record exists.
4. Returns the mapped beneficiary details or the beneficiary-not-found response.

#### `delete-beneficiary-by-beneficaryId.xml` — `DELETE /beneficiaries/{beneficiaryId}`

1. Reads the beneficiary ID.
2. Looks up the beneficiary record before deletion.
3. If found, deletes the matching beneficiary and returns a success response.
4. If not found, returns the not-found status and response.

### 6. Money transfer and payment-channel flows

These are separate Mule flows because each payment resource has its own request fields and validation path. The flows below update the application's Snowflake records; they do not connect to certified external UPI/IMPS/NEFT/RTGS payment rails.

#### `post-money-transfer.xml` — `POST /money-transfer`

1. Receives source account, beneficiary ID, amount, transfer mode and remarks.
2. Retrieves the active source customer/account.
3. Checks that the source account exists and reads its balance.
4. Retrieves the beneficiary record using the beneficiary ID and resolves the beneficiary account.
5. Checks that the beneficiary exists and that the source has sufficient balance.
6. Debits the source account and updates the source balance in Snowflake.
7. Credits the beneficiary account and updates the beneficiary balance.
8. Inserts the transfer/transaction record with the generated transaction ID.
9. Returns the money-transfer result.

#### `post-payment-by-upi.xml` — `POST /payments/upi`

1. Receives source account, UPI ID, amount and remarks; validates that the amount is valid.
2. Retrieves the source account and checks its status and available balance.
3. Resolves the beneficiary using the UPI ID and checks beneficiary/account status.
4. Prevents a self-transfer and validates the transfer amount against the daily limit.
5. Checks for a duplicate transaction before making balance changes.
6. Within the transfer processing path, debits the sender, credits the receiver and stores the transaction history in Snowflake.
7. Builds the success response and attempts configured customer notifications using Scatter-Gather branches, including email and WhatsApp.
8. Uses the error-propagation path when the core transfer operation fails.

#### `post-payments-by-imps.xml` — `POST /payments/imps`

1. Receives source account, beneficiary account/name, IFSC, amount and remarks.
2. Retrieves the source account and checks that the source record exists.
3. Resolves the beneficiary account and checks that it exists.
4. Validates that the source balance is sufficient.
5. Debits the source account and updates its balance.
6. Credits the beneficiary account and updates its balance.
7. Inserts the IMPS transfer transaction details in Snowflake.
8. Returns the transfer response.

#### `post-payments-by-neft.xml` — `POST /payments/neft`

1. Receives source account, beneficiary account/name, IFSC, amount and remarks.
2. Retrieves source account details and verifies that the source account exists.
3. Looks up the beneficiary and handles the beneficiary-not-found case.
4. Checks that the source balance can cover the requested amount.
5. Updates the source balance after debit.
6. Updates the beneficiary balance after credit.
7. Inserts the NEFT transaction record and returns the result.

#### `post-payments-by-rtgs.xml` — `POST /payments/rtgs`

1. Receives the source/beneficiary account details, IFSC, amount and remarks.
2. Applies the RTGS minimum amount validation configured in the flow (₹2,00,000).
3. Verifies the source account and retrieves its balance.
4. Verifies the beneficiary account.
5. Checks that sufficient source balance is available.
6. Debits the source account and credits the beneficiary account.
7. Inserts the RTGS transaction details in Snowflake.
8. Returns the transfer success response or the relevant validation/not-found response.

#### `get-moneytransfer-by-accountnumber.xml` — `GET /money-transfer`

1. Reads the account number.
2. Queries money-transfer history for that account.
3. Checks whether matching transfer records are available.
4. Maps the returned transfer records into the response and handles an empty result.
5. Returns the money-transfer history.

#### `get-transactions-by-accountnumber.xml` — `GET /accounts/{accountNumber}/transactions`

1. Reads the account number and verifies that the account exists.
2. If the account is missing, returns the account-not-found response.
3. Retrieves the account's transaction records from Snowflake.
4. Converts the database result into the expected JSON/statement response shape.
5. Builds the transaction response and follows the configured customer email notification branch.
6. Returns the transaction history.

### 7. Loan application flows

#### `post-loan-creation.xml` — `POST /loans`

1. Receives account number, loan type, loan amount and tenure.
2. Validates that all required loan fields are present.
3. Retrieves the customer account.
4. Retrieves the customer's balance and salary information for the implemented eligibility checks.
5. Routes missing salary, low salary, low balance or an amount exceeding the configured checks to their respective rejection paths.
6. For an eligible request, retrieves existing loan details and calculates the interest/EMI values using the flow's configured logic.
7. Generates an application ID and inserts the loan application into the `LOAN` table.
8. Transforms and returns the loan-application response.

#### `get-loans-by-accountnumber.xml` — `GET /loans`

1. Reads the account number.
2. Queries loan applications associated with the account.
3. Checks whether any applications exist.
4. Returns the mapped loan list or the no-applications response.

#### `get-loans-by-applicationId.xml` — `GET /loans/{applicationId}`

1. Reads the application ID from the path.
2. Queries the loan record for that application.
3. Checks for a matching record.
4. Returns the loan details or the not-found response.

### 8. Fixed and recurring deposit flows

#### `post-fixed-deposit.xml` — `POST /fixed-deposits`

1. Receives account number, deposit amount, tenure in months and interest-payout preference.
2. Retrieves the customer account and checks that it exists.
3. Compares the requested deposit amount with the available balance.
4. If the balance is insufficient, returns the insufficient-balance response.
5. Calculates interest/maturity values and the maturity date using the configured flow logic.
6. Debits the deposit amount from the customer's account.
7. Inserts the fixed-deposit record into `FIXED_DEPOSIT_DETAILS` and stores the associated transaction information.
8. Returns the fixed-deposit ID and maturity-related response fields.

#### `get-fixeddeposit-by-accountNumber.xml` — `GET /fixed-deposits`

1. Reads the account number.
2. Retrieves fixed-deposit records for that account.
3. Checks whether deposits exist.
4. Maps and returns the deposit details or the no-deposits response.

#### `post-recuring-deposit.xml` — `POST /recurring-deposits`

1. Receives the account number, monthly installment amount, tenure and deposit details.
2. Retrieves the customer and contact information.
3. Checks the account and available balance for the configured initial processing.
4. Updates the relevant account balance and prepares recurring-deposit values such as deposit ID, interest rate, start date, next installment date, installment counters and maturity information.
5. Inserts the recurring-deposit record into `RECURRING_DEPOSIT_DETAILS`.
6. Logs the processing result and uses Scatter-Gather notification branches for email and WhatsApp.
7. Returns the recurring-deposit response.

#### `get-recuring-deposits-by-accountnumber.xml` — `GET /recurring-deposits`

1. Reads and validates the account number.
2. Queries recurring-deposit records for the account.
3. Handles a missing account number or internal database error through the configured error paths.
4. Maps the result to JSON and returns the recurring-deposit details.

### 9. Salary credit flows

#### `post-salary.xml` — `POST /salary`

1. Receives account number, employer name, monthly salary, salary date and remarks.
2. Validates the mandatory account number and salary amount.
3. Retrieves customer and contact details from Snowflake.
4. Checks existing salary records to prevent the same salary credit from being inserted again.
5. On a valid new request, inserts the salary details.
6. Updates the customer's account balance with the salary credit and updates the salary processing status.
7. Uses Scatter-Gather notification branches to send email and WhatsApp messages.
8. Returns the salary-credit response. The flow also defines error handling for failures during processing.

#### `get-salary-deatiles-by-accountnumber.xml` — `GET /salary`

1. Reads the account number.
2. Retrieves salary records for the account.
3. Checks the query result and maps the matching salary details into JSON.
4. Returns the salary history or the relevant no-record response.

#### `get-salary-by-salaryid.xml` — `GET /salary/{salaryId}`

1. Reads the salary ID from the URI.
2. Queries Snowflake for the matching salary record.
3. Returns the mapped salary details when found or the 404 response when no matching salary exists.

### 10. OTP authentication flows

#### `post-otp-generate.xml` — `POST /auth/otp/generate`

1. Receives mobile number and OTP purpose.
2. Validates that both values are present.
3. Looks up the customer using the mobile number.
4. If the customer is not found, returns the invalid-customer/mobile response.
5. Generates an OTP and reference ID and inserts the OTP record into `OTP_DETAILS`.
6. Uses Scatter-Gather to attempt OTP communication through email and WhatsApp branches.
7. Captures notification outcomes and returns the OTP-generation response.

#### `post-otp-verify.xml` — `POST /auth/otp/verify`

1. Receives mobile number and OTP and validates both required inputs.
2. Retrieves the OTP record for the mobile number.
3. Checks whether the record exists, whether it has already been verified, whether the supplied OTP matches and whether it has expired.
4. Routes missing, already-used, incorrect and expired OTP cases to their respective error responses.
5. When valid, updates the OTP verification status in `OTP_DETAILS`.
6. Uses the configured email and WhatsApp notification branches and returns the OTP-verified response.

### 11. WhatsApp customer assistance

#### `post-whatsapp-assistance.xml` — `POST /assistance/whatsapp`

1. Receives a customer's mobile number and message/command.
2. Verifies that the mobile number belongs to a known customer.
3. Retrieves account information for the customer and maps database array results into JSON.
4. Routes the incoming command to the matching assistance path.
5. For account-detail requests, retrieves account data and masks sensitive fields before preparing the response.
6. For balance requests, retrieves the account balance.
7. For mini-statement requests, retrieves recent transaction information.
8. Sends the response through the configured UltraMsg WhatsApp integration.
9. Returns a status/response for recognized or unknown commands.

### 12. Cross-cutting flow patterns used in this project

| MuleSoft pattern | Where it appears | Why it is used |
|---|---|---|
| APIkit routing | Main API router | Routes HTTP methods and paths from the RAML contract to the correct implementation flow. |
| Choice | Most account, payment, OTP and retrieval flows | Separates success paths from invalid input, missing records, duplicate records, insufficient balance and other business outcomes. |
| DataWeave Transform Message | Request/response mapping and database-result mapping | Converts request payloads and Snowflake results into the structures expected by the next processor or API client. |
| Scatter-Gather | OTP, card, beneficiary, salary, deposit/withdraw and notification-enabled flows | Runs independent notification routes, such as email and WhatsApp, as parallel processing branches where configured. |
| Try / On Error Continue / On Error Propagate | Notification and payment processing | Controls whether a secondary notification failure is handled locally or a core processing failure is propagated. |
| Snowflake Database Connector | Customer, account, card, OTP, payment, loan, deposit, beneficiary and salary flows | Reads and persists application data. |
| HTTP Request / external messaging connectors | WhatsApp and notification flows | Calls configured external providers to deliver customer communications. |

**Important implementation distinction:** the descriptions above reflect the Mule XML processors and flow branches in this repository. A flow containing a notification branch does not guarantee delivery by the external provider; provider credentials, connectivity and provider response must be checked independently. Likewise, the payment-channel resources demonstrate application-side orchestration and Snowflake balance/transaction updates, not settlement through live banking networks.


### 13. Code-level walkthrough — what the processors actually execute

The descriptions above explain the business sequence. This section goes one level deeper and shows representative excerpts copied from the Mule XML files. These are implementation excerpts, not pseudocode. The complete processor order, connector attributes, parameter maps, Choice conditions and error scopes remain in the linked XML file for each flow.

#### A. Account creation — Snowflake lookup, duplicate decision and insert

**File:** `postMethodFlowImplimentations/post-account-creation.xml`

The flow first stores request information in variables. `inputAttributes` is built from query parameters, while `inputPayload` is built from the incoming body. A `choice` checks required customer fields before the Snowflake lookup.

The lookup joins the IFSC master with existing customer data. The bind parameters are supplied separately from the SQL text:

```sql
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
```

After the select, the flow extracts the first result row and checks `vars.accountNumber != null`. The duplicate branch creates a 409-style response; the new-customer branch generates an account number and inserts the values:

```dataweave
%dw 2.0
output application/json
---
{
    accountNumber: (floor(random() * 10000) + 856974568600) as String
}
```

```sql
insert into bank_customer_data
(FullName,dateOfBirth,mobileNumber,bankName,email,address,
 aadhaarNumber,accountNumber,ifsc_code,branch_name,upiid)
values
(:FullName,:dateOfBirth,:mobileNumber,:bankName,:email,:address,
 :aadhaarNumber,:accountNumber,:ifsc_code,:branch_name,:upiid);
```

The insert uses a Snowflake input-parameter map populated from `vars.inputPayload`, `vars.inputAttributes` and generated variables. The flow then builds an HTML email body, invokes `email:send`, and transforms the final result to JSON. The account number generation shown here is the current demo implementation; it is not a collision-proof bank account-number allocation service.

#### B. Deposit — balance increment and transaction-array append

**File:** `postMethodFlowImplimentations/post-deposit.xml`

The flow selects the account by the bound account number, then executes an update that increments the balance and appends a transaction object to the `TRANSACTIONS` array:

```sql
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
```

After the database operation, the flow reads the account again and uses DataWeave to prepare the response. The response includes the transaction ID, amount, INR currency, balance and timestamp. Notification processors are downstream side effects; their delivery should be verified independently.

#### C. Withdrawal — available-balance check and balance replacement

**File:** `postMethodFlowImplimentations/post-withdraw.xml`

The flow retrieves the account first and routes the request based on the available balance. For the update branch, the calculated remaining balance is passed as `:balance`:

```sql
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
```

The success response is assembled from the flow variables:

```dataweave
%dw 2.0
output application/json
---
{
    status: "Success",
    statusCode: 200,
    message: "Amount debited successfully for Account Number - " ++
        (vars.accountNumber as String),
    data: {
        transactionId: vars.transactionId,
        currency: "INR",
        type: "Withdraw",
        amount: vars.amount,
        balance: vars.leftBalance.balance,
        withdrawTime: now()
    }
}
```

#### D. Money transfer — source account and beneficiary resolution

**File:** `postMethodFlowImplimentations/post-money-transfer.xml`

The flow first requires an active sender account, then resolves the beneficiary ID:

```sql
SELECT ACCOUNTNUMBER, BALANCE
FROM BANK_CUSTOMER_DATA
WHERE ACCOUNTNUMBER = :ACCOUNTNUMBER
AND STATUS = 'ACTIVE';
```

```sql
SELECT BENEFICIARYACCOUNT, BENEFICIARYNAME, BANKNAME
FROM BENEFICIARY_DETAILS
WHERE BENEFICIARYID = :BENEFICIARYID
AND STATUS = 'ACTIVE';
```

The XML then performs the debit/credit and transaction persistence steps using Snowflake processors. The first failure routes include explicit DataWeave responses such as `Sender account not found.` and `Beneficiary not found.` This is application-side data orchestration; it is not a call to a live interbank settlement network.

#### E. UPI — UPI ID lookup and daily total query

**File:** `postMethodFlowImplimentations/post-payment-by-upi.xml`

The sender is selected by account number and the receiver is resolved using the UPI ID:

```sql
SELECT ACCOUNTNUMBER, FULLNAME, EMAIL, MOBILENUMBER, BALANCE, STATUS
FROM BANK_CUSTOMER_DATA
WHERE ACCOUNTNUMBER = :ACCOUNTNUMBER;
```

```sql
SELECT ACCOUNTNUMBER, FULLNAME, MOBILENUMBER, STATUS, IFSC_CODE
FROM BANK_CUSTOMER_DATA
WHERE UPIID = :UPIID;
```

The daily amount already transferred by the sender is calculated from `MONEY_TRANSFER_DETAILS`:

```sql
SELECT COALESCE(SUM(AMOUNT),0) AS TOTAL_AMOUNT
FROM MONEY_TRANSFER_DETAILS
WHERE FROMACCOUNT = :ACCOUNTNUMBER
AND DATE(TRANSACTIONDATE) = CURRENT_DATE();
```

The flow stores values such as `sourceBalance`, `beneficiaryStatus` and `dailyTransferred` in variables, then routes invalid amount, missing accounts and other validation outcomes through Choice processors. The daily-total query is the data used by the applicable daily-limit check.

#### F. IMPS, NEFT and RTGS — channel-specific validation

**Files:** `post-payments-by-imps.xml`, `post-payments-by-neft.xml`, `post-payments-by-rtgs.xml`

These channel flows use Snowflake selects to find the source and beneficiary accounts, then update the source balance. The IMPS and NEFT implementations include source/beneficiary-not-found response branches. RTGS additionally contains a minimum-amount validation response:

```dataweave
%dw 2.0
output application/java
---
{
    status: "FAILED",
    message: "Minimum RTGS transfer amount is ₹2,00,000."
}
```

Each channel has its own XML file and processor sequence. These endpoints demonstrate the channel-specific application logic and persistence, not connectivity to the real IMPS, NEFT or RTGS network.

#### G. Card creation — active-card duplicate check and masked retrieval

**File:** `postMethodFlowImplimentations/post-cards-creation.xml`

The flow retrieves the customer, checks for an existing active card of the requested type, and only proceeds to card generation/insertion when the count is zero:

```sql
SELECT COUNT(*) AS CARD_COUNT
FROM CARDS
WHERE ACCOUNTNUMBER = :accountNumber
  AND CARD_TYPE = :cardType
  AND STATUS = 'ACTIVE';
```

The generated values are stored in variables such as `generateCardNumber`, `generateCVV` and `generateExpiryDate`, then inserted into `CARDS`. The retrieval flow deliberately masks the card number in its select:

```sql
SELECT CUSTOMER_ID, ACCOUNTNUMBER,
       CONCAT('XXXXXXXXX', RIGHT(CARD_NUMBER, 3)) AS CARD_NUMBER,
       CARD_TYPE, NETWORK, EXPIRY_DATE, STATUS, CREATED_DATE
FROM CARDS
WHERE ACCOUNTNUMBER = :accountNumber;
```

The card flow uses `scatter-gather` for its email and WhatsApp notification routes. The notification routes have local Try/error handling that records notification status. The card number/CVV generation is demonstration logic and must not be used for real card issuance.

#### H. Fixed deposits — account validation, maturity date and debit

**File:** `postMethodFlowImplimentations/post-fixed-deposit.xml`

The flow selects an active account and its balance, calculates a maturity date in Snowflake, and debits the deposit amount from the account:

```sql
SELECT ACCOUNTNUMBER, BALANCE
FROM BANK_CUSTOMER_DATA
WHERE ACCOUNTNUMBER = :ACCOUNTNUMBER
AND STATUS = 'ACTIVE';
```

```sql
SELECT DATEADD(MONTH, :TENUREMONTHS, CURRENT_DATE()) AS MATURITYDATE;
```

```sql
UPDATE BANK_CUSTOMER_DATA
SET BALANCE = BALANCE - :AMOUNT
WHERE ACCOUNTNUMBER = :ACCOUNTNUMBER;
```

The remaining processors calculate/store deposit values and prepare the fixed-deposit response. The retrieval flow reads `FIXED_DEPOSIT_DETAILS` ordered by creation date and maps each row into fields such as deposit ID, amount, tenure, interest rate, maturity amount and status.

#### I. Loan creation — customer financial data and duplicate application lookup

**File:** `postMethodFlowImplimentations/post-loan-creation.xml`

The flow reads the account's balance, monthly salary and annual income before applying the salary/eligibility and EMI calculations in DataWeave. It also checks for an existing application of the same loan type in an active processing state:

```sql
SELECT
    ACCOUNTNUMBER,
    STATUS,
    BALANCE,
    MONTHLYSALARY,
    (MONTHLYSALARY * 12) AS ANNUALINCOME
FROM MYDATABASE.PUBLIC.BANK_CUSTOMER_DATA
WHERE ACCOUNTNUMBER = :ACCOUNTNUMBER;
```

```sql
SELECT APPLICATIONID
FROM LOAN
WHERE ACCOUNTNUMBER = :ACCOUNTNUMBER
  AND LOANTYPE = :LOANTYPE
  AND STATUS IN ('SUBMITTED', 'UNDER_REVIEW', 'APPROVED');
```

The flow has explicit outcomes for missing salary information and salary below its configured threshold. Loan eligibility and EMI calculations are project logic, not a regulated credit decision.

#### J. Recurring deposit — installment record creation

**File:** `postMethodFlowImplimentations/post-recuring-deposit.xml`

The flow selects customer/contact/balance information, calculates deposit dates and maturity values, and inserts the recurring-deposit record. The insert includes the installment tracking fields `INSTALLMENTSPAID`, `TOTALINSTALLMENTS` and `NEXTINSTALLMENTDATE` in addition to the deposit amount, tenure, rate and maturity details. The resulting payload includes the generated `rdId`, `depositId` and `transactionId`. Email and WhatsApp are handled as notification branches.

#### K. Salary credit — duplicate month check and pending record

**File:** `postMethodFlowImplimentations/post-salary.xml`

Before inserting a salary record, the flow checks whether a salary has already been recorded for the same account and calendar month:

```sql
SELECT SALARYID
FROM SALARY_DETAILS
WHERE ACCOUNTNUMBER = :ACCOUNTNUMBER
  AND DATE_TRUNC('MONTH', SALARYDATE) =
      DATE_TRUNC('MONTH', TO_DATE(:SALARYDATE, 'YYYY-MM-DD'))
LIMIT 1;
```

For a new request, the flow inserts a salary record with an initial `PENDING` status and a generated transaction ID:

```sql
INSERT INTO SALARY_DETAILS
(SALARYID, ACCOUNTNUMBER, EMPLOYERNAME, MONTHLYSALARY,
 SALARYDATE, STATUS, TRANSACTIONID, REMARKS, CREATEDDATE)
VALUES
(:SALARYID, :ACCOUNTNUMBER, :EMPLOYERNAME, :MONTHLYSALARY,
 :SALARYDATE, 'PENDING', :TRANSACTIONID, :REMARKS, CURRENT_TIMESTAMP());
```

The subsequent processors update the salary/account processing state, prepare the response and run the configured notification routes. A duplicate in the same month returns the flow's `SALARY_ALREADY_CREDITED` failure response.

#### L. OTP generate and verify — expiry stored in Snowflake

**Files:** `post-otp-generate.xml`, `post-otp-verify.xml`

OTP generation first looks up the customer by mobile number, then stores the generated OTP with a five-minute expiry:

```sql
INSERT INTO OTP_DETAILS
(OTPID, MOBILENUMBER, EMAIL, OTP, PURPOSE, STATUS, CREATEDDATE, EXPIRESAT)
VALUES
(:OTPID, :MOBILENUMBER, :EMAIL, :OTP, :PURPOSE, 'PENDING',
 CONVERT_TIMEZONE('UTC','Asia/Kolkata',CURRENT_TIMESTAMP()),
 DATEADD(MINUTE, 5,
   CONVERT_TIMEZONE('UTC','Asia/Kolkata',CURRENT_TIMESTAMP())));
```

Verification selects the latest matching OTP and calculates an expiry flag using the current Asia/Kolkata time. A valid pending OTP is marked verified only when it is still within its expiry window:

```sql
UPDATE OTP_DETAILS
SET STATUS = 'VERIFIED'
WHERE OTP = :OTP
  AND MOBILENUMBER = :MOBILENUMBER
  AND STATUS = 'PENDING'
  AND EXPIRESAT >
      CONVERT_TIMEZONE('UTC','Asia/Kolkata',CURRENT_TIMESTAMP());
```

The flow also distinguishes missing records, already-verified OTPs and expired OTPs. Notification outcomes are included in the generate/verify response paths where configured.

#### M. Transaction history — flatten Snowflake transaction arrays

**File:** `getMethodImplimentations/get-transactions-by-accountnumber.xml`

The account's `TRANSACTIONS` array is expanded into one row per transaction with Snowflake `LATERAL FLATTEN`:

```sql
SELECT c.ACCOUNTNUMBER AS ACCOUNTNUMBER,
       t.value['transactionType']::STRING AS TRANSACTIONTYPE,
       t.value['amount']::NUMBER AS AMOUNT,
       t.value['balanceAfterTransaction']::NUMBER AS BALANCE,
       t.value['timestamp']::STRING AS TIMESTAMP
FROM MYDATABASE.PUBLIC.BANK_CUSTOMER_DATA c,
     LATERAL FLATTEN(INPUT => c.TRANSACTIONS) t
WHERE c.ACCOUNTNUMBER = :accountNumber;
```

The flow first checks the account, runs the transaction query, and maps the result to the API response. This is how deposits/withdrawals stored in the account transaction array are exposed as transaction-history rows.

#### N. WhatsApp assistance — route a customer message to account data

**File:** `postMethodFlowImplimentations/post-whatsapp-assistance.xml`

The flow starts by looking up the customer using the supplied mobile number. For mini-statement-style data it joins the customer account to the transaction array using `LATERAL FLATTEN`, extracting transaction type, amount, balance-after-transaction and timestamp. A Choice routes the message to the supported assistance response, and the configured HTTP Request connector sends the reply to the WhatsApp provider.

#### O. Retrieval flows — SQL selection followed by DataWeave mapping

The GET flows follow a consistent processor pattern: capture path/query values into variables → `snowflake:select` with named bind parameters → `choice` for empty/non-empty results → `ee:transform` to map database column names to API JSON fields.

Examples from the current XML:

| GET flow | SQL operation / mapping behavior |
|---|---|
| `get-accounts-by-accountNumber.xml` | Selects `BANK_CUSTOMER_DATA` using `:account`; returns account details or the account-not-found response. |
| `get-cards-by-accountnumber.xml` | Selects card fields with a masked card-number expression; maps each row into the card response. |
| `get-loans-by-accountnumber.xml` | Selects loan applications by account number ordered by `CREATEDDATE DESC`; maps each row to a loan object. |
| `get-loans-by-applicationId.xml` | Selects one loan application by `APPLICATIONID`; returns the loan object or no-record response. |
| `get-fixeddeposit-by-accountNumber.xml` | Selects fixed deposits by account number ordered by creation date; maps deposit and maturity fields. |
| `get-recuring-deposits-by-accountnumber.xml` | Checks the account/customer first, then selects recurring deposits by account number. |
| `get-salary-deatiles-by-accountnumber.xml` | Filters salary rows by account and requested year/month, then maps the salary fields. |
| `get-salary-by-salaryid.xml` | Selects a salary row by `SALARYID` and returns the mapped salary details. |
| `get-beneficiries-by-accountnumber.xml` / `get-beneficiries-by-beneficiryId.xml` | Reads beneficiary records by owner account or beneficiary ID and routes empty results to not-found responses. |
| `get-moneytransfer-by-accountnumber.xml` | Reads transfer history for the requested account and maps the returned transfer records. |

#### P. Shared error handler — API errors become JSON responses

**File:** `global/globalError-handling.xml`

The shared error handler uses Choice/On Error handling to set an HTTP status and DataWeave response. Representative response bodies in the XML include:

```dataweave
%dw 2.0
output application/json
---
{ message: "Bad request" }
```

```dataweave
%dw 2.0
output application/json
---
{ message: "Resource not found" }
```

The actual handler also contains mappings for the APIkit error types declared in the XML. This makes the API response shape more predictable when routing or request validation fails.

**Reading the examples correctly:** the SQL snippets above are parameterized excerpts from the current project XML. The colon-prefixed values (for example, `:accountNumber`) are supplied by each processor's Snowflake input-parameter map; they are not string concatenation. For a complete runnable definition, inspect the named XML file for the full SQL, parameter map, Choice conditions, processor order and error scopes.

---

## 🧭 Architecture at a glance

The solution uses a MuleSoft-led integration architecture. The RAML contract defines the public API, APIkit routes requests to resource flows, DataWeave and Choice processors implement transformations and business decisions, and Snowflake persists the banking records. Notification providers are optional side integrations.

```mermaid
flowchart TB
    subgraph CHANNELS["API consumers"]
        CLIENT["Web / Mobile clients"]
        POSTMAN["Postman / API clients"]
    end

    subgraph EDGE["MuleSoft API entry"]
        HTTP["HTTP Listener · :8081"]
        RAML["RAML 1.0 contract"]
        APIKIT["APIkit Router"]
        CLIENT --> HTTP
        POSTMAN --> HTTP
        HTTP --> RAML --> APIKIT
    end

    subgraph SERVICES["MuleSoft resource flows"]
        direction TB
        ACC["Customer & Account"]
        PAY["Payments · Transfers · Deposit · Withdrawal"]
        BEN["Beneficiaries"]
        CARD["Cards"]
        CREDIT["Loans · Fixed Deposit · Recurring Deposit · Salary"]
        AUTH["OTP · WhatsApp Assistance"]
        APIKIT --> ACC
        APIKIT --> PAY
        APIKIT --> BEN
        APIKIT --> CARD
        APIKIT --> CREDIT
        APIKIT --> AUTH
    end

    subgraph PROCESS["Shared flow processing pattern"]
        direction TB
        CAP["Capture body · path params · query params"]
        DW["DataWeave 2.0 · normalize and transform"]
        VALID{"Validation & business rules"}
        READ["Snowflake read · current account / customer state"]
        DECIDE{"Business decision"}
        WRITE["Snowflake write · INSERT / UPDATE / DELETE"]
        MAP["DataWeave response mapping"]
        CAP --> DW --> VALID
        VALID -->|Valid| READ --> DECIDE
        VALID -->|Invalid| MAP
        DECIDE -->|Approved| WRITE --> MAP
        DECIDE -->|Rejected / missing| MAP
    end

    ACC --> CAP
    PAY --> CAP
    BEN --> CAP
    CARD --> CAP
    CREDIT --> CAP
    AUTH --> CAP

    subgraph DATA["Snowflake persistence"]
        DB[("MYDATABASE.PUBLIC · banking tables")]
        DDL["database/snowflake/*.sql · CREATE TABLE DDL"]
        DDL -. "provisions missing tables; not runtime SQL" .-> DB
    end
    READ <--> DB
    WRITE --> DB

    subgraph OUTBOUND["Optional outbound integrations"]
        SMTP["Email / SMTP"]
        WA["WhatsApp HTTP provider"]
        SNS["Amazon SNS · where configured"]
    end
    DW -. "notification branches in applicable flows" .-> SMTP
    DW -. "notification branches in applicable flows" .-> WA
    WRITE -. "where configured" .-> SNS

    ERR["Global Error Handler · HTTP error mapping + logs"]
    CAP -. "processing / connector errors" .-> ERR
    DW -.-> ERR
    VALID -.-> ERR
    READ -.-> ERR
    WRITE -.-> ERR

    MAP --> RESPONSE["HTTP JSON response"]
    ERR --> RESPONSE

    classDef api fill:#e8f1ff,stroke:#3973b9,color:#15385b
    classDef logic fill:#f1edff,stroke:#7961b5,color:#34265e
    classDef data fill:#e4f6f4,stroke:#27877e,color:#164b46
    classDef ext fill:#fff3df,stroke:#c18a2c,color:#65420d
    class HTTP,RAML,APIKIT api
    class CAP,DW,VALID,READ,DECIDE,WRITE,MAP logic
    class DB,DDL data
    class SMTP,WA,SNS ext
```

### Snowflake data layer

The DDL directory contains table-creation scripts only. It provisions the tables used by the Mule flows; it is not a second runtime service and does not execute automatically when the Mule application starts.

| Table | Role in the integration |
|---|---|
| `BANK_CUSTOMER_DATA` | Customer, account, balance and embedded transaction data |
| `BANK_IFSC_MASTER` | Bank / IFSC reference data |
| `BENEFICIARY_DETAILS` | Saved beneficiary records |
| `CARDS` | Card records |
| `LOAN` | Loan application records |
| `FIXED_DEPOSIT_DETAILS` | Fixed-deposit records |
| `RECURRING_DEPOSIT_DETAILS` | Recurring-deposit records |
| `SALARY_DETAILS` | Salary credit records |
| `MONEY_TRANSFER` | Money-transfer records |
| `MONEY_TRANSFER_DETAILS` | Transfer detail records |
| `OTP_DETAILS` | OTP lifecycle records |

### Request lifecycle

1. A client calls the HTTP Listener; APIkit matches the method and resource against the RAML contract.
2. The resource flow captures request data and uses DataWeave to normalize values and prepare payloads.
3. Validation and Choice processors apply the conditions implemented for that operation.
4. Snowflake reads provide the current state needed by the business decision.
5. Approved operations persist changes; rejected or missing-record paths build their corresponding responses.
6. Applicable flows may invoke email, WhatsApp or SNS notification branches. These are not required steps for every endpoint.
7. The global error handler maps configured failures to structured HTTP responses and diagnostic logs.

**Architecture boundaries:** the diagram represents the shared processing pattern, not a mandatory sequence executed by every endpoint. The DDL files are database setup artifacts, not runtime components. The UPI/IMPS/NEFT/RTGS flows implement application-side logic and do not by themselves provide certified connectivity to live interbank payment networks. The Snowflake database/schema name shown above is the default used in the DDL examples; align it with the actual deployment configuration before execution.

## 🧰 Technology stack

| Area | Technology |
|---|---|
| Integration platform | MuleSoft Anypoint Platform |
| Runtime | Mule Runtime 4.9.0 |
| API specification | RAML 1.0 |
| API routing | Mule APIkit 1.11.3 |
| Transformation | DataWeave 2.0 |
| Language/runtime | Java 17 compatible environment |
| Database | Snowflake |
| Database integration | MuleSoft Snowflake Connector 1.3.2 |
| JDBC driver | Snowflake JDBC 3.14.4 |
| HTTP | Mule HTTP Connector 1.10.3 |
| Email | Mule Email Connector 1.7.4 / SMTP |
| Messaging | Amazon SNS Connector 4.8.2 |
| Validation | Mule Validation Module 2.0.6 |
| Build and packaging | Maven, Mule Maven Plugin 4.3.0 |
| API testing | Postman or any HTTP client |

## 📡 API resource catalogue

The RAML specification is the source of truth for request fields, query parameters, response schemas and status codes. The following catalogue summarizes the resource families currently declared in the API contract.

| Resource | Declared operations | What it covers |
|---|---|---|
| `/health` | GET | Service health |
| `/auth/otp/generate` | POST | Generate OTP |
| `/auth/otp/verify` | POST | Verify OTP |
| `/accounts` | GET, POST | List accounts and create an account |
| `/accounts/{accountNumber}` | GET, PATCH, DELETE | Retrieve, update and delete account details |
| `/assistance/whatsapp` | POST | WhatsApp customer assistance |
| `/payments/upi` | POST | UPI transfer |
| `/payments/imps` | POST | IMPS transfer |
| `/payments/neft` | POST | NEFT transfer |
| `/payments/rtgs` | POST | RTGS transfer |
| `/cards` | GET, POST | Retrieve and create cards |
| `/loans` | GET, POST | Retrieve and create loan applications |
| `/loans/{applicationId}` | GET | Retrieve a loan application |
| `/fixed-deposits` | GET, POST | Retrieve and create fixed deposits |
| `/recurring-deposits` | GET, POST | Retrieve and create recurring deposits |
| `/beneficiaries` | GET, POST | Retrieve and add beneficiaries |
| `/beneficiaries/{beneficiaryId}` | GET, DELETE | Retrieve and delete a beneficiary |
| `/money-transfer` | GET, POST | Submit and retrieve money-transfer records |
| `/salary` | GET, POST | Retrieve and create salary records |
| `/salary/{salaryId}` | GET | Retrieve a salary record |

Some account sub-resource operations may also be represented in the RAML. Always refer to [the complete RAML contract](src/main/resources/api/universal-banking-all-services-sapi.raml) for the exact current paths and request/response definitions.

## 🗂️ Repository layout

```text
universal-banking-all-services-api/
├── pom.xml
├── mule-artifact.json
├── exchange-docs/
└── src/
    ├── main/
    │   ├── mule/
    │   │   ├── apiHealthCheck/
    │   │   ├── deleteMethodFlowImplimentations/
    │   │   ├── getMethodImplimentations/
    │   │   ├── global/
    │   │   │   ├── api-kit-router.xml
    │   │   │   ├── console.xml
    │   │   │   ├── global-Elements.xml
    │   │   │   └── globalError-handling.xml
    │   │   └── postMethodFlowImplimentations/
    │   └── resources/
    │       ├── api/
    │       │   └── universal-banking-all-services-sapi.raml
    │       ├── config_properties/
    │       └── log4j2.xml
    └── test/
        └── resources/
            ├── sample_data/
            └── log4j2-test.xml
```

**How to navigate the code**
- `src/main/resources/api/` — API contract and resource definitions.
- `src/main/mule/postMethodFlowImplimentations/` — create, payment, OTP and other POST/PATCH implementation flows.
- `src/main/mule/getMethodImplimentations/` — retrieval flows.
- `src/main/mule/deleteMethodFlowImplimentations/` — deletion flows.
- `src/main/mule/global/` — shared connectors, APIkit routing and error handling.
- `src/main/mule/apiHealthCheck/` — health-check implementation.

## ⚙️ Run the project locally

### Prerequisites

- Java 17 JDK.
- Anypoint Studio compatible with Mule Runtime 4.9.0, or Maven configured for Mule projects.
- Access to the MuleSoft Exchange and MuleSoft release repositories required by the project dependencies.
- A Snowflake account with a database, schema, warehouse, role and user permissions configured for the application.
- Credentials for any external notification provider you intend to enable.

### 1. Clone the repository

```bash
git clone https://github.com/Narsing-s/universal-banking-all-services-api.git
cd universal-banking-all-services-api
```

### 2. Import into Anypoint Studio

1. Open Anypoint Studio.
2. Select **File → Import → Anypoint Studio Project from File System**.
3. Choose the cloned repository root — the folder containing `pom.xml`.
4. Allow Maven dependencies to resolve.
5. Confirm the project is using Mule Runtime 4.9.0.

### 3. Configure application properties

The shared configuration references `src/main/resources/config_properties/local_properties.yaml`. Supply environment-specific values through a local, untracked configuration or secure deployment properties.

The Snowflake connection expects these property names:

| Property | Purpose |
|---|---|
| `db.sf.name` | Snowflake account identifier |
| `db.sf.warehouse` | Compute warehouse |
| `db.sf.database` | Banking database |
| `db.sf.schema` | Database schema |
| `db.sf.user` | Snowflake user |
| `db.sf.password` | Snowflake password |
| `db.sf.role` | Snowflake role |

The application also references HTTP requester and SMTP configuration properties. Review the global configuration and local property template for the exact names required by the flows you enable. Configure WhatsApp/Twilio/UltraMsg or SNS credentials only for integrations actually used in your environment.

**Never commit real passwords, access keys, tokens, phone-provider credentials, SMTP credentials or customer data.** Use Anypoint secure configuration and protected deployment environment variables for secrets. Keep local secret files out of Git.

### 4. Start the Mule application

The HTTP Listener is configured on port **8081**.

Run the project from Studio using **Run As → Mule Application**. When the application starts successfully, test the health endpoint:

```http
GET http://localhost:8081/health
```

### 5. Build with Maven

```bash
mvn clean package
```

The build uses the Mule Maven Plugin version declared in `pom.xml`. MuleSoft Exchange credentials may be required to resolve connector dependencies.

## 🧪 API testing workflow

Use Postman or another HTTP client:

1. Start the Mule application and confirm `GET /health`.
2. Create or verify a customer/account using the RAML-defined `POST /accounts` request, including its required query parameters.
3. Retrieve the account and verify the record in Snowflake.
4. Add a beneficiary and retrieve the beneficiary record.
5. Generate and verify an OTP using test customer data.
6. Exercise a payment flow using controlled test accounts and amounts.
7. Retrieve transaction history and verify the persisted transaction.
8. Test negative cases: invalid fields, unknown accounts, duplicate records, inactive accounts and insufficient balance.
9. Verify notification delivery separately; a successful API response and a successfully delivered external message are not always the same thing.

Use the RAML examples as a starting point, but always follow the current schema and required query parameters in the API specification.

## ❄️ Snowflake table definitions

The repository stores **Snowflake table-creation DDL only** under [`database/snowflake/`](database/snowflake/). These scripts use `CREATE TABLE IF NOT EXISTS` and document the columns referenced by the current MuleSoft flows.

| DDL script | Snowflake table |
|---|---|
| [create-account-table.sql](database/snowflake/create-account-table.sql) | `BANK_CUSTOMER_DATA` |
| [create-ifsc-master-table.sql](database/snowflake/create-ifsc-master-table.sql) | `BANK_IFSC_MASTER` |
| [create-beneficiary-table.sql](database/snowflake/create-beneficiary-table.sql) | `BENEFICIARY_DETAILS` |
| [create-card-table.sql](database/snowflake/create-card-table.sql) | `CARDS` |
| [create-loan-table.sql](database/snowflake/create-loan-table.sql) | `LOAN` |
| [create-fixed-deposit-table.sql](database/snowflake/create-fixed-deposit-table.sql) | `FIXED_DEPOSIT_DETAILS` |
| [create-recurring-deposit-table.sql](database/snowflake/create-recurring-deposit-table.sql) | `RECURRING_DEPOSIT_DETAILS` |
| [create-salary-table.sql](database/snowflake/create-salary-table.sql) | `SALARY_DETAILS` |
| [create-money-transfer-table.sql](database/snowflake/create-money-transfer-table.sql) | `MONEY_TRANSFER` |
| [create-money-transfer-details-table.sql](database/snowflake/create-money-transfer-details-table.sql) | `MONEY_TRANSFER_DETAILS` |
| [create-otp-table.sql](database/snowflake/create-otp-table.sql) | `OTP_DETAILS` |

**Important schema notes**

- Cash deposits, withdrawals and transaction history are currently represented through the `TRANSACTIONS` array and balance fields in `BANK_CUSTOMER_DATA`; the inspected flows do not insert those operations into a separate deposit/transaction table.
- Run these scripts in a development Snowflake schema and validate column types/defaults against your actual account before production use. `CREATE TABLE IF NOT EXISTS` does not alter an existing table.
- The IFSC master table requires authoritative reference data to be loaded separately.
- Card CVV and OTP values are sensitive. These demonstration schemas must not be treated as production-grade PCI or authentication storage. Use compliant tokenization/secure verification patterns before real customer use.
- The Mule XML files remain the runtime source of truth. These DDL files define database objects; they do not change or deploy Mule flow behavior.

## 🔐 Security and responsible use

Banking data is sensitive. This project should be run with synthetic/test customer data unless it has undergone the security, privacy, compliance and operational reviews required for its intended environment.

- Keep secrets outside source control and rotate any credential that may have been exposed.
- Apply least-privilege access to Snowflake and external providers.
- Use HTTPS and secure network configuration outside local development.
- Avoid logging Aadhaar numbers, OTPs, passwords, tokens, full card details or other sensitive customer information.
- Mask or minimize personal data in API responses and notification messages.
- Add authentication, authorization, rate limiting, audit controls and idempotency protections before exposing sensitive operations to users.
- Do not treat application-level payment flows as a substitute for certified payment-network connectivity.
- Do not use real customer funds or production credentials for development testing.

## 🧯 Troubleshooting

| Issue | What to verify |
|---|---|
| Mule application fails during startup | Runtime compatibility, XML configuration, property files and port 8081 availability |
| Maven cannot resolve a connector | MuleSoft Exchange access, repository configuration and Maven credentials |
| Snowflake connection fails | Account identifier, username, password, role, warehouse, database, schema and grants |
| API returns 404 | Listener base path, APIkit router and exact RAML resource path |
| API returns 400 | JSON body, content type, query parameters and RAML validation constraints |
| Duplicate account/transaction response | Existing customer identifiers and duplicate-check query results |
| Payment is rejected | Source/beneficiary account, account status, amount, balance and applicable transfer checks |
| Email or WhatsApp notification fails | Provider credentials, sender configuration, recipient format and provider-side response |
| Unexpected 500 response | Mule logs, error handler, connector response and Snowflake SQL error |

## 🛣️ Potential next milestones

The current repository establishes a broad set of banking service flows. Possible engineering milestones for a more production-oriented platform include:

- Consistent authentication and role-based authorization across sensitive resources.
- Strong idempotency and atomic transaction handling for all transfer channels.
- Automated MUnit tests for success, validation, duplicate and failure paths.
- Centralized structured logging, correlation IDs, metrics and distributed tracing.
- API versioning, reusable RAML traits and standardized error schemas.
- Secure secret management and environment-specific deployment pipelines.
- Database migration scripts, constraints and documented data models.
- Contract tests and integration tests with mocked external banking/notification providers.

These are roadmap ideas, not claims that every item is already implemented.

## 👨‍💻 About this project

**Universal Banking — All Services API** is a MuleSoft integration project focused on bringing multiple banking capabilities into one API-led architecture. It demonstrates practical integration engineering across API design, Mule flows, DataWeave transformations, Snowflake persistence, validation, business-rule orchestration, and customer communication integrations.

The emphasis is not only on exposing endpoints — it is on connecting complete customer journeys and understanding how data and decisions move across services.

## 🤝 Contributing

Contributions that improve API quality, integration reliability, documentation and developer experience are welcome.

Before opening a pull request:

1. Read [CONTRIBUTING.md](CONTRIBUTING.md) and follow the project workflow.
2. Open an issue first for substantial changes so the scope can be discussed.
3. Keep changes focused and compatible with the existing MuleSoft API contract.
4. Update RAML examples and documentation whenever request or response contracts change.
5. Add or update MUnit tests for changed flows where practical.
6. Run the Maven validation/build steps available in your environment and include the result in the pull request.
7. Never commit credentials, tokens, private keys, real customer records or production configuration.

By submitting a contribution, you agree that your contribution is provided under the repository's Apache License 2.0.

## 🔐 Security disclosures

Please do not report vulnerabilities in public issues. Contact the repository maintainer privately through the contact options on the [GitHub profile](https://github.com/Narsing-s) and include reproduction steps without exposing real customer data or active credentials.

Use synthetic data for development and testing. Before sharing or deploying this project, review local configuration files and Git history for secrets. If a credential has been committed, revoke or rotate it; deleting it from the latest file alone does not invalidate the exposed credential.

## 📄 License

This project is licensed under the **Apache License, Version 2.0**. You may use, modify and distribute the project subject to the license terms.

See the [LICENSE](LICENSE) file for the complete license text and [NOTICE](NOTICE) if one is provided.

---

<p align="center">
  <strong>Built to connect banking services. Designed around complete customer journeys.</strong>
  <br/>
  <sub>Universal Banking — All Services API · MuleSoft · Snowflake · Apache-2.0</sub>
</p>
