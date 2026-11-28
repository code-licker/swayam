#!/usr/bin/env node
/**
 * Checks that all non-English locale JSON files under packages/i18n/locales/<lang>/
 * stay in sync with the canonical English (en) keys.
 */
import fs from 'node:fs';
import path from 'node:path';

const LOCALES_DIR = path.join(process.cwd(), 'packages/i18n/locales');
if (!fs.existsSync(LOCALES_DIR)) {
  console.log('No packages/i18n/locales directory found yet; skipping.');
  process.exit(0);
}

function flattenKeys(obj, prefix = '') {
  const keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const next = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...flattenKeys(v, next));
    } else {
      keys.push(next);
    }
  }
  return keys;
}

const enDir = path.join(LOCALES_DIR, 'en');
const enFiles = fs.readdirSync(enDir).filter((f) => f.endsWith('.json'));
const langs = fs.readdirSync(LOCALES_DIR).filter((d) => d !== 'en' && fs.statSync(path.join(LOCALES_DIR, d)).isDirectory());

let hasMissing = false;
for (const lang of langs) {
  for (const nsFile of enFiles) {
    const enKeys = new Set(flattenKeys(JSON.parse(fs.readFileSync(path.join(enDir, nsFile), 'utf8'))));
    const targetPath = path.join(LOCALES_DIR, lang, nsFile);
    if (!fs.existsSync(targetPath)) {
      console.error(`[${lang}] Missing namespace file: ${nsFile}`);
      hasMissing = true;
      continue;
    }
    const targetKeys = new Set(flattenKeys(JSON.parse(fs.readFileSync(targetPath, 'utf8'))));
    const missing = [...enKeys].filter((k) => !targetKeys.has(k));
    const extra = [...targetKeys].filter((k) => !enKeys.has(k));
    const pct = enKeys.size === 0 ? 100 : Math.round(((enKeys.size - missing.length) / enKeys.size) * 100);
    console.log(`[${lang}/${nsFile}] coverage: ${pct}% (${enKeys.size - missing.length}/${enKeys.size})`);
    if (missing.length > 0) {
      console.error(`  Missing keys: ${missing.join(', ')}`);
      hasMissing = true;
    }
    if (extra.length > 0) {
      console.warn(`  Extra keys not in en: ${extra.join(', ')}`);
    }
  }
}

if (hasMissing) process.exit(1);
console.log('All i18n namespaces are complete.');
