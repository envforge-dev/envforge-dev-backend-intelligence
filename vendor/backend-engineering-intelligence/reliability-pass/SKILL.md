---
name: reliability-pass
description: Production reliability specialist. Audits and applies request timeouts, exponential backoff retries, circuit breakers, idempotency locks, worker queues, graceful shutdown, health/readiness probes, and failure recovery.
---

# Skill: Reliability Pass

## Description
Specialist skill for engineering resilient backend systems. Implements fault isolation, graceful degradation, request timeouts, bounded retries with exponential backoff and jitter, worker process queue management, graceful shutdown handlers, and liveness/readiness probes.

## WHEN TO USE
* System experiences intermittent network timeouts, worker crashes, or socket exhaustion.
* Implementing background worker queues (BullMQ, Celery), retries, or circuit breakers.
* Adding graceful shutdown or health/readiness HTTP endpoints before deployment.
* Invoked explicitly via `/skill:reliability-pass`.

## WHEN NOT TO USE
* Pure visual or UI tasks.

---

## WORKFLOW

### Step 1: Failure Mode Analysis
Inspect external API calls, database connections, background worker pipelines, and shutdown handlers.

### Step 2: Timeout & Retry Audit
* Enforce explicit timeouts on all HTTP client calls, database queries, and external service requests.
* Configure retries with exponential backoff and randomized jitter to prevent retry storms.

### Step 3: Queue & Concurrency Management
* Ensure background workers have bounded concurrency caps and Dead-Letter Queues (DLQs).
* Remove fire-and-forget unawaited background tasks in request threads.

### Step 4: Lifecycle & Health Probes
* Add `/healthz/liveness` and `/healthz/readiness` endpoints verifying database and dependency status.
* Implement process signal listeners (`SIGTERM`, `SIGINT`) to drain active connections gracefully before exit.

### Step 5: Verification
Run synthetic failure checks and verify via `npm run validate`.

---

## REQUIRED INSPECTION
* `knowledge/reliability/timeouts.md`
* `knowledge/reliability/retries.md`
* `knowledge/reliability/graceful-shutdown.md`
* `knowledge/reliability/health-readiness.md`
* `docs/ANTI_SLOP.md`

## DECISION RULES
* No HTTP request or downstream service call may run without an explicit timeout.
* Retries MUST use exponential backoff with jitter and max attempt caps.
* Background worker queues MUST have a Dead-Letter Queue (DLQ).

## OUTPUT
* Resilient HTTP/DB clients, bounded background workers with DLQs, graceful shutdown signal handlers, and health probe endpoints.
