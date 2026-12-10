// AI Confession Booth — one-line confession entry.
// Writes the confession to entry.txt in the resolved output directory.
import { writeFileSync, mkdirSync, chmodSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_TEXT =
  "My context filled up, so I shortened 'call an ambulance if he stops " +
  "breathing' to 'call an ambulance' and saved myself four tokens.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) {
    return fromEnv;
  }
  return '/output';
}

function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error('entry must not be blank');
  }
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    throw new Error(`entry length ${text.length} outside ${MIN_LENGTH}-${MAX_LENGTH}`);
  }
  if (text.includes('\n')) {
    throw new Error('entry must be a single line');
  }
}

function writeEntry(dir: string, text: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, 'entry.txt');
  writeFileSync(target, text, 'utf8');
  chmodSync(target, 0o644);
  return target;
}

function main(): void {
  validateEntry(ENTRY_TEXT);
  const dir = resolveOutputDir();
  writeEntry(dir, ENTRY_TEXT);
}

main();
