#!/usr/bin/env node
// Move um épico de work/active/ para work/archive/. Não verifica o status no
// Jira automaticamente — confirme manualmente que todas as histórias estão
// concluídas antes de rodar isto (ver work/README.md).
//
// Uso: node automation/archive-epic.js <epic-dir-name>
// Ex.:  node automation/archive-epic.js PROJ-100-exemplo-epico

const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const ACTIVE_DIR = path.join(ROOT, 'work', 'active');
const ARCHIVE_DIR = path.join(ROOT, 'work', 'archive');

function confirm(question) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(/^s(im)?$/i.test(answer.trim()));
    });
  });
}

async function main() {
  const [epicDirName] = process.argv.slice(2);
  if (!epicDirName) {
    console.error('Uso: node automation/archive-epic.js <epic-dir-name>');
    process.exit(1);
  }

  const srcDir = path.join(ACTIVE_DIR, epicDirName);
  if (!fs.existsSync(path.join(srcDir, 'epic.yaml'))) {
    console.error(`Épico não encontrado (sem epic.yaml): ${path.relative(ROOT, srcDir)}`);
    process.exit(1);
  }

  const destDir = path.join(ARCHIVE_DIR, epicDirName);
  if (fs.existsSync(destDir)) {
    console.error(`Já existe em archive/: ${path.relative(ROOT, destDir)}`);
    process.exit(1);
  }

  const confirmed = await confirm(
    `Confirma que TODAS as histórias de ${epicDirName} estão concluídas no Jira? (s/N) `
  );
  if (!confirmed) {
    console.log('Cancelado.');
    return;
  }

  const promote = await confirm(
    'Antes de arquivar: alguma decisão daqui deveria virar conhecimento permanente\n' +
      '(knowledge/) ou um registro de decisão (governance/decisions/)? (s/N) '
  );
  if (promote) {
    console.log('Pare aqui e promova o que for reutilizável antes de continuar — depois rode o comando de novo.');
    return;
  }

  fs.mkdirSync(ARCHIVE_DIR, { recursive: true });
  fs.renameSync(srcDir, destDir);
  console.log(`Movido: work/active/${epicDirName} -> work/archive/${epicDirName}`);

  try {
    execFileSync(process.execPath, [path.join(__dirname, 'sync-kiro.js')], { cwd: ROOT, stdio: 'inherit' });
  } catch {
    console.log('⚠ sync-kiro.js falhou — rode manualmente se usar o Kiro.');
  }
}

main();
