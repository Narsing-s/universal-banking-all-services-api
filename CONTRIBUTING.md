<p align="center">
  <strong>🧩 HELP MAKE THE BANKING FLOWS BETTER</strong>
  <br/>
  <em>Small, tested, clearly explained contributions make this integration project stronger.</em>
</p>

# Contributing

Thank you for your interest in improving **Universal Banking — All Services API**. This repository demonstrates banking-service orchestration with MuleSoft, RAML, DataWeave and Snowflake. Contributions are welcome across implementation quality, API design, testing, security and documentation.

## The contribution path

```text
Explore the project
      ↓
Discuss the change
      ↓
Create a focused branch
      ↓
Implement + test
      ↓
Document the impact
      ↓
Open a pull request
      ↓
Review and refine
```

## 1. Start with the project context

Before changing code, review:

- [README and architecture](README.md)
- [RAML API contract](src/main/resources/api/universal-banking-all-services-sapi.raml)
- [Maven project configuration](pom.xml)

For a substantial feature or a breaking API change, open an issue first to discuss the proposed behavior and compatibility impact.

## 2. Choose a contribution area

| Area | Useful contributions |
|---|---|
| API contract | Clear RAML types, examples, validation and consistent response definitions |
| Mule implementation | Readable flows, predictable routing and maintainable error handling |
| DataWeave | Explicit transformations, null handling and reusable mapping logic |
| Data layer | Parameterized SQL, data consistency and safe database access |
| Quality | MUnit coverage, edge cases and regression tests |
| Documentation | Setup clarity, request examples, architecture and troubleshooting |

## 3. Work in a focused branch

Fork the repository, clone your fork and create a branch:

```bash
git clone https://github.com/<your-account>/universal-banking-all-services-api.git
cd universal-banking-all-services-api
git checkout -b feat/short-description
```

Use a branch prefix that describes the work:

- `feat/` — new capability
- `fix/` — bug fix
- `docs/` — documentation
- `test/` — tests
- `refactor/` — internal improvement
- `security/` — security hardening

## 4. Keep the layers in sync

When an API behavior changes, review the full path:

1. Update the RAML contract when paths, methods, parameters, request bodies, response schemas or status codes change.
2. Update the corresponding Mule flow and DataWeave mapping.
3. Update database operations and parameter maps when persistence behavior changes.
4. Add or update MUnit tests for successful, invalid, missing-record and failure scenarios where practical.
5. Refresh README examples and operational notes.

Prefer additive, backward-compatible changes. If a breaking change is necessary, explain why and document the migration path.

## Snowflake DDL synchronization

Keep database table definitions under [`database/snowflake/`](database/snowflake/). These files are for table creation/schema setup (`CREATE TABLE` DDL), not copies of SELECT, INSERT, UPDATE or DELETE statements. When a Mule flow starts using a new table or changes the columns it requires, update the matching DDL and document the source flow. Validate the schema against a development Snowflake database with synthetic data. DDL documentation does not change runtime Mule behavior by itself.

## 5. Validate before submitting

Run the checks supported by your local environment:

```bash
mvn clean test
mvn clean package
```

Some MuleSoft dependencies require access to Anypoint Exchange, and integration tests may need configured external services. In your pull request, state which commands ran, whether they passed, and any checks blocked by missing external configuration. Do not report an unrun check as passing.

## 6. Security is part of the implementation

- Never commit passwords, API tokens, private keys, OTP values or real customer information.
- Use environment-specific secure properties or your approved secret manager for credentials.
- Use synthetic accounts and test data only.
- Do not log sensitive identity, account, card or authentication data.
- Use parameterized database statements and least-privilege database access.
- Consider idempotency, duplicate requests and transaction consistency for money-related operations.
- Do not represent application-side payment logic as a live connection to UPI, IMPS, NEFT, RTGS, NPCI or RBI systems without the required authorized integrations.

If you find an exposed credential, revoke or rotate it immediately. Removing it from the latest file does not remove it from Git history.

## 7. Pull request checklist

Copy this checklist into your pull request:

- [ ] The change has a clear purpose and limited scope.
- [ ] Existing behavior and API compatibility have been considered.
- [ ] RAML, Mule flows, DataWeave and persistence logic agree.
- [ ] Relevant tests were added or updated.
- [ ] Build and test results are reported accurately.
- [ ] Documentation and examples reflect the new behavior.
- [ ] No credentials, secrets or customer data are included.
- [ ] Breaking changes and migration notes are documented.

## 8. Commit message style

Keep commit messages short and action-oriented:

```text
feat: add account statement filtering
fix: handle missing beneficiary response
docs: clarify local Snowflake setup
test: cover invalid transfer amount
security: move provider token to secure config
```

## Reporting a security issue

Please do not publish vulnerability details or active credentials in public issues. Contact the maintainer privately through the contact options on [the GitHub profile](https://github.com/Narsing-s). Include a concise impact summary and safe reproduction steps.

## License

By contributing, you agree that your contributions are submitted under the [Apache License, Version 2.0](LICENSE). You retain copyright in your contributions while granting the rights described by that license.

---

<p align="center">
  <sub>Thank you for helping make the project clearer, safer and more reliable.</sub>
</p>
