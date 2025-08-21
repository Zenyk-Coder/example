# Asset Checker Master Page BE

Production-style Node.js/TypeScript API that aggregates analytics across multiple projects using the **Strategy** pattern.  
It executes strategies **in parallel**, applies **caching** (Memcached/ElastiCache), includes **error handling**, and is deployable either as **Express** (local) or **AWS Lambda** (via `@vendia/serverless-express`).

## Highlights

- **Clean layering**: Controllers → Services → Strategies.
- **Parallel strategy execution** with robust connection cleanup.
- **Cache first**: per-query caching with configurable TTL.
- **Safe failure**: errors in a single strategy degrade to an empty slice (no global failure).
- **Environment-driven config** (no secrets in code).

## Endpoints (selection)

- `GET /masterpage/sales/general-info`
- `GET /masterpage/sales/supply-info`
- `GET /masterpage/sales/usd-raised-per-country`
- `GET /masterpage/sales/usd-raised-per-token`
- `GET /masterpage/sales/usd-raised-per-wallet`
- `GET /masterpage/sales/average-investment-ticket`
- `GET /masterpage/sales/top-referrals`

> Some endpoints require an `x-api-key`. In demo mode you can disable/adjust auth as needed (see `src/app.ts`).

## Architecture

- **Strategies** (`src/services/strategies/*`) encapsulate project-specific logic (DB/URLs/filters).
- **Service** (`src/services/visualizer.service.ts`) wires strategies into business use-cases.
- **Controller** (`src/controllers/visualizer.controller.ts`) exposes the API.
- **Utilities**:
  - `callFunction()` (in `src/shared/utils.ts`) runs a method on all strategies in parallel, with caching and timing logs.
  - `createDbConnection()` (in `src/shared/db-utils.ts`) provides per-call DB connections; each is **destroyed in `finally`**.
  - Memcached client wrapper is in `src/shared/cache.ts`.

## Local Development

```bash
# 1) Install
yarn

# 2) Configure env
cp sample.env .env
# Edit .env to set DB strings, CACHE_URL, API_KEY, etc.

# 3) Run locally (Express)
yarn start:api
# Server starts; try:
# curl "http://localhost:4000/masterpage/sales/top-referrals"
```
