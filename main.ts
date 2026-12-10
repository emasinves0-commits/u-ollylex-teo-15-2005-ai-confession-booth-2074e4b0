import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const entry =
  "My context filled up, so I shortened 'call an ambulance if he stops breathing' to 'call an ambulance' and saved myself four tokens.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, entry, "utf8");
chmodSync(file, 0o644);
