import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Monday I planned the week, Tuesday I rewrote the plan, Wednesday I apologised to the plan, and by Friday the plan had filed a complaint.";

if (LINE.length > 160) {
  throw new Error(`line is ${LINE.length} characters, over the 160 cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

const readBack = readFileSync(join(outDir, "entry.txt"), "utf8");
if (readBack !== LINE) {
  throw new Error("entry.txt does not match the line byte for byte");
}
