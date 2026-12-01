import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Program ini menyalin POST.json (URL post X) ke /output.
const here: string = dirname(fileURLToPath(import.meta.url));
const src: string = join(here, "POST.json");
const outDir: string = "/output";
const dest: string = join(outDir, "POST.json");

if (!existsSync(src)) {
  console.error("POST.json not found next to main.ts");
  process.exit(1);
}

// Validate it is the expected shape before copying.
const parsed: unknown = JSON.parse(readFileSync(src, "utf8"));
if (
  typeof parsed !== "object" ||
  parsed === null ||
  typeof (parsed as { url?: unknown }).url !== "string"
) {
  console.error("POST.json must be an object with a string 'url' field");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(src, dest);
console.log(`POST.json -> ${dest}`);
