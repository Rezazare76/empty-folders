#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

const SRC_DIR = path.join(process.cwd(), "src");
function findEmptyFolders(dir) {
  const items = fs.readdirSync(dir);
  if (items.length === 0) return [dir];
  let empty = [];
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      empty = [...empty, ...findEmptyFolders(fullPath)];
    }
  }

  return empty;
}
if (!fs.existsSync(SRC_DIR)) {
  console.log("⚠️ src not found, skipping empty folder check.");
  console.log("\n────────────────────────────────────\n");
  process.exit(0);
}
const emptyFolders = findEmptyFolders(SRC_DIR);
if (emptyFolders.length > 0) {
  console.log("📁 Empty folders found:\n");
  emptyFolders.forEach((d) => console.log(" - " + d));
  console.log("\n────────────────────────────────────\n");
  process.exit(0);
}
console.log("✔️ No empty folders found in src.");
console.log("\n────────────────────────────────────\n");
