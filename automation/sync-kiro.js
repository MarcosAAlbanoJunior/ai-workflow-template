#!/usr/bin/env node
// Gera a view flat em .kiro/specs/ a partir do canônico em work/active/.
// Ver governance/decisions/ADR-0001-arquitetura-do-workspace.md para o porquê.
// .kiro/specs/ é inteiramente descartável: este script sempre a recria do zero.

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const ACTIVE_DIR = path.join(ROOT, 'work', 'active');
const KIRO_SPECS_DIR = path.join(ROOT, '.kiro', 'specs');

function readIdField(yamlPath, field) {
  const content = fs.readFileSync(yamlPath, 'utf8');
  const match = content.match(new RegExp(`^${field}:\\s*(\\S+)`, 'm'));
  if (!match) {
    throw new Error(`Campo "${field}" não encontrado em ${yamlPath}`);
  }
  return match[1];
}

function withGeneratedBanner(content, sourceRelPath) {
  const bannerLines = [
    '> ⚠️ **Arquivo gerado — não edite aqui.**',
    `> Fonte: \`${sourceRelPath.replace(/\\/g, '/')}\`.`,
    '> Gerado por `automation/sync-kiro.js` — rode-o de novo após editar a fonte.',
  ];
  const lines = content.split('\n');
  if (lines[0] && lines[0].startsWith('#')) {
    return [lines[0], '', ...bannerLines, ...lines.slice(1)].join('\n');
  }
  return [...bannerLines, '', ...lines].join('\n');
}

function copyWithBanner(srcFile, destFile) {
  if (!fs.existsSync(srcFile)) return false;
  const content = fs.readFileSync(srcFile, 'utf8');
  const sourceRelPath = path.relative(ROOT, srcFile);
  fs.mkdirSync(path.dirname(destFile), { recursive: true });
  fs.writeFileSync(destFile, withGeneratedBanner(content, sourceRelPath));
  return true;
}

function isDirectory(p) {
  return fs.existsSync(p) && fs.statSync(p).isDirectory();
}

function main() {
  if (!fs.existsSync(ACTIVE_DIR)) {
    console.error(`work/active/ não encontrado em ${ACTIVE_DIR}`);
    process.exit(1);
  }

  // .kiro/specs/ é inteiramente gerado: recria do zero para não deixar
  // resíduo de épicos/histórias renomeados ou removidos.
  fs.rmSync(KIRO_SPECS_DIR, { recursive: true, force: true });
  fs.mkdirSync(KIRO_SPECS_DIR, { recursive: true });

  let epicCount = 0;
  let storyCount = 0;

  const epicDirNames = fs
    .readdirSync(ACTIVE_DIR)
    .filter((name) => isDirectory(path.join(ACTIVE_DIR, name)));

  for (const epicDirName of epicDirNames) {
    const epicDir = path.join(ACTIVE_DIR, epicDirName);
    const epicYaml = path.join(epicDir, 'epic.yaml');
    if (!fs.existsSync(epicYaml)) continue; // não é um épico (ex.: pasta solta)

    const epicId = readIdField(epicYaml, 'epic');
    const epicTarget = path.join(KIRO_SPECS_DIR, epicDirName);
    copyWithBanner(path.join(epicDir, 'requirements.md'), path.join(epicTarget, 'requirements.md'));
    copyWithBanner(path.join(epicDir, 'design.md'), path.join(epicTarget, 'design.md'));
    epicCount++;

    const storyDirNames = fs
      .readdirSync(epicDir)
      .filter((name) => isDirectory(path.join(epicDir, name)));

    for (const storyDirName of storyDirNames) {
      const storyDir = path.join(epicDir, storyDirName);
      const storyYaml = path.join(storyDir, 'story.yaml');
      if (!fs.existsSync(storyYaml)) continue; // não é uma história

      const flatName = `${epicId}.${storyDirName}`;
      const storyTarget = path.join(KIRO_SPECS_DIR, flatName);

      copyWithBanner(path.join(storyDir, 'requirements.md'), path.join(storyTarget, 'requirements.md'));
      copyWithBanner(path.join(storyDir, 'design.md'), path.join(storyTarget, 'design.md'));
      copyWithBanner(path.join(storyDir, 'tasks.md'), path.join(storyTarget, 'tasks.md'));
      copyWithBanner(path.join(storyDir, 'handoff.md'), path.join(storyTarget, 'handoff.md'));
      storyCount++;
    }
  }

  console.log(`sync-kiro: ${epicCount} épico(s), ${storyCount} história(s) -> ${path.relative(ROOT, KIRO_SPECS_DIR)}`);
}

main();
