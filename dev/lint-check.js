import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SITE_DIR = path.resolve(__dirname, "..", "site");

const FORBIDDEN_COLOR_PATTERNS = [
  /#000(?:000)?(?![0-9a-fA-F])/g,
  /#fff(?:fff)?(?![0-9a-fA-F])/gi,
  /rgba?\(\s*0\s*,\s*0\s*,\s*0/gi,
  /rgba?\(\s*255\s*,\s*255\s*,\s*255/gi,
  /(?:color|background|background-color|border|border-color|fill|stroke)\s*:\s*(?:black|white)\b/gi,
];

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files = files.concat(walk(full));
    } else if (/\.(html|css|js|svg)$/i.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

if (!fs.existsSync(SITE_DIR)) {
  console.error("Missing /site directory");
  process.exit(1);
}

const files = walk(SITE_DIR);
let errors = 0;

for (const file of files) {
  const content = fs.readFileSync(file, "utf8");
  const rel = path.relative(SITE_DIR, file);

  for (const pattern of FORBIDDEN_COLOR_PATTERNS) {
    const matches = content.match(pattern);
    if (matches) {
      console.error(`Forbidden color token in ${rel}: ${matches.join(", ")}`);
      errors++;
    }
  }

  if (file.endsWith(".js")) {
    try {
      new vm.Script(content, { filename: rel });
    } catch (err) {
      console.error(`JS syntax error in ${rel}: ${err.message}`);
      errors++;
    }
  }
}

if (errors > 0) {
  console.error(`Static site check failed with ${errors} issue(s).`);
  process.exit(1);
}

console.log(`Static site check passed across ${files.length} file(s).`);
