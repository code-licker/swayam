#!/usr/bin/env node
/**
 * Lightweight documentation & guardrail check:
 * 1. Verifies every module in packages/modules/* has a matching docs/modules/<name>/README.md
 * 2. Verifies required root governance files exist (README.md, AGENTS.md, LICENSE)
 * 3. Verifies ADR files follow NNNN-*.md naming and are referenced in docs/adr/README.md
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const errors = [];

for (const req of [
  'README.md',
  'AGENTS.md',
  'LICENSE',
  'docs/product-vision.md',
  'docs/architecture/overview.md',
  'docs/design-system/themes-and-palettes.md',
  'docs/i18n/language-rules.md',
  'docs/ai/INDEX.md',
]) {
  if (!fs.existsSync(path.join(ROOT, req))) {
    errors.push(`Missing required documentation file: ${req}`);
  }
}

const modulesDir = path.join(ROOT, 'packages/modules');
if (fs.existsSync(modulesDir)) {
  for (const entry of fs.readdirSync(modulesDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const docReadme = path.join(ROOT, 'docs/modules', entry.name, 'README.md');
    if (!fs.existsSync(docReadme)) {
      errors.push(`Module packages/modules/${entry.name} is missing docs/modules/${entry.name}/README.md`);
    }
  }
}

const adrDir = path.join(ROOT, 'docs/adr');
const adrIndexPath = path.join(adrDir, 'README.md');
if (fs.existsSync(adrDir) && fs.existsSync(adrIndexPath)) {
  const indexContent = fs.readFileSync(adrIndexPath, 'utf8');
  for (const file of fs.readdirSync(adrDir)) {
    if (file === 'README.md' || !file.endsWith('.md')) continue;
    if (!/^\d{4}-[a-z0-9-]+\.md$/.test(file)) {
      errors.push(`ADR filename must match NNNN-kebab-case.md: docs/adr/${file}`);
    }
    if (!indexContent.includes(file)) {
      errors.push(`ADR docs/adr/${file} is not linked in docs/adr/README.md`);
    }
  }
}

if (errors.length > 0) {
  console.error('Documentation checks failed:\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log('Documentation checks passed.');
