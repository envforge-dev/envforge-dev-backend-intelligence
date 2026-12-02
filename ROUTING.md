# Skill routing

Apply the unified SKILL.md workflow; do not activate every upstream instruction simultaneously. User constraints, authorization and installed framework versions take precedence.

| Stage | Sources |
|---|---|
| Architecture & API | vendor/wshobson-agents/architecture-patterns/SKILL.md; vendor/wshobson-agents/api-design-principles/SKILL.md; vendor/ecc/backend-patterns/SKILL.md; vendor/backend-engineering-intelligence/backend-director/SKILL.md |
| Data | vendor/claude-skills/database-schema-designer/SKILL.md; vendor/ecc/database-migrations/SKILL.md; vendor/ecc/postgres-patterns/SKILL.md; vendor/supabase-agent-skills/supabase-postgres-best-practices/SKILL.md |
| Secrets & security | vendor/claude-skills/env-secrets-manager/SKILL.md; vendor/ecc/security-review/SKILL.md; vendor/production-stack-skills/production-security/SKILL.md; external Trail of Bits and OWASP ASVS |
| Frameworks | vendor/production-stack-skills/production-fastapi/SKILL.md; vendor/laravel-boost/README.md; vendor/cloudflare-skills/workers-best-practices/SKILL.md; external FastAPI template |
| Containers & release | vendor/ecc/docker-patterns/SKILL.md; vendor/ecc/deployment-patterns/SKILL.md; vendor/production-stack-skills/production-docker/SKILL.md; vendor/production-stack-skills/production-deploy/SKILL.md |
| Server | External Coolify or Dokku; Caddy or Traefik when needed |
| Reliability | vendor/backend-engineering-intelligence/reliability-pass/SKILL.md; vendor/backend-engineering-intelligence/production-readiness/SKILL.md; vendor/production-stack-skills/production-monitoring/SKILL.md; external Prometheus and k6 |
| Additional review | Mayanklau backend-skill and Borghei senior-backend (reference only) |

Do not install competing frameworks or proxies indiscriminately. Read sources when relevant, review embedded commands independently, and never execute them automatically. Verify official current docs before using APIs or deployment settings. No production data or credentials in test fixtures.

## Expanded references
- Debugging and verification: vendor/superpowers/skills/systematic-debugging/SKILL.md, test-driven-development/SKILL.md and verification-before-completion/SKILL.md (same skills directory).
- API and reliability: vendor/addy-agent-skills/skills/api-and-interface-design/SKILL.md, security-and-hardening/SKILL.md, observability-and-instrumentation/SKILL.md, performance-optimization/SKILL.md (same directory).
- Specialists: vendor/voltagent/categories/03-infrastructure/sre-engineer.md, database-administrator.md, devops-incident-responder.md; categories/04-quality-security/security-auditor.md.
- Redis: vendor/redis/skills/redis-connections/SKILL.md, redis-security/SKILL.md and redis-clustering/SKILL.md.
- Prisma: vendor/prisma/prisma-orm-setup/SKILL.md and prisma-client-api/SKILL.md.
- Neon: vendor/neon/skills/neon-postgres/SKILL.md.
- Firebase: vendor/firebase/skills/firebase-auth-basics/SKILL.md and firebase-security-rules-auditor/SKILL.md.
- Sentry: vendor/sentry/skills/security-review/SKILL.md, gha-security-review/SKILL.md and django-perf-review/SKILL.md.
- Further external references: HashiCorp agent-skills, Microsoft Azure skills, Vercel agent-skills, Agentic Awesome Skills, Claude Code Toolkit. No files imported from these five in this release.
