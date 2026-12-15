# Tarang Internship Board — Production-Ready Capstone

Accessible, responsive full-stack internship portal connecting a vanilla HTML/CSS/JS frontend (`public/`) to an Express 5 REST API (`src/`) backed by SQLite (`node:sqlite`), with shared client/server validation, security headers, rate limiting, structured JSON logging with PII redaction, and health/readiness probes.

**Tests:** 27 passing (`npm test`)   **Smoke check:** 6/6 passing (`scripts/smoke-check.mjs`)

## Features
- Searchable, filterable (`q`, `domain`, `mode`), and paginated internship board (`GET /api/internships`).
- Internship detail view and application form (`POST /api/internships/:id/applications`) with shared client/server validation (`shared/validate-application.js`).
- Loading, empty, error (with retry via `fetchJson`), and success states.
- Operational readiness: `/api/health`, `/api/ready`, `X-Request-Id` tracing, and redacted JSON-lines logging.

## Architecture
```
public/ (HTML, CSS, JS)  ->  Express 5 API (src/)  ->  SQLite (node:sqlite)
```
- **Why `node:sqlite` + Express 5:** Zero native build dependencies on Node 22.13+, fast local persistence, and parameterized (`?`) SQL queries throughout.
- **Why shared validation:** A single module (`shared/validate-application.js` synced to `public/validate-application.js`) guarantees client and server enforce identical rules.

## Run locally
Requires Node.js 22.13 or newer (`node --version`).

```bash
npm install
cp .env.example .env
npm run seed
npm start            # http://localhost:4000
npm test             # runs 27 automated tests
```

## Configuration
| Variable | Example | Purpose |
|---|---|---|
| `PORT` | `4000` | HTTP port for the Express server |
| `DB_FILE` | `./data/board.db` | SQLite database file path |
| `LOG_LEVEL` | `info` | Minimum structured log level (`debug`, `info`, `warn`, `error`) |
| `APP_VERSION` | `1.0.0` | Version reported by `/api/health` |

## API
See [api_contract.md](api_contract.md) for the full contract. Example:
```bash
curl -s http://localhost:4000/api/internships?page=1&pageSize=2
```

## Security
- `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, `X-Frame-Options: DENY`, `Permissions-Policy`, and `x-powered-by` disabled (`src/security.js`).
- Fixed-window IP rate limit (`429 RATE_LIMITED` + `Retry-After`) on `POST /api/internships/:id/applications` with `trust proxy` set to `1`.
- Parameterized SQL (`?`), `20kb` JSON body limit, `http:`/`https:` URL check, and automatic log redaction (`src/logger.js`).

## Operations & Smoke Test
- **Liveness:** `GET /api/health` (`200` with `uptime_s` and `version`).
- **Readiness:** `GET /api/ready` (`200` when `SELECT 1` succeeds; `503 NOT_READY` otherwise).
- **Smoke check output (`node scripts/smoke-check.mjs http://127.0.0.1:4099`):**
```
PASS  GET /api/health is 200  (94 ms)
PASS  GET /api/ready is 200  (13 ms)
PASS  list returns the envelope  (20 ms)
PASS  unknown id is 404 with the error envelope  (11 ms)
PASS  security headers present  (21 ms)
PASS  home page loads in under 2 seconds  (7 ms)

All checks passed
```

## Known limits and next steps
- SQLite is single-node local storage; on ephemeral free hosts, run `npm run seed` on startup or attach a persistent disk (or swap `src/db.js` to hosted Postgres for multi-instance scaling).
- Add live deployment URL, Lighthouse/axe audit numbers in `quality_audit.xlsx`, and a two-minute walkthrough link in `walkthrough_script.md`.
