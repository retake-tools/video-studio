import {
  defineCapability,
  definePlugin,
  type PluginActivationContext,
  type RetakeCapabilityContributionV2,
} from '@retake/plugin-api';

type CapabilityDefinition =
  RetakeCapabilityContributionV2['definition'];

export const storyboardSheetCapability = capability({
  capabilityId: 'previs.storyboard_sheet.generate',
  category: 'previsualization',
  definitionHash: 'sha256:retake-previs-storyboard-sheet-generate-v1',
  displayName: localized(
    'Generate storyboard sheet',
    '生成故事板宫格图',
  ),
  inputSlots: [
    input({
      artifactTypes: ['storyboard_plan'],
      bindingKinds: ['block', 'asset', 'artifact_revision'],
      dataTypes: ['document'],
      semanticRole: 'storyboard_plan',
      slotId: 'storyboard_plan',
    }),
    input({
      bindingKinds: ['inline', 'block'],
      dataTypes: ['text'],
      schemaRef: 'retake.storyboard-unit-id/v1',
      semanticRole: 'storyboard_unit_id',
      slotId: 'unit_id',
    }),
    input({
      artifactTypes: [
        'character_reference',
        'scene_reference',
        'prop_reference',
        'storyboard_reference',
        'reference',
      ],
      bindingKinds: ['block', 'asset', 'artifact_revision'],
      cardinality: 'many',
      dataTypes: ['image'],
      required: false,
      semanticRole: 'reference',
      slotId: 'references',
    }),
  ],
  outputSlots: [{
    artifactType: 'storyboard_sheet',
    cardinality: 'many',
    dataType: 'image',
    projectionBlockTypes: ['image'],
    schemaRef: 'retake.storyboard-sheet-image/v1',
    semanticRole: 'storyboard_sheet',
    slotId: 'storyboard_sheet',
  }],
  parametersSchemaRef:
    'definitions/previs.storyboard_sheet.generate.parameters.json',
  runtimeRequirements: [
    'image_generation',
    'multi_candidate_output',
    'durable_asset_output',
  ],
  schemaVersion: 2,
  supportedAdapterClasses: ['image.generate', 'agent_runtime.media'],
  version: '0.1.0',
});

export const generationPackageCapability = capability({
  capabilityId: 'generation.video_package.prepare',
  category: 'media_generation',
  definitionHash:
    'sha256:retake-generation-video-package-prepare-manifest-v2',
  displayName: localized(
    'Prepare video generation package',
    '准备视频生成包',
  ),
  inputSlots: [
    input({
      artifactTypes: ['storyboard_plan'],
      bindingKinds: ['block', 'asset', 'artifact_revision'],
      dataTypes: ['document'],
      semanticRole: 'storyboard_plan',
      slotId: 'storyboard_plan',
    }),
    input({
      artifactTypes: ['storyboard_sheet'],
      bindingKinds: ['artifact_revision'],
      dataTypes: ['image'],
      semanticRole: 'approved_storyboard_sheet',
      slotId: 'storyboard_sheet',
    }),
    input({
      bindingKinds: ['inline'],
      dataTypes: ['text'],
      schemaRef: 'retake.storyboard-unit-id/v1',
      semanticRole: 'storyboard_unit_id',
      slotId: 'unit_id',
    }),
    input({
      artifactTypes: [
        'character_reference',
        'scene_reference',
        'prop_reference',
        'storyboard_reference',
        'reference',
      ],
      bindingKinds: ['block', 'asset', 'artifact_revision'],
      cardinality: 'many',
      dataTypes: ['image', 'video', 'audio'],
      required: false,
      semanticRole: 'generation_reference',
      slotId: 'references',
    }),
    input({
      bindingKinds: ['inline'],
      dataTypes: ['structured_data'],
      schemaRef: 'retake.generation-reference-manifest/v1',
      semanticRole: 'generation_reference_manifest',
      slotId: 'reference_manifest',
    }),
    input({
      bindingKinds: ['inline', 'block', 'asset', 'artifact_revision'],
      cardinality: 'optional',
      dataTypes: ['text', 'document'],
      required: false,
      semanticRole: 'instruction',
      slotId: 'instruction',
    }),
  ],
  outputSlots: [{
    artifactType: 'video_generation_package',
    cardinality: 'one',
    dataType: 'document',
    projectionBlockTypes: ['document'],
    schemaRef: 'retake.video-generation-package-markdown/v1',
    semanticRole: 'video_generation_package',
    slotId: 'generation_package',
  }],
  parametersSchemaRef:
    'definitions/generation.video_package.prepare.parameters.json',
  runtimeRequirements: [
    'multimodal_text_generation',
    'approved_storyboard_sheet_revision',
    'typed_reference_manifest',
    'durable_asset_output',
  ],
  schemaVersion: 2,
  supportedAdapterClasses: ['agent_runtime.text'],
  version: '0.2.0',
});

export const videoGenerationCapability = capability({
  capabilityId: 'generation.video.generate',
  category: 'video_generation',
  definitionHash:
    'sha256:retake-generation-video-generate-approved-package-v1',
  displayName: localized(
    'Generate video from approved package',
    '从已批准生成包生成视频',
  ),
  inputSlots: [
    input({
      artifactTypes: ['video_generation_package'],
      bindingKinds: ['artifact_revision'],
      dataTypes: ['document'],
      semanticRole: 'approved_generation_package',
      slotId: 'generation_package',
    }),
    input({
      artifactTypes: [
        'character_reference',
        'scene_reference',
        'prop_reference',
        'storyboard_reference',
        'reference',
      ],
      bindingKinds: ['asset', 'artifact_revision'],
      cardinality: 'many',
      dataTypes: ['image', 'video', 'audio'],
      required: false,
      semanticRole: 'generation_reference',
      slotId: 'references',
    }),
  ],
  outputSlots: [{
    artifactType: 'video_clip',
    cardinality: 'many',
    dataType: 'video',
    projectionBlockTypes: ['video'],
    schemaRef: 'retake.video-set/v1',
    semanticRole: 'generated_video',
    slotId: 'videos',
  }],
  parametersSchemaRef:
    'definitions/generation.video.generate.parameters.json',
  runtimeRequirements: [
    'video_generation',
    'durable_asset_output',
    'explicit_external_action_authorization',
  ],
  schemaVersion: 2,
  supportedAdapterClasses: ['video.generate'],
  version: '0.1.0',
});

export const videoStudioPlugin = definePlugin({
  contributions: {
    generationPackageCapability,
    storyboardSheetCapability,
    videoGenerationCapability,
  },
  setup: activate,
});

export function activate(_context: PluginActivationContext): {
  dispose(): void;
} {
  return {
    dispose() {},
  };
}

function capability(
  definition: CapabilityDefinition,
): RetakeCapabilityContributionV2 {
  return defineCapability({
    apiVersion: 2,
    definition,
    kind: 'capability',
  });
}

type InputSlot = CapabilityDefinition['inputSlots'][number];

function input(
  value: Omit<InputSlot, 'artifactTypes' | 'cardinality' | 'required'>
    & Partial<Pick<InputSlot, 'artifactTypes' | 'cardinality' | 'required'>>,
): InputSlot {
  return {
    ...value,
    artifactTypes: value.artifactTypes ?? [],
    cardinality: value.cardinality ?? 'one',
    required: value.required ?? true,
  };
}

function localized(defaultText: string, chinese: string) {
  return {
    default: defaultText,
    locales: {
      'zh-CN': chinese,
    },
  };
}
