# Retake Video Studio

[English](./README.md)

Video Studio 是 Retake 官方的完整故事到视频生产 Package。

本仓库只发布 [`package/`](./package) 下的一个 Retake Package。一次安装同时包含 Video Studio
PluginModule、视频生产 Capability、8 个 Skill、4 个 Workflow 和受限的 Story Production
Director AgentPreset。Story Production 是 Video Studio 内部的生产流程，不是另一个仓库或产品。

Retake Whiteboard 继续负责画布、Asset、Execution、History、Package 生命周期、权限、Connection、
Provider 凭据和人工 Gate；Video Studio 负责故事到视频方法及其 typed 输入、输出、Stage、lock 和
评审边界。

## 安装

在 Retake Whiteboard 0.1.3 或更高版本中打开 **设置 → 插件库**。如需跟随最新稳定版并接收更新
通知，输入：

```text
github:retake-tools/video-studio@main#subdirectory=package
```

如需不可变且可复现的安装，使用当前发布 tag：

```text
github:retake-tools/video-studio@v0.1.3#subdirectory=package
```

`main` 是持续移动的稳定更新通道；版本 tag 保持固定。

## 开发验证

canonical 开发和 CI 使用 Node.js 24，Node.js 22 保持兼容门禁：

```bash
npm ci
npm run release:check
npm run typecheck
npm test
```

确定性 `.retakepkg` 由 Retake Package Toolchain 构建。发布 Registry release、tag 或提升到
`main` 仍需要单独的发布确认。

## 开源协议

Retake Video Studio 使用 [Apache License 2.0](./LICENSE)，需要保留的署名信息见
[NOTICE](./NOTICE)。
