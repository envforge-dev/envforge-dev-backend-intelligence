---
name: backend-director
description: Master intent-translation and orchestration skill for backend engineering. Translates vague or informal user requests into structured engineering briefs, classifies application context, and delegates to specialist skills (backend-audit, api-architect, data-layer, reliability-pass, security-pass, performance-pass, production-readiness).
---

# Skill: Backend Director

## Description
Master orchestrator skill for backend engineering workflows. It converts informal, vague, or subjective user prompts ("Bro this backend is messy", "Can this handle production?", "Make this API faster", "I'm getting random 500s") into structured engineering briefs. It determines system context, identifies critical vulnerabilities, and orchestrates specialist skills to execute targeted improvements.

## WHEN TO USE
* User provides vague, informal, or unstructured backend engineering requests.
* Orchestrating multi-step backend refactoring, production preparation, or latency debugging workflows.
* Invoked explicitly via `/skill:backend-director`.

## WHEN NOT TO USE
* User has a hyper-specific single task (e.g. "Add an index to the users table on email"), where direct execution or invoking `/skill:data-layer` directly is faster.

---

## WORKFLOW

### Step 1: Informal Intent Translation
Translate informal user statements into structured technical objectives per `skills/backend-director/references/intent-translation.md`:
* *"Bro this backend is messy"* → Inspect architecture, folder layout, data access boundaries, error handling, and test coverage; propose minimum viable refactor.
* *"Can this handle production?"* → Assess health/readiness probes, connection pooling, query efficiency, migration safety, secrets, structured logging, and smoke tests.
* *"Make this API faster"* → Measure baseline latency, profile SQL/serialization/network I/O, identify measured bottleneck, optimize, and benchmark again.
* *"I'm getting random 500s"* → Reproduce, inspect logs/traces, locate unhandled exceptions, add regression tests, and repair.
* *"This was vibe-coded"* → Check for missing request validations, lack of transactions, raw SQL string concatenation, swallowed exceptions, and missing authorization.

### Step 2: Context Classification
Identify the target application domain:
* SaaS application
* AI Agent / LLM backend
* Data pipeline / Analytics product
* Civic-tech / Public service
* Dashboard / Internal tool
* Mobile backend API

### Step 3: Brief Generation
Construct an internal engineering brief using `skills/backend-director/references/brief-schema.json`.

### Step 4: Specialist Delegation
Route execution to one or more specialist skills:
1. `/skill:backend-audit` (Non-destructive baseline review)
2. `/skill:api-architect` (Endpoint contracts, schema validation, pagination, idempotency)
3. `/skill:data-layer` (Schema, migrations, SQL, indexing, transactions)
4. `/skill:reliability-pass` (Timeouts, retries, queues, graceful shutdown)
5. `/skill:security-pass` (AuthN/AuthZ, secrets, injection, SSRF, LLM tool boundaries)
6. `/skill:performance-pass` (Profiling, query optimization, serialization, caching)
7. `/skill:production-readiness` (Env config, health checks, logging, rollback, smoke tests)

---

## REQUIRED INSPECTION
* `skills/backend-director/references/intent-translation.md`
* `docs/ANTI_SLOP.md`
* `docs/DESIGN_PHILOSOPHY.md`
* `knowledge/contexts/`

## DECISION RULES
* Never demand a formal requirement document from the user. Extract and generate the brief autonomously.
* Favor modular monolith refactoring over splitting services unless independent team/scaling needs are proven.
* Always enforce the priority order: Correctness > Data Integrity > Reliability > Security > Observability > Maintainability > Performance > Scalability.

## OUTPUT
* A structured Engineering Brief followed by orchestrated specialist execution plans.
