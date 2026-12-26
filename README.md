# Universal Banking – All Services API

A MuleSoft System API for exposing core banking operations through REST endpoints. The project is built with Mule Runtime 4.9.0 and uses Snowflake for persistent banking data.

## Overview

This repository contains the Mule application for the Universal Banking API. It brings banking operations behind a consistent HTTP interface and provides a foundation for account, customer, card, loan and transaction-related services.

### Technology stack

| Component | Technology |
|---|---|
| Integration runtime | Mule Runtime 4.9.0 |
| API implementation | Mule 4 / Anypoint Studio |
| API routing | APIkit |
| Build | Maven + Mule Maven Plugin 4.3.0 |
| Database | Snowflake |
| HTTP | Mule HTTP Connector 1.10.3 |
| Email | Mule Email Connector 1.7.4 |
| Notifications | Amazon SNS Connector 4.8.2 |
| Validation | Mule Validation Module 2.0.6 |

The project also includes the Snowflake JDBC driver and MuleSoft Snowflake Connector 1.3.2.

## Capabilities

The application is intended to centralize common banking API operations, including:

- Account-related operations.
- Customer information and banking records.
- Card-related services.
- Loan-related services.
- Transaction data and statement generation.
- Snowflake-backed data access.
- Request validation and API routing.
- Email and notification integration through the configured connectors.

> The exact operations and required request fields are defined by the RAML/API specifications and Mule flows in the source. Refer to those files for the authoritative endpoint contract.

## Project structure

This is a Mule Maven application. The main project files are:

```text
universal-banking-all-services-api/
├── pom.xml
├── mule-artifact.json
└── src/
    ├── main/
    │   ├── mule/          # Mule application flows and configuration
    │   └── resources/     # API specifications, properties and resources
    └── test/
        └── resources/     # Test resources and sample DataWeave files
```

Some folders may differ depending on the current branch and implementation.

## Prerequisites

Install and configure:

- Java 17 (use the JDK configured for your MuleSoft environment).
- Anypoint Studio compatible with Mule Runtime 4.9.0, or Maven.
- Access to the required MuleSoft Exchange dependencies.
- A Snowflake account, database, schema, warehouse and user with the required privileges.

## Configuration

Keep credentials outside source control. Configure the application's environment-specific properties using your local secure configuration or deployment environment variables.

Typical Snowflake connection values include:

| Setting | Description |
|---|---|
| Account identifier | Snowflake account identifier |
| Username | Snowflake service/user account |
| Password or key pair | Authentication secret |
| Database | Target banking database |
| Schema | Target schema (for example, PUBLIC) |
| Warehouse | Compute warehouse |
| Role | Role with required database permissions |

Do not commit passwords, access tokens, private keys, SMTP credentials or other secrets to GitHub. Use secure properties locally and protected environment variables/secrets for deployment.

## Run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/Narsing-s/universal-banking-all-services-api.git
   cd universal-banking-all-services-api
   ```

2. Open Anypoint Studio.
3. Select **File → Import → Anypoint Studio Project from File System** (or the equivalent project import option).
4. Select the repository root folder containing `pom.xml`.
5. Add the required local secure properties and Snowflake connection configuration.
6. Resolve Maven dependencies and run the Mule application.

### Build with Maven

From the repository root:

```bash
mvn clean package
```

To run through Anypoint Studio, use **Run As → Mule Application** after the project dependencies and configuration are resolved.

## API testing

Use Postman or another HTTP client to test the locally running application.

- Check the HTTP Listener configuration in the Mule configuration files for the listener host and port.
- Check the RAML/API specification and APIkit configuration for the available resource paths, methods, request schemas and response formats.
- Test validation and error scenarios as well as successful requests.
- Verify the corresponding records in the configured Snowflake database.

Do not assume that sample paths or ports from another environment apply to your local setup; use the values configured in this project.

## Snowflake data

The Mule application uses the Snowflake connector and JDBC driver. Before testing database-backed operations:

1. Create or select the required database, schema and warehouse.
2. Grant the configured user the necessary warehouse, database, schema and table privileges.
3. Apply the table definitions required by the application's SQL operations.
4. Configure the connection securely and verify connectivity.
5. Test inserts/updates and read operations using the API and confirm the resulting data in Snowflake.

The SQL table names and column definitions must match the SQL statements used by the Mule flows.

## Troubleshooting

| Symptom | What to check |
|---|---|
| Maven dependency resolution fails | Java/Maven setup, network access and MuleSoft Exchange credentials/access |
| Application does not start | Mule runtime version, listener port conflicts and application properties |
| Snowflake connection fails | Account identifier, authentication, warehouse, role and grants |
| API returns 404 | Listener base path, APIkit routing and requested resource |
| API returns 400 | Request body, content type and RAML validation requirements |
| API returns 500 | Mule application logs, connector errors and Snowflake SQL execution |
| Email/notification is not delivered | Connector configuration, credentials, sender permissions and provider logs |

## Security

- Never store credentials in source files or commit them to Git.
- Use least-privilege Snowflake roles.
- Validate incoming request data.
- Avoid logging passwords, tokens, account secrets or sensitive customer information.
- Use HTTPS and secure deployment configuration in shared environments.

## Contributing

1. Create a feature branch.
2. Make and test your changes locally.
3. Keep credentials and environment-specific secrets out of commits.
4. Submit a pull request with a clear summary and test evidence.

## License

No license is specified in this repository yet. All rights remain with the repository owner unless a license is added.
