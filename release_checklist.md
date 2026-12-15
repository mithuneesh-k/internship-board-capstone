# Release checklist

## Code

- [x] All tests pass (Tasks 2, 3 and 4 — `27/27` passing).
- [x] No `console.log` left in `src/`; structured `logger` used everywhere.
- [x] No secrets in Git history (`.env` in `.gitignore`, `.env.example` has keys only).

## Product

- [x] Responsive layout and full journey (search, filter, detail, apply).
- [x] Every state has a next step: loading, empty, error (with retry), success.
- [x] Plain, consistent terminology throughout.

## Operations

- [x] `/api/health` and `/api/ready` answer `200` locally and pass `scripts/smoke-check.mjs`.
- [ ] Health check path (`/api/ready`) set on the live host after deploy.
- [x] Smoke test passes (`6/6` checks).
- [ ] Rollback verified on live host.

## Quality

- [ ] Lighthouse accessibility 95+ recorded in `quality_audit.xlsx`.
- [ ] axe DevTools check recorded in `quality_audit.xlsx`.
- [ ] Performance budget verified on live URL.

## Docs

- [x] README: architecture, setup, env vars, seed, test, security, operations, smoke test, limits.
- [ ] Live URL and two-minute walkthrough recorded and linked.
