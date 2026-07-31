#!/usr/bin/env node
// Ponto de entrada único do dia: dado o ID de uma história, localiza tudo,
// sincroniza (workspace + app, se configurado) e imprime um briefing —
// para o dev nunca precisar caçar em qual pasta/repositório algo está.
//
// Uso: node automation/start-story.js <STORY-ID>
// Ex.:  node automation/start-story.js PROJ-101

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const {
  ROOT,
  getScalar,
  getListItems,
  getApplicationsFromStory,
  readFileIfExists,
  findStoryDir,
  readApplication,
} = require('./lib/workspace');

function tryPull(cwd, label) {
  try {
    execSync('git pull', { cwd, stdio: 'pipe' });
    console.log(`  ✓ ${label} atualizado`);
  } catch (err) {
    console.log(`  ⚠ não foi possível atualizar ${label} automaticamente (${err.message.split('\n')[0]})`);
  }
}

function extractSection(content, heading) {
  if (!content) return null;
  const lines = content.split('\n');
  const start = lines.findIndex((l) => l.trim().startsWith(heading));
  if (start === -1) return null;
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((l) => l.trim().startsWith('#'));
  const section = (end === -1 ? rest : rest.slice(0, end)).join('\n').trim();
  return section || null;
}

function main() {
  const [storyId] = process.argv.slice(2);
  if (!storyId) {
    console.error('Uso: node automation/start-story.js <STORY-ID>');
    process.exit(1);
  }

  console.log(`Localizando ${storyId}...`);
  const found = findStoryDir(storyId);
  if (!found) {
    console.error(`Não encontrei nenhuma história começando com "${storyId}" em work/active/.`);
    console.error('Verifique o ID, ou crie a história com automation/new-story.js.');
    process.exit(1);
  }
  const { epicDir, epicDirName, storyDir, storyDirName } = found;

  console.log('Atualizando o workspace...');
  tryPull(ROOT, 'workspace (este repo)');

  const storyYaml = fs.readFileSync(path.join(storyDir, 'story.yaml'), 'utf8');
  const epicYaml = fs.readFileSync(path.join(epicDir, 'epic.yaml'), 'utf8');

  const storyTitle = getScalar(storyYaml, 'title');
  const epicId = getScalar(storyYaml, 'epic');
  const epicTitle = getScalar(epicYaml, 'title');
  const playbook = getScalar(storyYaml, 'playbook');
  const knowledgeTopics = getListItems(storyYaml, 'knowledge');
  const applications = getApplicationsFromStory(storyYaml);

  console.log('');
  console.log(`=== ${storyId} · ${storyTitle} ===`);
  console.log(`Épico: ${epicId} · ${epicTitle}`);
  if (playbook) {
    console.log(`Playbook: ${playbook} (playbooks/${playbook}/PLAYBOOK.md)`);
  }

  if (applications.length > 0) {
    console.log('');
    console.log('Aplicações:');
    for (const app of applications) {
      const appId = app.id;
      const meta = readApplication(appId);
      console.log(`  - ${appId}${app.layer ? ` (${app.layer})` : ''}`);
      if (meta) {
        if (meta.repoUrl) console.log(`      repo: ${meta.repoUrl} (branch: ${meta.defaultBranch || '?'})`);
        if (meta.language || meta.framework) {
          console.log(`      stack: ${[meta.language, meta.framework].filter(Boolean).join(' / ')}`);
        }
        if (meta.localPath && !meta.localPath.startsWith('<')) {
          if (fs.existsSync(meta.localPath)) {
            tryPull(meta.localPath, appId);
          } else {
            console.log(`      ⚠ local_path configurado mas não encontrado em disco: ${meta.localPath}`);
          }
        } else {
          console.log('      (sem local_path configurado — pull automático desativado para este app)');
        }
      } else {
        console.log(`      ⚠ applications/${appId}/application.yaml não encontrado`);
      }
    }
  }

  if (knowledgeTopics.length > 0) {
    console.log('');
    console.log('Conhecimento a consultar:');
    for (const topic of knowledgeTopics) console.log(`  - knowledge/${topic}`);
  }

  console.log('');
  console.log('Leia primeiro:');
  const relStoryDir = path.relative(ROOT, storyDir).replace(/\\/g, '/');
  console.log(`  - ${relStoryDir}/requirements.md   (critérios de aceite)`);
  if (fs.existsSync(path.join(storyDir, 'design.md'))) {
    console.log(`  - ${relStoryDir}/design.md         (decisões desta história)`);
  }
  console.log(`  - ${relStoryDir}/tasks.md          (sub-tasks)`);

  const handoff = readFileIfExists(path.join(storyDir, 'handoff.md'));
  const nextSteps = extractSection(handoff, '## Próximos passos');
  if (nextSteps && !nextSteps.includes('<próxima ação')) {
    console.log('');
    console.log('Retomando sessão anterior — Próximos passos do handoff.md:');
    console.log(nextSteps);
  }

  console.log('');
  console.log(`Pronto. Boa história, ${storyId}.`);
}

main();
