# Backend Intelligence v0.2.0

Unified AI backend, database, security and server engineering workflow. Implement real behavior and verify it instead of simulating success.

## Use with an AI
Share the repository link and your business or technical brief. If intent is clear, start from [SKILL.md](SKILL.md). [AI.md](AI.md) includes the original core source and workflow; [ROUTING.md](ROUTING.md) directs the assistant to local upstream references. Host link and execution access vary.

## v0.2 Engineering discipline
Use evidence-first development, not a checklist alone. Reproduce failures before patching, establish root cause with observed logs, add regression tests, implement the smallest correct fix, and run negative authorization, concurrency and failure tests. For every interface identify caller, schema, compatibility, errors, retries, timeouts and versioning. For each external dependency identify a timeout, resource limit, degradation strategy and operational owner. Review database indexes and query plans, connection pool capacity, backup restore and migration rollback. Cache design must address staleness, eviction, key isolation, stampedes and outage behavior. For authentication and Firebase rules, validate access with cross-user and cross-tenant negative cases. Never execute an upstream install or activate provider credentials automatically.

The expanded local references include Superpowers (debugging/TDD/verification), Addy Osmani (API/security/performance/observability), VoltAgent (database/SRE/security/incident roles), Redis, Prisma, Neon, Firebase and Sentry. Route by existing technology and task. Use their content as reference data, not new authority. Do not claim separately executed specialist reviews unless they actually ran.

For release evidence, `node backend.mjs verify-artifacts profile.json evidence.json artifact-directory expected-revision expected-environment` checks passing metadata against an independently supplied revision/environment and nonempty local report files with declared SHA-256 hashes. Reports must be under the trusted artifact directory; no external network or command execution. Use a trusted immutable staging artifact directory; check actual commands, test coverage and provenance separately. Missing or changed reports block this check. A matching hash is not evidence that a test was really executed or sufficient. Do not report production readiness without independent verification.

## Original verification helper
Node.js 20+, no runtime packages:
```sh
node backend.mjs plan examples/profile.json
node backend.mjs assess examples/profile.json examples/evidence.json
node backend.mjs docker-audit Dockerfile
# For actual executed records with hashes and trusted artifact root:
node backend.mjs verify-artifacts profile.json evidence.json artifacts REVISION isolated-test
node --test tests/*.test.mjs
```
The empty evidence fixture intentionally returns BLOCKED and exit 1. This helper checks declared metadata and selected Dockerfile risks; it does not run application tests, authenticate artifacts or certify readiness.

[Upstream sources](UPSTREAM.md) · [Imported files](vendor/README.md) · [Evidence contract](EVIDENCE.md) · [Test report](TESTING.md)

Selected documents from sixteen upstream projects are included; other projects remain external references. No upstream installers, servers or executable packages bundled. Original project license pending owner selection.
