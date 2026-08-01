#!/usr/bin/env node
// Fecha uma SESSÃO de trabalho num work item: confere as sub-tasks sob sua
// responsabilidade e o handoff, valida os docs, gera um rascunho de descrição
// de PR e — com confirmação — commita/pusha as mudanças no workspace.
//
// Fechar a sessão != concluir o item. Sub-tasks de OUTRAS aplicações (o dev de
// front, por exemplo) são listadas mas não bloqueiam — ver o critério de
// conclusão em governance/standards/modelo-operacional.md.
//
// Uso: node automation/finish-story.js <ID> [--app <app-id>] [--force]
//   <ID>          work item ou sub-task (o app é inferido da sub-task)
//   --app <id>    valida só as sub-tasks desta aplicação
//   --force       ignora pendências (não recomendado)

const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { execFileSync } = require('child_process');
const { ROOT, getScalar, readFileIfExists, findWorkItem, parseChecklist } = require('./lib/workspace');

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
  const appFlagIndex = args.indexOf('--app');
  const appFromFlag = appFlagIndex !== -1 ? args[appFlagIndex + 1] : null;
  // Índice do valor de --app, para não confundi-lo com o ID. -1 quando a flag
  // não foi passada (sem isto, o próprio ID na posição 0 seria descartado).
  const appValueIndex = appFlagIndex === -1 ? -1 : appFlagIndex + 1;
  const itemId = args.find((a, i) => !a.startsWith('--') && i !== appValueIndex);

  if (!itemId) {
    console.error('Uso: node automation/finish-story.js <ID> [--app <app-id>] [--force]');
    process.exit(1);
  }

  const found = findWorkItem(itemId);
  if (!found) {
    console.error(`Não encontrei nenhum work item nem sub-task com o ID "${itemId}" em work/active/.`);
    process.exit(1);
  }
  const { itemDir, epicDir, subtask } = found;

  // Escopo da sessão: o --app explícito vence; senão, a app da sub-task pedida.
  const scopeApp = appFromFlag || (subtask ? subtask.app : null);

  const itemYaml = fs.readFileSync(path.join(itemDir, 'story.yaml'), 'utf8');
  const itemTitle = getScalar(itemYaml, 'title');
  const itemJiraId = getScalar(itemYaml, 'story') || path.basename(itemDir).split('-').slice(0, 2).join('-');
  const epicId = epicDir ? getScalar(fs.readFileSync(path.join(epicDir, 'epic.yaml'), 'utf8'), 'epic') : null;

  const tasksContent = readFileIfExists(path.join(itemDir, 'tasks.md')) || '';
  const checklist = parseChecklist(tasksContent);
  const pending = checklist.filter((i) => !i.done);
  // Só bloqueiam as sub-tasks do escopo desta sessão. Sem escopo, todas contam.
  const mine = scopeApp ? pending.filter((i) => i.app === scopeApp) : pending;
  const others = pending.filter((i) => !mine.includes(i));

  const handoffContent = readFileIfExists(path.join(itemDir, 'handoff.md')) || '';
  const handoffFilled = !handoffContent.includes('<data — sessão / ferramenta>');

  console.log(`=== Fechando a sessão em ${itemJiraId} · ${itemTitle} ===`);
  if (scopeApp) console.log(`Escopo desta sessão: app "${scopeApp}"`);
  console.log(`Sub-tasks: ${checklist.length - pending.length}/${checklist.length} concluídas`);

  if (mine.length > 0) {
    console.log(scopeApp ? `Pendentes em "${scopeApp}" (bloqueiam):` : 'Pendentes (bloqueiam):');
    for (const item of mine) console.log(`  [ ] ${item.text}`);
  }
  if (others.length > 0) {
    console.log('Pendentes em outras aplicações (não bloqueiam esta sessão):');
    for (const item of others) console.log(`  [ ] ${item.text}`);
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

  const blocking = mine.length > 0 || !handoffFilled || !docsOk;
  if (blocking && !force) {
    console.log('');
    console.log('❌ Pendências encontradas — não vou commitar. Resolva acima ou rode de novo com --force.');
    process.exit(1);
  }
  if (blocking && force) {
    console.log('');
    console.log('⚠ Pendências ignoradas por --force.');
  }

  const itemDone = pending.length === 0;
  const requirementsContent = readFileIfExists(path.join(itemDir, 'requirements.md')) || '';
  const criteria = extractAcceptanceCriteria(requirementsContent);

  const prDraft = [
    `## ${itemJiraId} — ${itemTitle}`,
    '',
    ...(epicId ? [`Épico: ${epicId}`, ''] : []),
    '### Critérios de aceite',
    ...(criteria.length > 0 ? criteria.map((c) => `- [ ] ${c}`) : ['_(nenhum critério encontrado em requirements.md)_']),
  ].join('\n');

  const contextDir = path.join(ROOT, '.context');
  fs.mkdirSync(contextDir, { recursive: true });
  const draftPath = path.join(contextDir, `pr-draft-${itemJiraId}.md`);
  fs.writeFileSync(draftPath, prDraft);

  console.log('');
  console.log('--- Rascunho de descrição de PR (copie para o repositório do app) ---');
  console.log(prDraft);
  console.log('---');
  console.log(`Também salvo em ${path.relative(ROOT, draftPath)}`);

  console.log('');
  const relItemDir = path.relative(ROOT, itemDir);
  const status = execFileSync('git', ['status', '--porcelain', '--', relItemDir], { cwd: ROOT }).toString().trim();
  if (!status) {
    console.log('Nada para commitar neste item (working tree já limpo).');
  } else {
    const proceed = await confirm(`Commitar e enviar as mudanças de ${relItemDir}? (s/N) `);
    if (!proceed) {
      console.log('Cancelado — as mudanças continuam no working tree.');
      return;
    }

    const prefix = epicId ? `${epicId}.${itemJiraId}` : itemJiraId;
    const verb = itemDone ? 'conclui' : 'avança';
    execFileSync('git', ['add', relItemDir], { cwd: ROOT, stdio: 'inherit' });
    execFileSync('git', ['commit', '-m', `chore(work): ${verb} ${prefix} - ${itemTitle}`], { cwd: ROOT, stdio: 'inherit' });
    try {
      execFileSync('git', ['push'], { cwd: ROOT, stdio: 'inherit' });
    } catch (err) {
      console.error(`⚠ commit feito, mas o push falhou: ${err.message.split('\n')[0]}`);
      console.error('Rode "git push" manualmente quando resolver.');
      process.exit(1);
    }
  }

  console.log('');
  console.log(`✓ Sessão encerrada em ${itemJiraId}.`);
  if (itemDone) {
    console.log('Todas as sub-tasks estão marcadas. Para CONCLUIR o item, falta o que é seu (humano):');
    console.log('  1. suíte de testes passando no repo do app');
    console.log('  2. doc do app atualizada, se a arquitetura mudou');
    console.log('  3. PR aberto com os critérios de aceite acima');
    console.log('  4. ticket movido no Jira');
  } else {
    console.log(`Ainda restam ${pending.length} sub-task(s) no item — o trabalho continua.`);
  }
}

main();
