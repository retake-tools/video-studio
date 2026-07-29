import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const packageRoot = new URL('../package/', import.meta.url);
const manifest = await readJson('retake.package.json');
const plugin = await readJson('retake.plugin.json');

assert.equal(manifest.packageId, 'design.retake.video-studio');
assert.equal(manifest.version, '0.1.3');
assert.equal(manifest.retakeHostCompatibility, '>=0.1.3 <0.2.0');
assert.equal(manifest.license, 'Apache-2.0');
assert.equal(manifest.files.includes('NOTICE'), true);
assert.deepEqual(manifest.dependencies, []);
assert.equal(manifest.components.pluginModules.length, 1);
assert.equal(manifest.components.skills.length, 8);
assert.equal(manifest.components.workflows.length, 4);
assert.equal(manifest.components.agentPresets.length, 1);
assert.equal(
  manifest.components.pluginModules[0].pluginModuleId,
  plugin.pluginModuleId,
);
assert.equal(
  manifest.components.pluginModules[0].definitionHash,
  plugin.definitionHash,
);
assert.deepEqual(
  plugin.contributions.map((entry) => entry.contributionId),
  [...plugin.contributions]
    .map((entry) => entry.contributionId)
    .sort(compareText),
);
assert.deepEqual([...manifest.files].sort(compareText), manifest.files);

const definitions = await Promise.all(
  plugin.contributions.map((entry) => readJson(entry.definitionPath)),
);
for (const [index, definition] of definitions.entries()) {
  const contribution = plugin.contributions[index];
  assert.equal(contribution.definitionHash, definition.definitionHash);
  assert.equal(definition.schemaVersion, 2);
  assert.equal(
    manifest.components.pluginModules[0].resourcePaths.includes(
      contribution.definitionPath,
    ),
    true,
  );
}

const skillIds = new Set(
  manifest.components.skills.map((entry) => entry.skillId),
);
const workflowIds = new Set(
  manifest.components.workflows.map((entry) => entry.workflowDefinitionId),
);
const agentPresetIds = new Set(
  manifest.components.agentPresets.map((entry) => entry.agentPresetId),
);
assert.equal(skillIds.size, 8);
assert.equal(workflowIds.size, 4);
assert.deepEqual(
  [...agentPresetIds],
  ['retake.agent.story-production-director'],
);
assert.equal(
  manifest.entrypoints.some(
    (entry) => entry.entrypointId
      === 'agent:retake.agent.story-production-director',
  ),
  true,
);

for (const filePath of manifest.files) {
  await readFile(new URL(filePath, packageRoot));
}

console.log(JSON.stringify({
  agentPresets: agentPresetIds.size,
  capabilities: definitions.map((definition) => definition.capabilityId),
  packageId: manifest.packageId,
  pluginModules: manifest.components.pluginModules.length,
  skills: skillIds.size,
  version: manifest.version,
  workflows: workflowIds.size,
}));

async function readJson(filePath) {
  return JSON.parse(await readFile(new URL(filePath, packageRoot), 'utf8'));
}

function compareText(left, right) {
  return left < right ? -1 : left > right ? 1 : 0;
}
