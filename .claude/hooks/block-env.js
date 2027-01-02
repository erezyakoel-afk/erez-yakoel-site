// Runs before Claude edits or writes a file: blocks .env and .dev.vars files, which may hold secrets.
import console from "node:console";
import path from "node:path";
import process from "node:process";
import { json } from "node:stream/consumers";

const { tool_input } = await json(process.stdin);
// Lower case, because macOS treats .ENV and .env as the same file.
const name = path.basename(tool_input.file_path).toLowerCase();

const isSecretFile = [".env", ".dev.vars"].some(
  (base) =>
    name !== `${base}.example` &&
    (name === base || name.startsWith(`${base}.`)),
);

if (isSecretFile) {
  console.error(`Blocked: ${name} may hold secrets. The owner edits it.`);
  process.exit(2); // 2 tells Claude Code to block the action.
}
