# 🏦 Universal Banking — All Services API

<p align="center">
  <strong>A unified banking experience. One API. Connected financial services.</strong>
  <br/>
  <em>Designed to bring everyday banking journeys together through MuleSoft API-led connectivity and Snowflake-backed data services.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Mule_Runtime-4.9.0-00A1DF?style=for-the-badge&logo=mulesoft&logoColor=white" alt="Mule Runtime 4.9.0"/>
  <img src="https://img.shields.io/badge/Java-17-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white" alt="Java 17"/>
  <img src="https://img.shields.io/badge/Snowflake-Data_Layer-29B5E8?style=for-the-badge&logo=snowflake&logoColor=white" alt="Snowflake"/>
  <img src="https://img.shields.io/badge/API-RAML_1.0-5C2D91?style=for-the-badge" alt="RAML 1.0"/>
  <img src="https://img.shields.io/badge/Build-Maven-C71A36?style=for-the-badge&logo=apachemaven&logoColor=white" alt="Maven"/>
</p>

---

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

## 🧭 Architecture at a glance

The project follows an API-led integration pattern: the API contract defines the resources, MuleSoft orchestrates request processing and integrations, and Snowflake stores the banking records.

```mermaid
flowchart TD
    A[Client Applications / Postman] --> B[HTTP Listener :8081]
    B --> C[RAML 1.0 API Contract]
    C --> D[APIkit Router]
    D --> E[MuleSoft Banking Flows]
    E --> F[Validation & Business Rules]
    F --> G[Snowflake Connector]
    G --> H[(Snowflake Banking Data)]
    E --> I[Email Connector / SMTP]
    E --> J[WhatsApp Provider Integration]
    E --> K[Amazon SNS Connector]
    E --> L[Global Error Handler & Logs]
```

### Typical request lifecycle

1. A client sends a JSON request to a banking resource.
2. The HTTP Listener receives the request and APIkit routes it using the RAML definition.
3. The Mule flow validates the input and retrieves any required customer/account information.
4. The flow applies the relevant business checks.
5. Snowflake operations read or update the banking records.
6. Where configured, the flow triggers email, WhatsApp or SNS communication.
7. The API returns a structured response to the caller.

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

## ❄️ Snowflake data layer

Snowflake is the persistence layer used by the Mule flows. The repository references banking data objects for customers/accounts, cards, OTPs, transfers, deposits, beneficiaries, loans and salary records. Examples of table names used in the flows include:

- `BANK_CUSTOMER_DATA`
- `BANK_IFSC_MASTER`
- `CARDS`
- `OTP_DETAILS`
- `MONEY_TRANSFER_DETAILS`
- `BENEFICIARY_DETAILS`
- `LOAN`
- `FIXED_DEPOSIT_DETAILS`
- `RECURRING_DEPOSIT_DETAILS`
- `SALARY_DETAILS`

The exact SQL, column names and required objects are defined by the Mule XML flows. Before testing, ensure the configured Snowflake role has the required warehouse, database, schema and table privileges, and that the database objects match the SQL used by the application.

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

## 📄 License

This repository includes a [LICENSE](LICENSE) file. Refer to it for the applicable terms.

---

<p align="center">
  <strong>Built to connect banking services. Designed around complete customer journeys.</strong>
  <br/>
  <sub>Universal Banking — All Services API · MuleSoft · Snowflake</sub>
</p>
