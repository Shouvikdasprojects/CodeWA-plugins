# Security Policy

## Reporting a Vulnerability

Please **do not** report security vulnerabilities through public GitHub issues.

Instead, report them privately using one of these channels:

- **GitHub Security Advisories** — [Open a private advisory](https://github.com/Shouvikdasprojects/CodeWA-plugins/security/advisories/new)
- **Email** — **shouvikdaswork@gmail.com**

Include as much detail as possible:

- Affected plugin name and version
- Impact and reproduction steps or proof of concept
- Any relevant manifest permissions or configuration

## Plugin Security Guidelines

- Keep plugins least-privilege: declare only the `permissions` and `sessions` scopes you actually need.
- Never hardcode API keys, tokens, or secrets in plugin source code — use `secret`-flagged config fields.
- Validate all external inputs and keep dependencies minimal and up to date.
- Use `ctx.net.fetch` so outbound requests pass through CodeWA's SSRF guardrails.

## Response

We aim to acknowledge reports within **48 hours** and provide a fix or mitigation plan as quickly as possible.
