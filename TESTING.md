# Initial validation

Twelve direct assertions on authored JS functions passed in a JS runtime on December 2, 2026. Equivalent Node tests and CI included; CI not confirmed at creation. No upstream runtimes or actual application workloads tested. Synthetic fixtures are not release evidence.

- PASS: all gates
- PASS: missing gate blocked
- PASS: complete metadata
- PASS: nonzero pass rejected
- PASS: missing artifact rejected
- PASS: duplicate rejected
- PASS: unknown rejected
- PASS: failure blocked
- PASS: explicit profile
- PASS: unsafe Dockerfile
- PASS: nonroot versioned Dockerfile
- PASS: multistage final user

## v0.2 validation
Seven direct policy smoke assertions passed using a simplified assessment fixture in the JS tool runtime. Node tests exercise the actual integrated functions and local report hashes, changed files, missing files and path traversal/symlink escape. Full CI not confirmed at commit time. No real backend or upstream runtime benchmark performed.
