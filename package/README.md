# Retake Video Studio Package

This directory is the portable source for
`design.retake.video-studio@0.1.0`.

The single Retake Package contains:

- the trusted Video Studio PluginModule and production capabilities;
- eight story-to-video Skills;
- four manually controlled Workflows;
- the bounded Story Production Director AgentPreset.

Provider calls remain behind Retake's Adapter and explicit authorization
boundaries. The Package does not own credentials, canvas state, AssetStore,
ExecutionRecord, History, or Gate decisions.
