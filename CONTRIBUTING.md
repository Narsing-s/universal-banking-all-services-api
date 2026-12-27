# Contributing to Universal Banking — All Services API

Thank you for considering a contribution. This repository is a MuleSoft API-led integration project, and contributions should improve correctness, maintainability, security, interoperability or developer experience without overstating production readiness.

## Project principles

- Preserve the existing MuleSoft API-led architecture and established resource contracts unless a change is intentionally proposed.
- Keep RAML, Mule implementation flows, DataWeave transformations and documentation aligned.
- Prefer small, reviewable changes over broad unrelated rewrites.
- Treat banking, identity and customer data as sensitive.
- Do not describe simulated or application-level payment flows as connections to live banking rails.

## Before you start

1. Review the README and the RAML contract at `src/main/resources/api/universal-banking-all-services-sapi.raml`.
2. Check existing issues and pull requests for related work.
3. For a significant feature or breaking API change, open an issue first to discuss the design and compatibility impact.
4. Confirm that your development environment uses the supported Java and Mule Runtime versions documented in the README.

## Development workflow

1. Fork the repository.
2. Create a focused branch from the default branch:

   ```bash
   git checkout -b feature/short-description
   ```

3. Implement the change with clear naming and minimal unrelated edits.
4. Update the RAML contract when resource paths, query parameters, request bodies, response schemas or status codes change.
5. Update relevant Mule XML flows and DataWeave mappings together with the contract.
6. Add or update MUnit tests for success, validation, not-found and failure paths where practical.
7. Update README examples and operational notes when behavior or setup changes.
8. Run the checks available in your environment:

   ```bash
   mvn clean test
   mvn clean package
   ```

   Some connector dependencies require authenticated access to MuleSoft Exchange, and integration tests may require configured external services. Clearly identify any checks that could not be run.

9. Review the final diff for accidental configuration, generated files, credentials or customer information.
10. Push your branch and open a pull request against the default branch.

## Commit messages

Use short, descriptive commit messages. Suggested prefixes:

- `feat:` — new capability
- `fix:` — defect correction
- `docs:` — documentation-only change
- `test:` — test additions or updates
- `refactor:` — internal restructuring without intended behavior change
- `security:` — security hardening

Example: `feat: add account statement response mapping`

## Pull request checklist

- [ ] The purpose and impact of the change are explained.
- [ ] Existing behavior is preserved unless the PR explicitly documents a change.
- [ ] RAML, Mule flows and DataWeave mappings are consistent.
- [ ] Relevant tests were added or updated.
- [ ] Build/test results and any limitations are reported honestly.
- [ ] Documentation and examples are updated.
- [ ] No secrets, tokens, private keys, personal data or production configuration are included.
- [ ] Breaking changes and migration considerations are clearly identified.

## API and banking safety expectations

- Validate input at the API boundary and enforce business rules in the implementation.
- Do not log passwords, OTP values, access tokens, full card details or sensitive identity data.
- Use parameterized database operations and least-privilege database credentials.
- Avoid duplicate financial side effects; consider idempotency and transaction consistency when changing payment-related flows.
- Use synthetic accounts and test amounts only.
- Do not connect to or imply certification by UPI, IMPS, NEFT, RTGS, NPCI or RBI without the required approved integration and authorization.

## Security vulnerabilities

Do not publish vulnerability details, active credentials or exploit instructions in public issues. Contact the maintainer privately through the contact options on https://github.com/Narsing-s. Include a concise impact description and safe reproduction steps.

If you discover a committed credential, notify the maintainer and rotate or revoke it immediately. Removing a secret from the latest commit does not make an exposed credential safe.

## License

By contributing, you agree that your contributions are submitted under the [Apache License 2.0](LICENSE). You retain copyright in your contributions while granting the rights described by that license.
