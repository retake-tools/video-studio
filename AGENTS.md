# AGENTS.md

This repository contains the official Retake Video Studio Root Package and its
trusted Web PluginModule.

## Architecture boundaries

- Video Studio owns story-to-video Capabilities, Skills, Workflows,
  AgentPresets, commands, panels, parameters, and production semantics.
- Retake Whiteboard owns canvas state, Block and Edge mutation, AssetStore,
  ExecutionRecord, History, Package lifecycle, trust, fallback UI, and
  persistence.
- Provider-specific execution continues through Retake Adapter and Connection
  contracts. Video Studio must not read credentials or call private Whiteboard
  stores.
- Capability output must use the public Retake execution boundary.
- Gate decisions, candidate acceptance, paid Provider submission, Package
  installation, and permission changes remain explicit user or Host actions.

## Package shape

Keep one repository and one portable Retake Package under `package/`. Do not
split Story Production, Skills, Workflows, or AgentPresets into independently
installed packages unless they acquire independent versions and real
consumers.

## Branch workflow

Treat `main` as the public release branch and `develop` as the stable
integration branch. Start feature work from `develop` on `codex/*` branches.
Merge only complete, verified slices into `develop`; release to `main` only
after explicit user approval.

Delete local and remote feature branches after they are merged.

## Verification

Run `npm run release:check`, `npm run typecheck`, and `npm test`. Also run a
deterministic controlled build with the Retake Package toolchain and the
relevant Whiteboard integration gates before merging.
