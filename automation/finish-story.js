#!/usr/bin/env node
// Fecha uma história: confere sub-tasks e handoff, valida os docs, gera um
// rascunho de descrição de PR a partir dos critérios de aceite, e — com
// confirmação — commita/pusha as mudanças desta história no workspace.
//
// Uso: node automation/finish-story.js <STORY-ID> [--force]
// --force ignora sub-tasks pendentes/handoff não preenchido (não recomendado).

const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { execFileSync } = require('child_process');
const { ROOT, getScalar, readFileIfExists, findStoryDir } = require('./lib/workspace');

function parseChecklist(tasksContent) {
  const items = [];
  const regex = /^- \[( |x)\]\s+(.+)$/gm;
  let match;
  while ((match = regex.exec(tasksContent)) !== null) {
    items.push({ done: match[1] === 'x', text: match[2].trim() });
  }
  return items;
}

function extractAcceptanceCriteria(requirementsContent) {
  const lines = requirementsContent.split('\n');
  const start = lines.findIndex((l) => l.trim().startsWith('## Critérios de aceite'));
  if (start === -1) return [];
  const criteria = [];
  for (let i = start + 1; i < lines.length; i++) {
    const line = lines[i];
    if (line.trim().startsWith('##')) break;
    const match = line.match(/^\d+\.\s+(.+)$/);
    if (match) criteria.push(match[1].trim());
  }
  return criteria;
}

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
  const args = process.argv.slice(2);
  const force = args.includes('--force');
  const storyId = args.find((a) => !a.startsWith('--'));

  if (!storyId) {
    console.error('Uso: node automation/finish-story.js <STORY-ID> [--force]');
    process.exit(1);
  }

  const found = findStoryDir(storyId);
  if (!found) {
    console.error(`Não encontrei nenhuma história começando com "${storyId}" em work/active/.`);
    process.exit(1);
  }
  const { epicDir, storyDir } = found;

  const storyYaml = fs.readFileSync(path.join(storyDir, 'story.yaml'), 'utf8');
  const epicYaml = fs.readFileSync(path.join(epicDir, 'epic.yaml'), 'utf8');
  const storyTitle = getScalar(storyYaml, 'title');
  const epicId = getScalar(storyYaml, 'epic');

  const tasksContent = readFileIfExists(path.join(storyDir, 'tasks.md')) || '';
  const checklist = parseChecklist(tasksContent);
  const pending = checklist.filter((i) => !i.done);

  const handoffContent = readFileIfExists(path.join(storyDir, 'handoff.md')) || '';
  const handoffFilled = !handoffContent.includes('<data — sessão / ferramenta>');

  console.log(`=== Fechando ${storyId} · ${storyTitle} ===`);
  console.log(`Sub-tasks: ${checklist.length - pending.length}/${checklist.length} concluídas`);
  if (pending.length > 0) {
    console.log('Pendentes:');
    for (const item of pending) console.log(`  [ ] ${item.text}`);
  }
  console.log(`handoff.md preenchido: ${handoffFilled ? 'sim' : 'NÃO'}`);

  console.log('');
  console.log('Validando links da documentação...');
  let docsOk = true;
  try {
    execFileSync(process.execPath, [path.join(__dirname, 'validate-docs.js')], { cwd: ROOT, stdio: 'inherit' });
  } catch {
    docsOk = false;
  }

  const blocking = pending.length > 0 || !handoffFilled || !docsOk;
  if (blocking && !force) {
    console.log('');
    console.log('❌ Pendências encontradas — não vou commitar. Resolva acima ou rode de novo com --force.');
    process.exit(1);
  }
  if (blocking && force) {
    console.log('');
    console.log('⚠ Pendências ignoradas por --force.');
  }

  const requirementsContent = readFileIfExists(path.join(storyDir, 'requirements.md')) || '';
  const criteria = extractAcceptanceCriteria(requirementsContent);

  const prDraftLines = [
    `## ${storyId} — ${storyTitle}`,
    '',
    `Épico: ${epicId}`,
    '',
    '### Critérios de aceite',
    ...(criteria.length > 0 ? criteria.map((c) => `- [ ] ${c}`) : ['_(nenhum critério encontrado em requirements.md)_']),
  ];
  const prDraft = prDraftLines.join('\n');

  const contextDir = path.join(ROOT, '.context');
  fs.mkdirSync(contextDir, { recursive: true });
  const draftPath = path.join(contextDir, `pr-draft-${storyId}.md`);
  fs.writeFileSync(draftPath, prDraft);

  console.log('');
  console.log('--- Rascunho de descrição de PR (copie para o repositório do app) ---');
  console.log(prDraft);
  console.log('---');
  console.log(`Também salvo em ${path.relative(ROOT, draftPath)}`);

  console.log('');
  const relStoryDir = path.relative(ROOT, storyDir);
  const status = execFileSync('git', ['status', '--porcelain', '--', relStoryDir], { cwd: ROOT })
    .toString()
    .trim();
  if (!status) {
    console.log('Nada para commitar nesta história (working tree já limpo).');
    return;
  }

  const proceed = await confirm(`Commitar e enviar as mudanças de ${relStoryDir}? (s/N) `);
  if (!proceed) {
    console.log('Cancelado — as mudanças continuam no working tree.');
    return;
  }

  const commitMessage = `chore(work): conclui ${epicId}.${storyId} - ${storyTitle}`;
  execFileSync('git', ['add', relStoryDir], { cwd: ROOT, stdio: 'inherit' });
  execFileSync('git', ['commit', '-m', commitMessage], { cwd: ROOT, stdio: 'inherit' });
  try {
    execFileSync('git', ['push'], { cwd: ROOT, stdio: 'inherit' });
  } catch (err) {
    console.error(`⚠ commit feito, mas o push falhou: ${err.message.split('\n')[0]}`);
    console.error('Rode "git push" manualmente quando resolver.');
    process.exit(1);
  }

  console.log('');
  console.log(`✓ ${storyId} concluída e enviada.`);
}

main();
