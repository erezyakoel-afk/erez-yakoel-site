// Runs after Claude edits or writes a file: formats that file with Prettier.
import { spawnSync } from "node:child_process";
import console from "node:console";
import { existsSync } from "node:fs";
import path from "node:path";
import process from "node:process";
import { json } from "node:stream/consumers";

const root = path.resolve(import.meta.dirname, "../..");
// The project's installed Prettier, run directly. No npx, so nothing is ever downloaded.
const prettier = path.join(root, "node_modules/prettier/bin/prettier.cjs");

// Always this config: Prettier would otherwise look for one near the file, and a
// JavaScript config runs as code.
const config = path.join(root, ".prettierrc.json");

const { tool_input } = await json(process.stdin);
const file = tool_input.file_path;

// Leave files outside the project alone.
if (!path.resolve(file).startsWith(root + path.sep)) process.exit(0);

if (!existsSync(prettier)) {
  console.error("Prettier is not installed, file not formatted: npm install");
  process.exit(2); // The edit is already done; 2 shows the message to Claude.
}

const result = spawnSync(
  process.execPath,
  [prettier, "--config", config, "--write", "--ignore-unknown", file],
  { cwd: root, encoding: "utf8" },
);
if (result.status !== 0) {
  console.error(result.stderr || String(result.error));
  process.exit(2);
}
