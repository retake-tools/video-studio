# Contributing

Create feature branches from `develop` using the `codex/` prefix for
agent-authored work. Keep the single-package boundary and run:

```bash
npm run release:check
npm run typecheck
npm test
```

Do not commit credentials, user workspaces, generated Package archives, or
Provider responses.
