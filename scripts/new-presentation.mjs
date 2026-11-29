#!/usr/bin/env node
// Crée une nouvelle présentation à partir de scripts/template.
// Usage : npm run new -- <slug> ["Titre de la présentation"]
import { cpSync, existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const [slug, title = slug] = process.argv.slice(2);

if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  console.error('Usage : npm run new -- <slug-en-kebab-case> ["Titre"]');
  process.exit(1);
}

const root = resolve(import.meta.dirname, "..");
const target = join(root, "presentations", slug);

if (existsSync(target)) {
  console.error(`La présentation "${slug}" existe déjà : ${target}`);
  process.exit(1);
}

cpSync(join(import.meta.dirname, "template"), target, { recursive: true });

const today = new Date().toISOString().slice(0, 10);
for (const file of readdirSync(target)) {
  const path = join(target, file);
  const content = readFileSync(path, "utf8")
    .replaceAll("__TITLE__", title)
    .replaceAll("__DATE__", today);
  writeFileSync(path, content);
}

console.log(`Présentation créée : presentations/${slug}/`);
console.log(`En local : http://localhost:5173/${slug}/ (npm run dev)`);
