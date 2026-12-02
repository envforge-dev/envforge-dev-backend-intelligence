# Evidence contract

Profile flags database, publicApi, backgroundJobs and production are explicit booleans reflecting the actual system. Do not disable checks to get a pass. Each gate record includes id and status (pass, fail, not-run). Executed records require exitCode, command, artifact, revision and environment. Pass requires exit code zero. Use actual immutable revisions, test output and redacted evidence. A complete metadata report does not prove execution or authorize production release. Review actual artifacts and environment. Docker findings are heuristics, not a vulnerability scan.
