#!/usr/bin/env node
// Cria uma história nova dentro de um épico existente, copiando o molde vivo
// em work/active/PROJ-100-exemplo-epico/PROJ-101-exemplo-historia/.
//
// Uso: node automation/new-story.js <epic-dir-name> <STORY-ID> <slug> ["Título"]
// Ex.:  node automation/new-story.js PROJ-200-checkout-v2 PROJ-201 pagamento-pix "Pagamento via Pix"

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const ACTIVE_DIR = path.join(ROOT, 'work', 'active');
const TEMPLATE_EPIC_DIR = path.join(ACTIVE_DIR, 'PROJ-100-exemplo-epico');
const TEMPLATE_STORY_DIR = path.join(TEMPLATE_EPIC_DIR, 'PROJ-101-exemplo-historia');
const TEMPLATE_EPIC_ID = 'PROJ-100';
const TEMPLATE_STORY_ID = 'PROJ-101';

function readIdField(yamlPath, field) {
  const content = fs.readFileSync(yamlPath, 'utf8');
  const match = content.match(new RegExp(`^${field}:\\s*(\\S+)`, 'm'));
  return match ? match[1] : null;
}

function main() {
  const [epicDirName, storyId, slug, title] = process.argv.slice(2);
  if (!epicDirName || !storyId || !slug) {
    console.error('Uso: node automation/new-story.js <epic-dir-name> <STORY-ID> <slug> ["Título"]');
    process.exit(1);
  }

  const epicDir = path.join(ACTIVE_DIR, epicDirName);
  const epicYaml = path.join(epicDir, 'epic.yaml');
  if (!fs.existsSync(epicYaml)) {
    console.error(`Épico não encontrado (sem epic.yaml): ${path.relative(ROOT, epicDir)}`);
    process.exit(1);
  }

  // O molde de história referencia o épico de exemplo (PROJ-100/PROJ-XX);
  // substitui pelo id real do épico de destino, não pelo do molde.
  const targetEpicId = readIdField(epicYaml, 'epic');
  if (!targetEpicId) {
    console.error(`Não foi possível ler o campo "epic:" em ${path.relative(ROOT, epicYaml)}`);
    process.exit(1);
  }

  const targetDirName = `${storyId}-${slug}`;
  const targetDir = path.join(epicDir, targetDirName);
  if (fs.existsSync(targetDir)) {
    console.error(`Já existe: ${path.relative(ROOT, targetDir)}`);
    process.exit(1);
  }

  fs.mkdirSync(targetDir, { recursive: true });

  for (const file of ['story.yaml', 'requirements.md', 'design.md', 'tasks.md', 'handoff.md']) {
    const srcFile = path.join(TEMPLATE_STORY_DIR, file);
    if (!fs.existsSync(srcFile)) continue;
    let content = fs
      .readFileSync(srcFile, 'utf8')
      .split(TEMPLATE_STORY_ID)
      .join(storyId)
      .split('PROJ-YY')
      .join(storyId)
      .split(TEMPLATE_EPIC_ID)
      .join(targetEpicId)
      .split('PROJ-XX')
      .join(targetEpicId);
    if (title) {
      content = content.split('<título da história>').join(title);
    }
    fs.writeFileSync(path.join(targetDir, file), content);
  }

  console.log(`História criada: ${path.relative(ROOT, targetDir)}`);

  try {
    execFileSync(process.execPath, [path.join(__dirname, 'sync-kiro.js')], { cwd: ROOT, stdio: 'inherit' });
  } catch {
    console.log('⚠ sync-kiro.js falhou — rode manualmente se usar o Kiro.');
  }

  console.log('Próximo passo: preencher story.yaml (applications/knowledge/playbook) e os demais arquivos.');
}

main();
