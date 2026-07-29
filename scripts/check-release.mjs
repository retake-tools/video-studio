import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const repositoryRoot = new URL('../', import.meta.url);
const packageRoot = new URL('../package/', import.meta.url);
const authoringPackage = await readJson('package.json', repositoryRoot);
const rootPackage = await readJson('retake.package.json', packageRoot);
const pluginModule = await readJson('retake.plugin.json', packageRoot);
const readme = await readFile(new URL('README.md', repositoryRoot), 'utf8');

assert.equal(authoringPackage.version, rootPackage.version);
assert.equal(pluginModule.version, rootPackage.version);
assert.equal(rootPackage.build.profile, 'retake_web_plugin_v1');
assert.equal(rootPackage.build.entrypoint, 'src/index.ts');
assert.equal(rootPackage.dependencies.length, 0);
assert.equal(rootPackage.packageId, 'design.retake.video-studio');
assert.equal(pluginModule.pluginModuleId, 'design.retake.video-studio.web');
assert.ok(
  readme.includes(
    'github:retake-tools/video-studio@main#subdirectory=package',
  ),
  'README must document the stable Git update source.',
);
assert.ok(
  readme.includes(
    `github:retake-tools/video-studio@v${authoringPackage.version}#subdirectory=package`,
  ),
  'README must document the immutable version-tag source.',
);

for (const filePath of [
  '.github/workflows/ci.yml',
  '.nvmrc',
  'AGENTS.md',
  'CONTRIBUTING.md',
  'LICENSE',
  'README.md',
  'README.zh-CN.md',
]) {
  await readFile(new URL(filePath, repositoryRoot));
}

for (const filePath of rootPackage.files.filter(
  (entry) => /\.(?:ts|tsx|js|jsx|mjs|cjs)$/.test(entry),
)) {
  const source = await readFile(new URL(filePath, packageRoot), 'utf8');
  assert.doesNotMatch(source, /@retake-tools\/whiteboard/);
  assert.doesNotMatch(source, /(?:^|["'])\/Users\//m);
  assert.doesNotMatch(source, /(?:^|["'])\/home\//m);
}

console.log(JSON.stringify({
  packageId: rootPackage.packageId,
  pluginModuleId: pluginModule.pluginModuleId,
  singlePackage: true,
  version: rootPackage.version,
}));

async function readJson(filePath, root) {
  return JSON.parse(await readFile(new URL(filePath, root), 'utf8'));
}
