const fs = require("node:fs");
const path = require("node:path");

const rootDir = path.resolve(__dirname, "..");
const outputDir = path.join(rootDir, "dist-firefox");

const files = [
  ["manifest.firefox.json", "manifest.json"],
  ["background.js", "background.js"],
  ["controller.js", "controller.js"],
  ["rules.js", "rules.js"],
];

fs.rmSync(outputDir, { recursive: true, force: true });
fs.mkdirSync(outputDir, { recursive: true });

for (const [sourceName, targetName] of files) {
  fs.copyFileSync(path.join(rootDir, sourceName), path.join(outputDir, targetName));
}

console.log(`Built Firefox extension in ${path.relative(rootDir, outputDir)}`);
