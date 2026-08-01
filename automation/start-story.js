#!/usr/bin/env node
// Ponto de entrada único do dia: dado o ID de um work item (história, task,
// bug, spike...) ou de uma SUB-TASK, localiza tudo, sincroniza (workspace +
// app, se configurado), grava o contexto resolvido e imprime um briefing.
//
// O contexto resolvido vai para .context/resolved-context.yaml. Ele é um
// CACHE: sempre regerado aqui, nunca versionado. A regra para os agentes é
// "nunca leia um resolved-context que você não acabou de gerar".
//
// Uso: node automation/start-story.js <ID>
// Ex.:  node automation/start-story.js PROJ-101     (work item)
//       node automation/start-story.js PROJ-105     (sub-task dentro dele)

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const {
  ROOT,
  getScalar,
  getListItems,
  getApplicationsFromStory,
  readFileIfExists,
  findWorkItem,
  readApplication,
  daysSince,
} = require('./lib/workspace');

const STALE_DOC_DAYS = 90;

function tryPull(cwd, label) {
  try {
    execSync('git pull', { cwd, stdio: 'pipe' });
    console.log(`  ✓ ${label} atualizado`);
  } catch (err) {
    console.log(`  ⚠ não foi possível atualizar ${label} automaticamente (${err.message.split('\n')[0]})`);
  }
}

// Extrai uma seção do handoff pelo título, em qualquer nível de heading
// (## ou ###) — o molde agrupa por aplicação, então o nível varia.
function extractSection(content, title) {
  if (!content) return null;
  const lines = content.split('\n');
  const heading = new RegExp(`^#{2,4}\\s*${title}\\s*$`);
  const start = lines.findIndex((l) => heading.test(l.trim()));
  if (start === -1) return null;
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((l) => l.trim().startsWith('#'));
  const section = (end === -1 ? rest : rest.slice(0, end)).join('\n').trim();
  return section || null;
}

const rel = (p) => path.relative(ROOT, p).replace(/\\/g, '/');

// Serializador YAML mínimo: escalares, listas e mapas aninhados. Suficiente
// para o resolved-context, que só tem dados simples.
function toYaml(value, indent = 0) {
  const pad = ' '.repeat(indent);
  if (value === null || value === undefined || value === '') return '';

  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (item && typeof item === 'object') {
          const body = toYaml(item, indent + 2);
          return `${pad}-${body.slice(indent + 1)}`;
        }
        return `${pad}- ${item}`;
      })
      .join('\n');
  }

  if (typeof value === 'object') {
    return Object.entries(value)
      .filter(([, v]) => v !== null && v !== undefined && v !== '' && !(Array.isArray(v) && v.length === 0))
      .map(([key, v]) => {
        if (v && typeof v === 'object') {
          return `${pad}${key}:\n${toYaml(v, indent + 2)}`;
        }
        const str = String(v);
        const needsQuote = /[:#]/.test(str) || str !== str.trim();
        return `${pad}${key}: ${needsQuote ? JSON.stringify(str) : str}`;
      })
      .join('\n');
  }

  return `${pad}${value}`;
}

function main() {
  const [itemId] = process.argv.slice(2);
  if (!itemId) {
    console.error('Uso: node automation/start-story.js <ID>');
    process.exit(1);
  }

  console.log(`Localizando ${itemId}...`);
  const found = findWorkItem(itemId);
  if (!found) {
    console.error(`Não encontrei nenhum work item nem sub-task com o ID "${itemId}" em work/active/.`);
    console.error('Verifique o ID, ou crie o item com automation/new-story.js.');
    process.exit(1);
  }
  const { itemDir, epicDir, subtask } = found;

  console.log('Atualizando o workspace...');
  tryPull(ROOT, 'workspace (este repo)');

  const itemYaml = fs.readFileSync(path.join(itemDir, 'story.yaml'), 'utf8');
  const epicYaml = epicDir ? fs.readFileSync(path.join(epicDir, 'epic.yaml'), 'utf8') : null;

  const itemTitle = getScalar(itemYaml, 'title');
  const itemType = getScalar(itemYaml, 'type') || 'story';
  const itemJiraId = getScalar(itemYaml, 'story') || path.basename(itemDir).split('-').slice(0, 2).join('-');
  const epicId = epicYaml ? getScalar(epicYaml, 'epic') : null;
  const epicTitle = epicYaml ? getScalar(epicYaml, 'title') : null;
  const playbook = getScalar(itemYaml, 'playbook');
  const knowledgeTopics = [
    ...new Set([...getListItems(itemYaml, 'knowledge'), ...(epicYaml ? getListItems(epicYaml, 'knowledge') : [])]),
  ];
  const applications = getApplicationsFromStory(itemYaml);

  console.log('');
  console.log(`=== ${itemJiraId} · ${itemTitle} ===`);
  console.log(`Tipo: ${itemType}`);
  if (epicId) console.log(`Épico: ${epicId} · ${epicTitle}`);
  else console.log('Épico: — (item avulso)');
  if (subtask) {
    console.log('');
    console.log(`>>> Sub-task pedida: ${subtask.id} — ${subtask.text}`);
    console.log('>>> Atue SÓ nesta sub-task.');
  }
  if (playbook) {
    console.log(`Playbook: playbooks/${playbook}/PLAYBOOK.md`);
  }

  // Se o ID pedido era de uma sub-task, só interessa a app dela.
  const relevantApps = subtask && subtask.app ? applications.filter((a) => a.id === subtask.app) : applications;

  const resolvedApps = [];
  if (relevantApps.length > 0) {
    console.log('');
    console.log('Aplicações:');
    for (const app of relevantApps) {
      const meta = readApplication(app.id);
      console.log(`  - ${app.id}${app.layer ? ` (${app.layer})` : ''}`);
      if (!meta) {
        console.log(`      ⚠ applications/${app.id}/application.yaml não encontrado`);
        continue;
      }

      if (meta.language || meta.framework) {
        console.log(`      stack: ${[meta.language, meta.framework].filter(Boolean).join(' / ')}`);
      }

      const hasLocalPath = meta.localPath && !meta.localPath.startsWith('<');
      if (hasLocalPath && fs.existsSync(meta.localPath)) {
        console.log(`      código: ${meta.localPath}`);
        tryPull(meta.localPath, app.id);
      } else if (hasLocalPath) {
        console.log(`      ⚠ local_path configurado mas não encontrado em disco: ${meta.localPath}`);
      } else {
        console.log('      ⚠ sem local_path — a IA não tem como acessar o código deste app.');
      }

      if (meta.codeMap) {
        console.log('      mapa do código:');
        for (const [key, value] of Object.entries(meta.codeMap)) {
          if (value && typeof value === 'object') {
            for (const [sub, subValue] of Object.entries(value)) {
              console.log(`        ${key}.${sub}: ${subValue}`);
            }
          } else {
            console.log(`        ${key}: ${value}`);
          }
        }
      } else {
        console.log('      ⚠ sem code_map — a IA vai gastar contexto redescobrindo a estrutura do repo.');
      }

      if (meta.commands) {
        for (const [name, cmd] of Object.entries(meta.commands)) {
          console.log(`      ${name}: ${cmd}`);
        }
      }

      const age = daysSince(meta.lastVerified);
      if (age !== null && age > STALE_DOC_DAYS) {
        console.log(`      ⚠ doc verificada pela última vez há ${age} dias — confirme se continua verdadeira.`);
      }

      resolvedApps.push({
        id: app.id,
        layer: app.layer,
        local_path: hasLocalPath ? meta.localPath : null,
        stack: [meta.language, meta.framework].filter(Boolean).join(' / ') || null,
        code_map: meta.codeMap,
        commands: meta.commands,
        docs: ['conventions.md', 'architecture.md', 'integrations.md']
          .filter((f) => fs.existsSync(path.join(ROOT, 'applications', app.id, f)))
          .map((f) => `applications/${app.id}/${f}`),
        doc_last_verified: meta.lastVerified,
      });
    }
  }

  if (knowledgeTopics.length > 0) {
    console.log('');
    console.log('Conhecimento a consultar:');
    for (const topic of knowledgeTopics) console.log(`  - knowledge/${topic}`);
  }

  const readFirst = [];
  if (epicDir && fs.existsSync(path.join(epicDir, 'design.md'))) {
    readFirst.push(`${rel(epicDir)}/design.md`);
  }
  for (const file of ['requirements.md', 'design.md', 'tasks.md', 'handoff.md']) {
    if (fs.existsSync(path.join(itemDir, file))) readFirst.push(`${rel(itemDir)}/${file}`);
  }

  console.log('');
  console.log('Leia primeiro:');
  for (const file of readFirst) console.log(`  - ${file}`);

  const handoff = readFileIfExists(path.join(itemDir, 'handoff.md'));
  const nextSteps = extractSection(handoff, 'Próximos passos');
  const hasNextSteps = nextSteps && !nextSteps.includes('<próxima ação');
  if (hasNextSteps) {
    console.log('');
    console.log('Retomando sessão anterior — Próximos passos do handoff.md:');
    console.log(nextSteps);
  }

  const resolved = {
    generated_at: new Date().toISOString(),
    generated_by: 'automation/start-story.js',
    warning: 'CACHE descartável. Nunca leia um resolved-context que você não acabou de gerar.',
    item: {
      id: itemJiraId,
      type: itemType,
      title: itemTitle,
      dir: rel(itemDir),
      epic: epicId,
      epic_title: epicTitle,
      epic_dir: epicDir ? rel(epicDir) : null,
    },
    focus_subtask: subtask ? { id: subtask.id, text: subtask.text, app: subtask.app, layer: subtask.layer } : null,
    playbook: playbook ? `playbooks/${playbook}/PLAYBOOK.md` : null,
    read_first: readFirst,
    applications: resolvedApps,
    knowledge: knowledgeTopics.map((t) => `knowledge/${t}`),
    next_steps: hasNextSteps ? nextSteps.replace(/\s+/g, ' ').trim() : null,
  };

  const contextDir = path.join(ROOT, '.context');
  fs.mkdirSync(contextDir, { recursive: true });
  const outFile = path.join(contextDir, 'resolved-context.yaml');
  fs.writeFileSync(outFile, `${toYaml(resolved)}\n`);

  console.log('');
  console.log(`Contexto resolvido gravado em ${rel(outFile)} — a IA pode ler só esse arquivo.`);
  console.log(`Pronto. Bom trabalho, ${subtask ? subtask.id : itemJiraId}.`);
}

main();
