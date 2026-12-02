# Pharma QMS — deviation tracking prototype

A demonstration web application for recording and reviewing pharmaceutical quality deviations. The interface includes a QA dashboard, deviation register, case detail pages, and reporting views.

**Status:** portfolio prototype. It is **not** a validated quality management system, and its implementation should not be used to manage real GMP records or patient-related information.

## Features visible in the code

- Register and review deviations with severity, status, product/batch fields, assigned personnel and due dates.
- Search, filter, and sort the deviation register by status, severity and type.
- Display QA summary statistics, monthly trends, overdue corrective and preventive actions (CAPA), and other reporting views.
- Explore root-cause information and CAPA plans linked to demo deviation records.
- Optional experimental assistance through an external model API; this is not a validated decision-making or regulatory-compliance tool.

## Technology

Next.js 16, React 19, TypeScript, and associated UI libraries.

The application currently uses **in-memory demo records** rather than a persistent production database. Changes may not survive restarts or deployments. The included sample cases are for demonstration purposes.

## Local development

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. Requires Node.js 22 (the version used by the automated checks).

For optional model-assisted features, create a local `.env.local` containing `OPENROUTER_API_KEY=<your-key>` (never commit real credentials). The rest of the demo can be reviewed without enabling those features. Do not use real company or patient data with the external model API.

## Automated checks

GitHub Actions runs `npm ci` and `npx tsc --noEmit` on changes to `main` and pull requests. These checks verify dependency installation and TypeScript typing; they are **not** end-to-end functional tests, validation of GMP compliance, or security testing.

To run the same check locally:

```bash
npm ci
npx tsc --noEmit
```

## Scope

This project illustrates UI and software prototyping around deviation tracking. It does not establish GMP compliance, audit-trail integrity, access controls, durable storage, or system validation.

A public deployment, if available, is a demo rather than a system intended for operational pharmaceutical quality records.

## Public demo mode and paid API access

The public interface uses **demo responses by default**, even if an OpenRouter key exists in the deployment environment. Classification, CAPA drafts and investigation plans return clearly labeled examples for UI demonstrations. Completeness checking is performed locally and does not require an external service. **Demo responses are not GMP assessments and must not be used for production decisions.**

For server-to-server testing only, paid model requests require **all three** server-side environment settings:

- `ENABLE_PAID_AI=true` (default: disabled).
- `OPENROUTER_API_KEY` (the actual provider key).
- `AI_ADMIN_TOKEN` (an independent random secret, at least 32 characters).

An authorized request must also supply `Authorization: Bearer <AI_ADMIN_TOKEN>`. Ordinary web browsers do not possess this secret, so the public UI stays in demo mode even when paid access is explicitly enabled. **Never place `AI_ADMIN_TOKEN` or `OPENROUTER_API_KEY` in client-side code or a `NEXT_PUBLIC_` variable.** Disable paid access on publicly exposed demos unless you have implemented proper user authentication and request quotas. This bearer mechanism is a protective testing gate, not a replacement for full production authentication and rate limiting.

The automated TypeScript and demo-mode tests run with `npm ci`, `npx tsc --noEmit`, and `node --experimental-strip-types --test tests/demo-mode.test.mjs`.

## Verified production checks

The GitHub Actions workflow now installs dependencies with `npm ci`, checks TypeScript, exercises the paid-API guard and demo response contracts, builds the production Next.js application, **starts the production server and sends HTTP requests** to each demonstration API action. The HTTP tests run with `ENABLE_PAID_AI=false` and cannot spend provider tokens. This covers the running demo API; it does not validate every screen interaction or any external hosted deployment.

Run the complete app checks locally with Node.js 22:

```bash
npm ci
npx tsc --noEmit
node --experimental-strip-types --test tests/demo-mode.test.mjs
npm run build
npm run start -- --port 3100
```

In a second terminal, run `node scripts/smoke-demo.mjs http://127.0.0.1:3100`.
