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

// Localiza a pasta de uma história pelo ID (ex.: "PROJ-101"), buscando em
// todos os épicos de work/active/. Retorna null se não encontrar.
function findStoryDir(storyId) {
  for (const epicDirName of listDirs(ACTIVE_DIR)) {
    const epicDir = path.join(ACTIVE_DIR, epicDirName);
    if (!fs.existsSync(path.join(epicDir, 'epic.yaml'))) continue;

    for (const storyDirName of listDirs(epicDir)) {
      const matches = storyDirName === storyId || storyDirName.startsWith(`${storyId}-`);
      if (!matches) continue;
      const storyDir = path.join(epicDir, storyDirName);
      if (!fs.existsSync(path.join(storyDir, 'story.yaml'))) continue;
      return { epicDir, epicDirName, storyDir, storyDirName };
    }
  }
  return null;
}

// Extrai os itens de uma lista YAML simples de uma linha (ex.: "applications:")
// até a próxima linha que não é item de lista (não começa com espaço + "-").
function getListItems(content, field) {
  const lines = content.split('\n');
  const startIndex = lines.findIndex((l) => new RegExp(`^${field}:\\s*$`).test(l.trim()) || l.trim() === `${field}:`);
  if (startIndex === -1) return [];
  const items = [];
  for (let i = startIndex + 1; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*-\s+/.test(line)) {
      items.push(line.replace(/^\s*-\s+/, '').split(/\s+#/)[0].trim().replace(/^["']|["']$/g, ''));
    } else if (line.trim() === '' || /^\s+/.test(line)) {
      continue; // linha em branco ou continuação indentada (ex.: "id:" dentro do item)
    } else {
      break;
    }
  }
  return items;
}

// Extrai a lista "applications:" de um story.yaml, onde cada item é um
// objeto (id + layer), não um escalar simples — por isso getListItems não
// serve aqui.
function getApplicationsFromStory(content) {
  const lines = content.split('\n');
  const startIdx = lines.findIndex((l) => l.trim() === 'applications:');
  if (startIdx === -1) return [];

  const clean = (s) => s.split(/\s+#/)[0].trim().replace(/^["']|["']$/g, '');
  const apps = [];
  let current = null;

  for (let i = startIdx + 1; i < lines.length; i++) {
    const line = lines[i];
    const idLine = line.match(/^\s*-\s+id:\s*(.+)$/);
    const kvLine = line.match(/^\s+(\w+):\s*(.+)$/);

    if (idLine) {
      if (current) apps.push(current);
      current = { id: clean(idLine[1]) };
    } else if (current && kvLine) {
      current[kvLine[1]] = clean(kvLine[2]);
    } else if (line.trim() === '') {
      continue;
    } else if (!/^\s/.test(line)) {
      break; // saiu da lista (linha não indentada)
    }
  }
  if (current) apps.push(current);
  return apps;
}

function readApplication(appId) {
  const yamlPath = path.join(APPLICATIONS_DIR, appId, 'application.yaml');
  const content = readFileIfExists(yamlPath);
  if (!content) return null;
  return {
    id: appId,
    layer: getScalar(content, 'layer'),
    repoUrl: getScalar(content, 'url'),
    defaultBranch: getScalar(content, 'default_branch'),
    localPath: getScalar(content, 'local_path'),
    language: getScalar(content, 'language'),
    framework: getScalar(content, 'framework'),
  };
}

module.exports = {
  ROOT,
  ACTIVE_DIR,
  APPLICATIONS_DIR,
  isDirectory,
  listDirs,
  getScalar,
  getListItems,
  getApplicationsFromStory,
  readFileIfExists,
  findStoryDir,
  readApplication,
};
