#!/usr/bin/env node
// Cria um épico novo em work/active/, copiando o molde vivo em
// work/active/PROJ-100-exemplo-epico/ e substituindo o id/slug de exemplo.
//
// Uso: node automation/new-epic.js <EPIC-ID> <slug> ["Título opcional"]
// Ex.:  node automation/new-epic.js PROJ-200 checkout-v2 "Checkout v2"

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const ACTIVE_DIR = path.join(ROOT, 'work', 'active');
const TEMPLATE_DIR = path.join(ACTIVE_DIR, 'PROJ-100-exemplo-epico');
const TEMPLATE_EPIC_ID = 'PROJ-100';

function main() {
  const [epicId, slug, title] = process.argv.slice(2);
  if (!epicId || !slug) {
    console.error('Uso: node automation/new-epic.js <EPIC-ID> <slug> ["Título"]');
    process.exit(1);
  }

  const targetDirName = `${epicId}-${slug}`;
  const targetDir = path.join(ACTIVE_DIR, targetDirName);
  if (fs.existsSync(targetDir)) {
    console.error(`Já existe: ${path.relative(ROOT, targetDir)}`);
    process.exit(1);
  }

  fs.mkdirSync(targetDir, { recursive: true });

  for (const file of ['epic.yaml', 'requirements.md', 'design.md']) {
    const srcFile = path.join(TEMPLATE_DIR, file);
    if (!fs.existsSync(srcFile)) continue;
    let content = fs
      .readFileSync(srcFile, 'utf8')
      .split(TEMPLATE_EPIC_ID)
      .join(epicId)
      .split('PROJ-XX')
      .join(epicId);
    if (title) {
      content = content.split('<título do épico>').join(title);
    }
    if (file === 'requirements.md') {
      // A seção "Histórias" do molde tem um link real para a história de
      // exemplo (PROJ-101-exemplo-historia/) — válido no épico de exemplo,
      // mas um épico novo ainda não tem histórias. Trocar por um placeholder
      // sem link evita um "link quebrado" falso-positivo em validate-docs.js.
      content = content.replace(
        /- `<PROJ-101>` — `<título>` → \[`PROJ-101-exemplo-historia\/`\]\(PROJ-101-exemplo-historia\/\)/,
        '- _(nenhuma história ainda — crie uma com `automation/new-story.js`)_'
      );
    }
    fs.writeFileSync(path.join(targetDir, file), content);
  }

  console.log(`Épico criado: ${path.relative(ROOT, targetDir)}`);

  try {
    execFileSync(process.execPath, [path.join(__dirname, 'sync-kiro.js')], { cwd: ROOT, stdio: 'inherit' });
  } catch {
    console.log('⚠ sync-kiro.js falhou — rode manualmente se usar o Kiro.');
  }

  console.log('Próximo passo: preencher requirements.md/design.md/epic.yaml.');
}

main();
