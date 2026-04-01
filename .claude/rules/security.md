---
paths:
  - "src/auth/**"
  - "src/middleware/**"
  - "src/services/api*"
  - "**/*auth*"
  - "**/*secret*"
  - "**/*token*"
---

# Security Rules

## Secrets
- NEVER hardcode secrets, API keys, tokens, or passwords.
- Use environment variables via process.env.
- Validate required env vars exist at startup.

## Input Validation
- Validate ALL user input at the boundary (API routes, form handlers).
- Use schema validation (zod, joi, yup).
- Sanitize before database queries.

## Authentication
- Never store passwords in plain text — use bcrypt/argon2.
- Implement rate limiting on auth endpoints.
- Use short-lived JWTs with refresh tokens.

## API Security
- Always use HTTPS.
- Configure CORS properly (never use * in production).
- Add request size limits.
- Validate Content-Type headers.
