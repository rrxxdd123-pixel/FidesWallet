# FidesWallet Trading Wallet

FidesWallet is a Web3 trading wallet focused on tokenized stock trading. The repository is organized as a monorepo with separate client and backend applications plus shared packages for cross-cutting types and utilities.

## Repository layout

```text
apps/
  client/      Web app wallet/trading UI
  backend/     API service for market data, trading orchestration, and wallet sessions
packages/
  shared/      Shared TypeScript domain types and constants
docs/
  architecture.md  High-level system architecture
infra/
  docker-compose.yml  Local infrastructure placeholders
```

## Getting started

> This is an initial scaffold. Application code and integrations are intentionally minimal.

1. Install dependencies with your preferred Node package manager.
2. Copy the environment examples:
   - `apps/client/.env.example` to `apps/client/.env.local`
   - `apps/backend/.env.example` to `apps/backend/.env`
3. Start local services from `infra/` when backend dependencies are added.
4. Run the client and backend in separate terminals.

## Suggested package manager

The workspace is configured for `pnpm`:

```bash
pnpm install
pnpm dev
```

## Product scope

The first version targets:

- Web3 wallet connection and session management.
- Tokenized stock discovery and watchlists.
- Quote, order preview, and trade submission workflows.
- Backend policy checks, audit logging, and integration boundaries for market data and execution providers.

## Compliance note

Tokenized stock trading may involve securities, broker-dealer, KYC/AML, sanctions, tax, and jurisdiction-specific requirements. This scaffold does not implement regulated trading functionality; those controls must be designed before production use.
