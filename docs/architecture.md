# Universal Banking — Architecture

This document describes the current repository-level architecture. It is a logical view of the MuleSoft integration flows and Snowflake persistence, not a deployment topology or a claim that every endpoint follows an identical processor sequence.

## Logical architecture

```mermaid
flowchart TB
    subgraph CLIENTS["Consumers"]
        WEB["Web / mobile clients"]
        TEST["Postman / API clients"]
    end

    subgraph MULE["MuleSoft · Mule Runtime 4.9.0"]
        LISTENER["HTTP Listener · 8081"]
        CONTRACT["RAML 1.0"]
        ROUTER["APIkit Router"]
        FLOWS["Resource implementation flows"]
        TRANSFORM["DataWeave 2.0"]
        RULES["Validation + Choice business rules"]
        ERROR["Global Error Handler"]
        LISTENER --> CONTRACT --> ROUTER --> FLOWS
        FLOWS --> TRANSFORM --> RULES
        FLOWS -. "configured processing errors" .-> ERROR
    end

    WEB --> LISTENER
    TEST --> LISTENER

    subgraph STORAGE["Snowflake"]
        TABLES[("PUBLIC banking tables")]
        SCRIPTS["database/snowflake/*.sql"]
        SCRIPTS -. "manual schema provisioning" .-> TABLES
    end
    RULES <-->|"SELECT current state"| TABLES
    RULES -->|"INSERT / UPDATE / DELETE"| TABLES

    subgraph INTEGRATIONS["Optional external integrations"]
        EMAIL["SMTP / Email"]
        WHATSAPP["WhatsApp HTTP provider"]
        SNS["Amazon SNS · where configured"]
    end
    FLOWS -. "applicable notification flows" .-> EMAIL
    FLOWS -. "applicable notification flows" .-> WHATSAPP
    FLOWS -. "where configured" .-> SNS

    FLOWS --> RESPONSE["HTTP JSON response"]
    ERROR --> RESPONSE
```

## Resource-flow domains

- Customer and account lifecycle
- Payments, transfers, deposits and withdrawals
- Beneficiary management
- Cards
- Loans, fixed deposits, recurring deposits and salary
- OTP and WhatsApp assistance

## Snowflake tables

| Table | Purpose |
|---|---|
| `BANK_CUSTOMER_DATA` | Customer/account details, balance and embedded transaction data |
| `BANK_IFSC_MASTER` | Bank and IFSC reference data |
| `BENEFICIARY_DETAILS` | Beneficiary records |
| `CARDS` | Card records |
| `LOAN` | Loan applications |
| `FIXED_DEPOSIT_DETAILS` | Fixed deposits |
| `RECURRING_DEPOSIT_DETAILS` | Recurring deposits |
| `SALARY_DETAILS` | Salary credits |
| `MONEY_TRANSFER` | Money-transfer records |
| `MONEY_TRANSFER_DETAILS` | Transfer details |
| `OTP_DETAILS` | OTP lifecycle records |

The SQL files in `database/snowflake/` are **CREATE TABLE DDL**. They are not executed by Mule at runtime. Run and validate them separately in a development schema, and reconcile their columns with the actual Mule SQL and configured Snowflake database/schema before production use.

## Important boundaries

- The diagram is a logical architecture; individual flows have different processor sequences and optional branches.
- Email, WhatsApp and SNS are invoked only by flows that configure those integrations.
- Application-side UPI/IMPS/NEFT/RTGS logic does not establish connectivity to certified live payment networks.
- Card and OTP storage in this demonstration project requires security hardening before any real-customer use.
- The database name in sample DDL must match the environment-specific Snowflake configuration.
