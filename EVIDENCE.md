# Evidence contract

Profile flags database, publicApi, backgroundJobs and production are explicit booleans reflecting the actual system. Do not disable checks to get a pass. Each gate record includes id and status (pass, fail, not-run). Executed records require exitCode, command, artifact, revision and environment. Pass requires exit code zero. Use actual immutable revisions, test output and redacted evidence. A complete metadata report does not prove execution or authorize production release. Review actual artifacts and environment. Docker findings are heuristics, not a vulnerability scan.

## Local report integrity
For verify-artifacts each passing record must include sha256 (64 hexadecimal digits). Supply expected revision/environment independently from the records, not by trusting their contents. Report paths are relative to the trusted local artifact root; traversal and symlinks escaping that root are rejected. Empty or over 20 MiB reports are rejected. Use a trusted immutable directory, not an attacker-writable location. Matching bytes and metadata do not prove execution, provenance, test coverage or deployment readiness.
