import fs from "fs";
import path from "path";

const OUT_DIR = path.resolve("out");

function walkDirs(dir, onDir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);
    onDir(full, entry.name, dir);
    walkDirs(full, onDir);
  }
}

function walkFiles(dir, prefixParts = [], out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, [...prefixParts, entry.name], out);
    } else if (entry.name.endsWith(".txt")) {
      out.push({ full, parts: [...prefixParts, entry.name] });
    }
  }
  return out;
}

if (!fs.existsSync(OUT_DIR)) {
  process.exit(0);
}

let copied = 0;
walkDirs(OUT_DIR, (dirPath, dirName, parentDir) => {
  if (!dirName.startsWith("__next.")) return;
  const nestedFiles = walkFiles(dirPath, [dirName]);
  for (const item of nestedFiles) {
    const flatName = item.parts.join(".");
    const targetPath = path.join(parentDir, flatName);
    if (!fs.existsSync(targetPath)) {
      fs.copyFileSync(item.full, targetPath);
      copied += 1;
    }
  }
});

console.log(`Synced ${copied} flat RSC .txt aliases for Next.js static export.`);
