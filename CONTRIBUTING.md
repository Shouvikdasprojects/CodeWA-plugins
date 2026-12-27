# Contributing to CodeWA Plugins

Thank you for helping grow the **CodeWA Plugins** ecosystem! Every contributor is automatically credited in the [Contributors section](./README.md#-contributors) once a pull request is merged.

## How to Contribute

1. Fork [Shouvikdasprojects/CodeWA-plugins](https://github.com/Shouvikdasprojects/CodeWA-plugins) and create a feature branch from `main`.
2. Keep each plugin focused, dependency-light, and least-privilege (declare only required `permissions`).
3. Follow the standards in [PLUGIN-STANDARD.md](./PLUGIN-STANDARD.md).
4. Add or update unit tests and verify locally:
   ```bash
   npm test
   npm run typecheck
   npm run catalog:check
   ```
5. Open a pull request describing what changed, why it helps, and which CodeWA version you tested against.

## Ground Rules

- Follow our [Code of Conduct](./CODE_OF_CONDUCT.md).
- Report security issues privately per [SECURITY.md](./SECURITY.md).
- Never commit secrets, session credentials, or personal phone numbers.
