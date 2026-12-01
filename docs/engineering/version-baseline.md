# Version baseline (verified 1 December 2026)

| Component | Baseline | Notes |
|---|---:|---|
| Node.js | 26 LTS | Active LTS line |
| NestJS | 12.x | Released August 2026; confirm Node generator requirements when bootstrapping/upgrading |
| Nx | 24.1.x | Current Nx line; 24.1 release adds NestJS 12 support |
| TypeScript | 6.x | TypeScript 6.0 is released; observe migration/deprecation notes |
| PostgreSQL | 19 | Current major release |
| Apache Kafka | 4.4.0 | Current supported release found on official downloads page |
| Redis Open Source | 8.12 | Current GA standard release; check support lifecycle before production adoption |

Official sources:
- Node.js release schedule: https://nodejs.org/en/about/previous-releases
- NestJS compatibility: https://docs.nestjs.com/faq/versions
- Nx releases: https://nx.dev/docs/reference/releases
- Nx changelog: https://nx.dev/changelog
- TypeScript 6 announcement: https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/
- PostgreSQL versioning: https://www.postgresql.org/support/versioning/
- Kafka downloads: https://kafka.apache.org/downloads/
- Redis version management: https://redis.io/docs/latest/operate/oss_and_stack/install/version-mgmt/

These are version baselines, not a claim that every package combination has been installed and integration-tested in this generated scaffold. Keep package versions aligned and verify dependency compatibility during the first installation.
