// Helpers compartilhados por start-story.js e finish-story.js.
// Não é um script executável — é importado pelos outros.

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const ACTIVE_DIR = path.join(ROOT, 'work', 'active');
const APPLICATIONS_DIR = path.join(ROOT, 'applications');

function isDirectory(p) {
  return fs.existsSync(p) && fs.statSync(p).isDirectory();
}

function listDirs(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name);
}

// Extrai um escalar de nível de campo de um YAML simples (sem listas/aninhamento
// complexo). Suficiente para os moldes deste workspace — não é um parser YAML.
function getScalar(content, field) {
  const match = content.match(new RegExp(`^\\s*${field}:\\s*(.+)$`, 'm'));
  if (!match) return null;
  return match[1].split(/\s+#/)[0].trim().replace(/^["']|["']$/g, '');
}

function readFileIfExists(filePath) {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8') : null;
}

// Remove comentário de fim de linha (inclusive quando o valor É só um
// comentário, caso de `modules:   # explicação` — que deve contar como vazio,
// para o bloco continuar sendo lido como mapa aninhado) e aspas envolventes.
const cleanValue = (s) =>
  s
    .replace(/(^|\s)#.*$/, '$1')
    .trim()
    .replace(/^["']|["']$/g, '');

// Lê um bloco de mapa aninhado (ex.: code_map:, commands:) e devolve um objeto.
// Suporta um nível de aninhamento interno (ex.: code_map.modules.api), que é o
// suficiente para os moldes daqui. Devolve null se o campo não existir.
function getMap(content, field) {
  const lines = content.split('\n');
  const startIdx = lines.findIndex((l) => new RegExp(`^(\\s*)${field}:\\s*(#.*)?$`).test(l));
  if (startIdx === -1) return null;

  const indentOf = (l) => l.match(/^\s*/)[0].length;
  const baseIndent = indentOf(lines[startIdx]);
  const result = {};
  let currentNested = null;
  let nestedIndent = null;

  for (let i = startIdx + 1; i < lines.length; i++) {
    const line = lines[i];
    if (line.trim() === '' || line.trim().startsWith('#')) continue;
    const indent = indentOf(line);
    if (indent <= baseIndent) break;

    const kv = line.match(/^\s*([\w.-]+):\s*(.*)$/);
    if (!kv) continue;
    const [, key, rawValue] = kv;
    const value = cleanValue(rawValue);

    if (currentNested && nestedIndent !== null && indent > nestedIndent) {
      currentNested[key] = value;
      continue;
    }

    if (value === '') {
      currentNested = {};
      nestedIndent = indent;
      result[key] = currentNested;
    } else {
      currentNested = null;
      nestedIndent = null;
      result[key] = value;
    }
  }

  // Descarta mapas aninhados vazios (ex.: `modules:` sem itens preenchidos),
  // que só poluiriam o briefing e o resolved-context.
  for (const [key, value] of Object.entries(result)) {
    if (value && typeof value === 'object' && Object.keys(value).length === 0) {
      delete result[key];
    }
  }

  return Object.keys(result).length > 0 ? result : null;
}

// Extrai os itens de uma lista YAML simples de uma linha (ex.: "knowledge:")
// até a próxima linha que não é item de lista.
function getListItems(content, field) {
  const lines = content.split('\n');
  const startIndex = lines.findIndex((l) => l.trim() === `${field}:`);
  if (startIndex === -1) return [];
  const items = [];
  for (let i = startIndex + 1; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*-\s+/.test(line)) {
      items.push(cleanValue(line.replace(/^\s*-\s+/, '')));
    } else if (line.trim() === '' || /^\s+/.test(line)) {
      continue; // linha em branco ou continuação indentada (ex.: "id:" dentro do item)
    } else {
      break;
    }
  }
  return items;
}

// Extrai a lista "applications:" de um story.yaml, onde cada item é um
// objeto (id + layer), não um escalar simples — por isso getListItems não serve.
function getApplicationsFromStory(content) {
  const lines = content.split('\n');
  const startIdx = lines.findIndex((l) => l.trim() === 'applications:');
  if (startIdx === -1) return [];

  const apps = [];
  let current = null;

  for (let i = startIdx + 1; i < lines.length; i++) {
    const line = lines[i];
    const idLine = line.match(/^\s*-\s+id:\s*(.+)$/);
    const kvLine = line.match(/^\s+(\w+):\s*(.+)$/);

    if (idLine) {
      if (current) apps.push(current);
      current = { id: cleanValue(idLine[1]) };
    } else if (current && kvLine) {
      current[kvLine[1]] = cleanValue(kvLine[2]);
    } else if (line.trim() === '') {
      continue;
    } else if (!/^\s/.test(line)) {
      break; // saiu da lista (linha não indentada)
    }
  }
  if (current) apps.push(current);
  return apps;
}

// --- Sub-tasks -------------------------------------------------------------

// Interpreta uma linha de checklist do tasks.md, no formato:
//   - [ ] `PROJ-105` descrição · app: `payments-api` · camada: back
// Os crases e os <> dos moldes são tolerados.
function parseTaskLine(line) {
  const match = line.match(/^- \[( |x)\]\s+(.+)$/);
  if (!match) return null;
  const text = match[2].trim();
  const id = (text.match(/([A-Z][A-Z0-9_]*-\d+)/) || [])[1] || null;
  const app = (text.match(/app:\s*`?<?([\w.-]+)>?`?/) || [])[1] || null;
  const layer = (text.match(/camada:\s*`?<?(\w+)>?`?/) || [])[1] || null;
  return { done: match[1] === 'x', text, id, app, layer };
}

function parseChecklist(tasksContent) {
  return (tasksContent || '')
    .split('\n')
    .map(parseTaskLine)
    .filter(Boolean);
}

// --- Localização de work items --------------------------------------------

// Um work item é uma pasta com story.yaml. Ele pode ser filho de um épico
// (pasta com epic.yaml) ou avulso, direto em work/active/ — o caso de bugs,
// spikes e dívida técnica que não pertencem a épico nenhum.
function readItemDir(itemDir, epicDir) {
  return {
    kind: 'item',
    itemDir,
    itemDirName: path.basename(itemDir),
    epicDir: epicDir || null,
    epicDirName: epicDir ? path.basename(epicDir) : null,
    // Aliases retrocompatíveis com o vocabulário anterior (história).
    storyDir: itemDir,
    storyDirName: path.basename(itemDir),
  };
}

function matchesId(dirName, id) {
  return dirName === id || dirName.startsWith(`${id}-`);
}

// Devolve todos os work items de work/active/, com o épico pai quando houver.
function listWorkItems() {
  const items = [];
  for (const dirName of listDirs(ACTIVE_DIR)) {
    const dir = path.join(ACTIVE_DIR, dirName);

    if (fs.existsSync(path.join(dir, 'story.yaml'))) {
      items.push(readItemDir(dir, null)); // item avulso, sem épico
      continue;
    }
    if (!fs.existsSync(path.join(dir, 'epic.yaml'))) continue;

    for (const childName of listDirs(dir)) {
      const childDir = path.join(dir, childName);
      if (!fs.existsSync(path.join(childDir, 'story.yaml'))) continue;
      items.push(readItemDir(childDir, dir));
    }
  }
  return items;
}

// Localiza o trabalho referente a um ID do Jira. Resolve, nesta ordem:
//   1. a pasta de um work item (história, task, bug, spike... com ou sem épico);
//   2. uma SUB-TASK, procurando o ID dentro dos tasks.md — assim
//      "start-story.js ABC-999" funciona mesmo a sub-task sendo uma linha.
// Devolve null se não encontrar.
function findWorkItem(id) {
  const items = listWorkItems();

  const byFolder = items.find((it) => matchesId(it.itemDirName, id));
  if (byFolder) return byFolder;

  for (const item of items) {
    const tasks = readFileIfExists(path.join(item.itemDir, 'tasks.md'));
    if (!tasks) continue;
    const subtask = parseChecklist(tasks).find((t) => t.id === id);
    if (subtask) return { ...item, subtask };
  }

  return null;
}

// Nome anterior, mantido para não quebrar chamadas existentes.
const findStoryDir = findWorkItem;

// --- Aplicações ------------------------------------------------------------

function readApplication(appId) {
  const yamlPath = path.join(APPLICATIONS_DIR, appId, 'application.yaml');
  const content = readFileIfExists(yamlPath);
  if (!content) return null;
  const codeMap = getMap(content, 'code_map');
  return {
    id: appId,
    layer: getScalar(content, 'layer'),
    repoUrl: getScalar(content, 'url'),
    defaultBranch: getScalar(content, 'default_branch'),
    localPath: getScalar(content, 'local_path'),
    language: getScalar(content, 'language'),
    framework: getScalar(content, 'framework'),
    lastVerified: getScalar(content, 'last_verified'),
    codeMap,
    commands: getMap(content, 'commands'),
  };
}

// Dias desde uma data ISO (YYYY-MM-DD). Null se a data for inválida/ausente.
function daysSince(isoDate) {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return null;
  const then = new Date(`${isoDate}T00:00:00Z`).getTime();
  if (Number.isNaN(then)) return null;
  return Math.floor((Date.now() - then) / 86400000);
}

module.exports = {
  ROOT,
  ACTIVE_DIR,
  APPLICATIONS_DIR,
  isDirectory,
  listDirs,
  getScalar,
  getMap,
  getListItems,
  getApplicationsFromStory,
  readFileIfExists,
  parseTaskLine,
  parseChecklist,
  listWorkItems,
  findWorkItem,
  findStoryDir,
  readApplication,
  daysSince,
};
