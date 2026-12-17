#!/usr/bin/env node
// Проверка документации без зависимостей:
//  1) относительные ссылки в Markdown ведут на существующие файлы;
//  2) в проекте не осталось плейсхолдеров шаблона ({{…}}). Флаг --allow-placeholders отключает проверку (для самого шаблона).

import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';

const allowPlaceholders = process.argv.includes('--allow-placeholders');
const root = process.cwd();
const skipDirs = new Set(['.git', 'node_modules', 'dist', 'build', 'vendor']);
const textExt = /\.(md|ya?ml|json|html)$|^CODEOWNERS$/;

const walk = (dir) =>
  readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) return skipDirs.has(entry) ? [] : walk(path);
    return textExt.test(entry) ? [path] : [];
  });

const problems = [];
const placeholder = new RegExp('\\{\\{[A-Z_]+\\}\\}');
const link = /\[[^\]]*\]\(([^)\s]+)\)/g;

for (const file of walk(root)) {
  const text = readFileSync(file, 'utf8');
  const name = relative(root, file);
  if (!allowPlaceholders && placeholder.test(text)) problems.push(`${name}: незаполненный плейсхолдер ${text.match(placeholder)[0]}`);
  if (!file.endsWith('.md')) continue;
  const withoutCode = text.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
  for (const [, target] of withoutCode.matchAll(link)) {
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    const path = decodeURIComponent(target.split('#')[0]);
    if (path && !existsSync(join(dirname(file), path))) problems.push(`${name}: ссылка на несуществующий файл ${target}`);
  }
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('Документация в порядке.');
