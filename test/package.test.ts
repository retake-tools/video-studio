import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import {
  activate,
  generationPackageCapability,
  storyboardSheetCapability,
  videoGenerationCapability,
  videoStudioPlugin,
} from '../package/src/index.ts';

test('single plugin exports the three production capabilities', () => {
  assert.equal(typeof activate, 'function');
  assert.deepEqual(
    [
      generationPackageCapability,
      storyboardSheetCapability,
      videoGenerationCapability,
    ].map((entry) => entry.definition.capabilityId).sort(),
    [
      'generation.video.generate',
      'generation.video_package.prepare',
      'previs.storyboard_sheet.generate',
    ],
  );
  assert.equal(Object.keys(videoStudioPlugin.contributions).length, 3);
});

test('single package carries story production and the director preset', async () => {
  const manifest = JSON.parse(
    await readFile(
      new URL('../package/retake.package.json', import.meta.url),
      'utf8',
    ),
  );
  assert.equal(manifest.packageId, 'design.retake.video-studio');
  assert.deepEqual(
    {
      agentPresets: manifest.components.agentPresets.length,
      pluginModules: manifest.components.pluginModules.length,
      skills: manifest.components.skills.length,
      workflows: manifest.components.workflows.length,
    },
    {
      agentPresets: 1,
      pluginModules: 1,
      skills: 8,
      workflows: 4,
    },
  );
  assert.deepEqual(manifest.dependencies, []);
});
