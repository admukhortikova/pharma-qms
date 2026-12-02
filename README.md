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
npm install
npm run dev
```

Open `http://localhost:3000`.

For the optional model-assisted features, the server reads `OPENROUTER_API_KEY` from its environment. Do not commit API keys or sensitive company data.

## Scope

This project illustrates UI and software prototyping around deviation tracking. It does not establish GMP compliance, audit-trail integrity, access controls, durable storage, or system validation.

A public deployment, if available, is a demo rather than a system intended for operational pharmaceutical quality records.
