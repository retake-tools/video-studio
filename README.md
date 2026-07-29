# Retake Video Studio

[简体中文](./README.zh-CN.md)

Video Studio is the official Retake package for a complete, manually
controlled story-to-video production workflow.

The repository publishes one Retake Package from [`package/`](./package). That
single installation contains the Video Studio PluginModule, production
Capabilities, eight Skills, four Workflows, and the bounded Story Production
Director AgentPreset. Story Production is a workflow inside Video Studio, not
a separate repository or product.

Retake Whiteboard remains responsible for the canvas, assets, executions,
history, Package lifecycle, permissions, connections, Provider credentials,
and human Gate decisions. Video Studio owns the story-to-video methods and
their typed inputs, outputs, stages, locks, and review boundaries.

## Install

In Retake Whiteboard 0.1.3 or later, open **Settings → Plugin library**.
To follow the latest stable release and receive update notifications, install:

```text
github:retake-tools/video-studio@main#subdirectory=package
```

For an immutable, reproducible install, use the current release tag:

```text
github:retake-tools/video-studio@v0.1.3#subdirectory=package
```

`main` is the moving stable update channel. The version tag remains fixed and
does not move.

## Development

Canonical development and CI use Node.js 24. Node.js 22 remains a compatibility
gate.

```bash
npm ci
npm run release:check
npm run typecheck
npm test
```

The controlled `.retakepkg` build is performed by the Retake Package
toolchain. Publishing a Registry release, tag, or `main` promotion requires
separate release approval.

## License

Retake Video Studio is available under the
[Apache License 2.0](./LICENSE). Required attribution notices are provided in
[NOTICE](./NOTICE).
