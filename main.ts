const { copyFileSync, mkdirSync } = require("node:fs");
const { join } = require("node:path");

const source = join(process.env.MAKEFUN_BOT_DIR || __dirname, "POSTS.json");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const destination = join(outputDir, "POSTS.json");

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(source, destination);
} catch (error: unknown) {
  const reason = error instanceof Error ? error.message : String(error);
  console.error(`Failed to copy ${source} to ${destination}: ${reason}`);
  process.exitCode = 1;
}
