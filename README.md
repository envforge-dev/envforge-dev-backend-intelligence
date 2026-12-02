# Backend Intelligence v0.1.0

Unified AI backend, database, security and server engineering workflow. Implement real behavior and verify it instead of simulating success.

## Use with an AI
Share the repository link and your business or technical brief. If intent is clear, start from [SKILL.md](SKILL.md). [AI.md](AI.md) includes the original core source and workflow; [ROUTING.md](ROUTING.md) directs the assistant to local upstream references. Host link and execution access vary.

## Original verification helper
Node.js 20+, no runtime packages:
```sh
node backend.mjs plan examples/profile.json
node backend.mjs assess examples/profile.json examples/evidence.json
node backend.mjs docker-audit Dockerfile
node --test tests/*.test.mjs
```
The empty evidence fixture intentionally returns BLOCKED and exit 1. This helper checks declared metadata and selected Dockerfile risks; it does not run application tests, authenticate artifacts or certify readiness.

[All 19 upstream sources](UPSTREAM.md) · [Imported files](vendor/README.md) · [Evidence contract](EVIDENCE.md) · [Test report](TESTING.md)

Selected documents from eight upstream projects are included; other projects remain external references. No upstream installers, servers or executable packages bundled. Original project license pending owner selection.
