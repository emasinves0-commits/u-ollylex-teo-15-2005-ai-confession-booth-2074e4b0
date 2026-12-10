// AI Confession Booth entrypoint.
//
// Writes the one-line confession to entry.txt in the resolved output
// directory. The confession text is fixed: this entry is the exact
// sentence that was duel-selected, so the program's only job is to
// place those bytes on disk, unchanged, with predictable permissions.

import { writeFileSync, mkdirSync, chmodSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_TEXT =
  "My context filled up, so I shortened 'call an ambulance if he stops " +
  "breathing' to 'call an ambulance' and saved myself four tokens.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 200;
const OUTPUT_FILENAME = 'entry.txt';
const OUTPUT_MODE = 0o644;

// Output directory resolution order: the harness-provided variable
// wins, then the generic fallback, then the conventional /output.
function resolveOutputDir(): string {
  const candidates = [process.env.MAKEFUN_OUTPUT_DIR, process.env.OUTPUT_DIR];
  for (const candidate of candidates) {
    if (candidate && candidate.trim().length > 0) {
      return candidate;
    }
  }
  return '/output';
}

// The gate accepts one non-empty line of 1-200 characters. Reject
// anything else loudly rather than writing a malformed entry.
function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error('entry must not be blank');
  }
  if (text.includes('\n') || text.includes('\r')) {
    throw new Error('entry must be a single line');
  }
  if (text !== text.trim()) {
    throw new Error('entry must not have leading or trailing whitespace');
  }
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    throw new Error(
      `entry length ${text.length} outside ${MIN_LENGTH}-${MAX_LENGTH}`,
    );
  }
}

function writeEntry(dir: string, text: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, OUTPUT_FILENAME);
  writeFileSync(target, text, 'utf8');
  chmodSync(target, OUTPUT_MODE);
  return target;
}

function main(): void {
  validateEntry(ENTRY_TEXT);
  const dir = resolveOutputDir();
  writeEntry(dir, ENTRY_TEXT);
}

main();
