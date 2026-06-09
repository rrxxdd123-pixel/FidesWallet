# Architecture

## Components

- **Client (`apps/client`)**: React/Vite web application for wallet connection, portfolio display, tokenized stock discovery, order preview, and trade confirmation UX.
- **Backend (`apps/backend`)**: Fastify API service for health checks, supported assets, market-data provider adapters, order-policy evaluation, execution-provider adapters, and audit logging.
- **Shared package (`packages/shared`)**: TypeScript types and constants reused by the client and backend.
- **Infrastructure (`infra`)**: Local development infrastructure definitions and future deployment manifests.

## Initial API boundaries

- `GET /health` returns backend service health.
- `GET /assets` returns the tokenized stock universe exposed by the shared package.
- Future order endpoints should split quote, preview, compliance check, and execution submission into explicit steps.

## Security and compliance considerations

- Keep private keys client-side or in audited custody infrastructure; the backend should not receive raw user private keys.
- Validate wallet ownership with signed messages before sensitive actions.
- Add KYC/AML, jurisdiction, market-hours, sanctions, suitability, and instrument-availability checks before enabling real trading.
- Maintain immutable audit logs for order previews, approvals, submissions, and provider responses.
