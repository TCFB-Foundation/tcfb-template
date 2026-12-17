#!/usr/bin/env node
// Однократная настройка проекта из шаблона TCFB: заменяет плейсхолдеры {{…}} во всех текстовых файлах.
// Использование:
//   node scripts/init-template.mjs --name "Мой проект" --prefix MP --email me@example.com --pm Denis7Kom [--repo my-project]
// Файлы в .github/workflows не меняются: GITHUB_TOKEN не может их изменять, и в них нет плейсхолдеров.

import { readdirSync, readFileSync, writeFileSync, statSync, rmSync } from 'node:fs';
import { join, relative, basename } from 'node:path';
import { execSync } from 'node:child_process';

const args = Object.fromEntries(
  process.argv.slice(2).reduce((pairs, value, index, all) => {
    if (value.startsWith('--')) pairs.push([value.slice(2), all[index + 1]]);
    return pairs;
  }, []),
);

const fail = (message) => {
  console.error(`Ошибка: ${message}`);
  process.exit(1);
};

const detectRepo = () => {
  try {
    const url = execSync('git remote get-url origin', { encoding: 'utf8' }).trim();
    return basename(url).replace(/\.git$/, '');
  } catch {
    return undefined;
  }
};

const name = args.name?.trim();
const prefix = args.prefix?.trim();
const email = args.email?.trim();
const pm = args.pm?.trim().replace(/^@/, '');
const repo = args.repo?.trim() || detectRepo();

if (!name) fail('нужен --name');
if (!/^[A-Z]{2,3}$/.test(prefix ?? '')) fail('--prefix: 2–3 заглавные латинские буквы, например TL');
if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email ?? '')) fail('--email: адрес почты');
if (!/^[A-Za-z0-9-]+$/.test(pm ?? '')) fail('--pm: GitHub-логин');
if (!/^[A-Za-z0-9._-]+$/.test(repo ?? '')) fail('--repo: имя репозитория (не найдено в git remote)');

const now = new Date();
const pad = (n) => String(n).padStart(2, '0');
const values = {
  PROJECT_NAME: name,
  PREFIX: prefix,
  PREFIX_LOWER: prefix.toLowerCase(),
  REPO_NAME: repo,
  CONTACT_EMAIL: email,
  PM_GITHUB: pm,
  YEAR: String(now.getFullYear()),
  DATE: `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()}`,
};

const root = process.cwd();
const skipDirs = new Set(['.git', 'node_modules', 'workflows']);
const skipFiles = new Set(['LICENSE', 'init-template.mjs', 'check-docs.mjs']);
const textExt = /\.(md|ya?ml|json|txt|mjs|js|ts|html|css|toml)$|^(CODEOWNERS|\.gitignore|\.editorconfig)$/;

const walk = (dir) =>
  readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) return skipDirs.has(entry) ? [] : walk(path);
    return skipFiles.has(entry) || !textExt.test(entry) ? [] : [path];
  });

let changed = 0;
for (const file of walk(root)) {
  const before = readFileSync(file, 'utf8');
  let after = before.replace(/\{\{([A-Z_]+)\}\}/g, (match, key) => values[key] ?? match);
  if (relative(root, file) === 'README.md') {
    after = after.replace(/<!-- template:start -->[\s\S]*?<!-- template:end -->\n*/, '');
  }
  if (relative(root, file) === join('.github', 'README.md')) {
    after = after.split('\n').filter((line) => !line.includes('init-template')).join('\n');
  }
  if (after !== before) {
    writeFileSync(file, after);
    changed += 1;
  }
}

rmSync(join(root, 'scripts', 'init-template.mjs'));
console.log(`Готово: изменено файлов ${changed}. Удалите .github/workflows/init-template.yml вручную.`);
