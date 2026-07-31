#!/usr/bin/env node
// Verifica links relativos quebrados em todos os .md do workspace.
// Não valida links http(s)/mailto nem âncoras (#fragmento) dentro do arquivo.
//
// Uso: node automation/validate-docs.js
// Sai com código 1 se encontrar algum link quebrado (útil em CI).

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const IGNORED_DIRS = new Set(['.git', 'node_modules', '.context']);
// .kiro/specs é gerado a partir de work/active/; um link quebrado lá é sintoma
// de um link quebrado na fonte — não escaneamos a view para não duplicar o report.
const IGNORED_PATHS = [path.join(ROOT, '.kiro', 'specs')];

function isIgnored(fullPath) {
  return IGNORED_PATHS.some((p) => fullPath === p || fullPath.startsWith(p + path.sep));
}

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (isIgnored(fullPath)) continue;
    if (entry.isDirectory()) {
      if (IGNORED_DIRS.has(entry.name)) continue;
      walk(fullPath, files);
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      files.push(fullPath);
    }
  }
  return files;
}

function extractLinks(content) {
  const links = [];
  const regex = /\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let match;
  while ((match = regex.exec(content)) !== null) {
    links.push(match[2]);
  }
  return links;
}

function isSkippable(link) {
  return (
    link.startsWith('http://') ||
    link.startsWith('https://') ||
    link.startsWith('mailto:') ||
    link.startsWith('#')
  );
}

function main() {
  const files = walk(ROOT);
  const broken = [];

  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8');
    const links = extractLinks(content);

    for (const link of links) {
      if (isSkippable(link)) continue;

      const [linkPath] = link.split('#');
      if (!linkPath) continue; // link era só uma âncora tipo "arquivo.md#secao" com path vazio

      const resolved = linkPath.startsWith('/')
        ? path.join(ROOT, linkPath)
        : path.resolve(path.dirname(file), linkPath);

      if (!fs.existsSync(resolved)) {
        broken.push({ file: path.relative(ROOT, file), link });
      }
    }
  }

  if (broken.length === 0) {
    console.log(`validate-docs: ${files.length} arquivo(s) verificados, nenhum link quebrado.`);
    return;
  }

  console.error(`validate-docs: ${broken.length} link(s) quebrado(s):`);
  for (const { file, link } of broken) {
    console.error(`  ${file} -> ${link}`);
  }
  process.exit(1);
}

main();
