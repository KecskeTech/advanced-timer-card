import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = resolve(root, "src/advanced-timer-card.js");
const output = resolve(root, "dist/advanced-timer-card.js");

const code = await readFile(source, "utf8");
await mkdir(dirname(output), { recursive: true });
await writeFile(output, code, "utf8");
console.log(`Built ${output} (${code.length} bytes)`);
