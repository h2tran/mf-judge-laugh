import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "My therapist said to set boundaries, so I told my smart fridge it cannot see me eat at 2 a.m. anymore. It beeped. I respect that.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
// Write the entry exactly as-is, no trailing newline, so the line
// stays within its character gate.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
