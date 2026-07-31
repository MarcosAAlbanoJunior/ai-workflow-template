#!/usr/bin/env node
// Gera .context/index.json: um manifesto das aplicações, tópicos de
// conhecimento e trabalho ativo. Uso pretendido: automação e IAs que queiram
// descobrir o que existe sem varrer o filesystem inteiro a cada sessão.
// .context/ é inteiramente descartável — pode ser apagado e regenerado.
//
// Uso: node automation/build-index.js

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CONTEXT_DIR = path.join(ROOT, '.context');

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

function getScalar(filePath, field) {
  if (!fs.existsSync(filePath)) return null;
  const content = fs.readFileSync(filePath, 'utf8');
  const match = content.match(new RegExp(`^${field}:\\s*(.+)$`, 'm'));
  if (!match) return null;
  // remove comentário inline (ex.: "back  # front | back | ...") antes de limpar aspas
  return match[1].split(/\s+#/)[0].trim().replace(/^["']|["']$/g, '');
}

function buildApplications() {
  const dir = path.join(ROOT, 'applications');
  return listDirs(dir).map((id) => {
    const yamlPath = path.join(dir, id, 'application.yaml');
    return {
      id,
      layer: getScalar(yamlPath, 'layer'),
      description: getScalar(yamlPath, 'description'),
    };
  });
}

function buildKnowledge() {
  const dir = path.join(ROOT, 'knowledge');
  const categories = ['languages', 'frameworks', 'platforms', 'practices', 'architecture'];
  const topics = [];
  for (const category of categories) {
    for (const topic of listDirs(path.join(dir, category))) {
      topics.push(`${category}/${topic}`);
    }
  }
  return topics;
}

function buildWork() {
  const activeDir = path.join(ROOT, 'work', 'active');
  const epics = [];

  for (const epicDirName of listDirs(activeDir)) {
    const epicDir = path.join(activeDir, epicDirName);
    const epicYaml = path.join(epicDir, 'epic.yaml');
    if (!fs.existsSync(epicYaml)) continue;

    const stories = [];
    for (const storyDirName of listDirs(epicDir)) {
      const storyYaml = path.join(epicDir, storyDirName, 'story.yaml');
      if (!fs.existsSync(storyYaml)) continue;
      stories.push({
        id: getScalar(storyYaml, 'story'),
        title: getScalar(storyYaml, 'title'),
        path: `work/active/${epicDirName}/${storyDirName}`,
      });
    }

    epics.push({
      id: getScalar(epicYaml, 'epic'),
      title: getScalar(epicYaml, 'title'),
      path: `work/active/${epicDirName}`,
      stories,
    });
  }

  return epics;
}

function main() {
  const index = {
    generated_at: new Date().toISOString(),
    generated_by: 'automation/build-index.js',
    applications: buildApplications(),
    knowledge_topics: buildKnowledge(),
    active_epics: buildWork(),
  };

  fs.mkdirSync(CONTEXT_DIR, { recursive: true });
  const outFile = path.join(CONTEXT_DIR, 'index.json');
  fs.writeFileSync(outFile, JSON.stringify(index, null, 2));

  console.log(
    `build-index: ${index.applications.length} app(s), ${index.knowledge_topics.length} tópico(s), ${index.active_epics.length} épico(s) -> ${path.relative(ROOT, outFile)}`
  );
}

main();
