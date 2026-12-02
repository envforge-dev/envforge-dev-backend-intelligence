---
name: production-readiness
description: Production launch specialist. Verifies environment configurations, migration safety, health/readiness probes, structured logging, secret loading, backups, rollback plans, and smoke tests before release.
---

# Skill: Production Readiness

## Description
Last-20%-before-launch specialist skill. Prepares hackathon prototypes, local MVPs, or newly refactored backend services for real-world production deployment. Ensures deployment hygiene, environment variable validation, structured JSON logging, health probes, database backup/rollback strategies, and smoke test suites.

## WHEN TO USE
* Preparing a project for live client demos, hackathon submission, or production deployment ("Make this ready for launch").
* Auditing deployment configuration, environment variables, health probes, and structured logging.
* Invoked explicitly via `/skill:production-readiness`.

## WHEN NOT TO USE
* Early-stage conceptual ideation.

---

## WORKFLOW

### Step 1: Environment & Secrets Verification
* Ensure all environment variables are explicitly typed and validated on startup (Pydantic / Zod env schema).
* Verify zero secrets or API keys are embedded in source code or dockerfiles.

### Step 2: Health & Readiness Probes
* Confirm `/healthz/liveness` and `/healthz/readiness` routes exist and verify database and upstream service connectivity.

### Step 3: Observability & Structured Logging
* Replace raw stdout `console.log()` / `print()` statements with structured JSON logger (Pino, Winston, structlog).
* Ensure request correlation IDs (`X-Request-ID`) propagate through logs.

### Step 4: Migration Safety & Rollback Verification
* Verify database migrations run cleanly in isolated containers and support backward-compatible rollbacks.
* Confirm database backup policies are documented.

### Step 5: End-to-End Smoke Test
Run automated API smoke tests against target deployment routes and verify via `npm run validate`.

---

## REQUIRED INSPECTION
* `knowledge/deployment/twelve-factor.md`
* `knowledge/deployment/health-checks.md`
* `knowledge/observability/structured-logging.md`
* `docs/ANTI_SLOP.md`

## DECISION RULES
* Production deployment without validated environment variables is strictly forbidden.
* Production logs MUST be structured JSON with log levels and timestamps.
* A passing smoke test suite is required before issuing a "Production Ready" verdict.

## OUTPUT
* Validated env schemas, structured JSON logging setup, health check routes, deployment configuration files, and a Production Readiness Sign-off Report.
