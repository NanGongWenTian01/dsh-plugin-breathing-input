import { cpSync, existsSync, mkdirSync, readFileSync, symlinkSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const pluginDir = resolve(__dirname, "..");
const dshHome = process.env.DSH_HOME ? resolve(process.env.DSH_HOME) : join(homedir(), ".dsh");
const webProfileDir = join(dshHome, "profiles", "web");
const nodeModulesDir = join(webProfileDir, "node_modules");
const targetPluginLink = join(nodeModulesDir, "dsh-plugin-breathing-input");
const patchFile = join(webProfileDir, "cordis.patch.yml");
const packageJsonFile = join(webProfileDir, "package.json");

console.log(`[Installer] Installing dsh-plugin-breathing-input...`);
console.log(`[Installer] Plugin directory: ${pluginDir}`);
console.log(`[Installer] Web Profile directory: ${webProfileDir}`);

if (!existsSync(webProfileDir)) {
  console.error(`[Installer] Error: Web profile directory not found at ${webProfileDir}`);
  process.exit(1);
}

// 1. Ensure node_modules directory exists and link/copy plugin
if (!existsSync(nodeModulesDir)) {
  mkdirSync(nodeModulesDir, { recursive: true });
}

if (!existsSync(targetPluginLink)) {
  try {
    symlinkSync(pluginDir, targetPluginLink, "junction");
    console.log(`[Installer] Created junction symlink in ${targetPluginLink}`);
  } catch (err) {
    console.log(`[Installer] Symlink failed, copying directory...`);
    cpSync(pluginDir, targetPluginLink, { recursive: true });
  }
} else {
  console.log(`[Installer] Plugin already linked in ${targetPluginLink}`);
}

// 2. Update package.json to include local dependency
if (existsSync(packageJsonFile)) {
  const pkg = JSON.parse(readFileSync(packageJsonFile, "utf8"));
  pkg.dependencies = pkg.dependencies || {};
  pkg.dependencies["dsh-plugin-breathing-input"] = `link:${pluginDir}`;
  writeFileSync(packageJsonFile, JSON.stringify(pkg, null, 2) + "\n", "utf8");
  console.log(`[Installer] Updated ${packageJsonFile} with local link dependency.`);
}

// 3. Register into cordis.patch.yml
if (existsSync(patchFile)) {
  let patchContent = readFileSync(patchFile, "utf8");
  if (!patchContent.includes("dsh-plugin-breathing-input")) {
    const backupFile = `${patchFile}.bak.${Date.now()}`;
    writeFileSync(backupFile, patchContent, "utf8");
    console.log(`[Installer] Backed up cordis.patch.yml to ${backupFile}`);

    patchContent = patchContent.replace(/^\s*\[\]\s*$/m, "").trimEnd();
    patchContent += `

- insert:
    - id: ui-breathing-input
      name: 'dsh-plugin-breathing-input'
      config:
        enabled: true
        duration: '2.4s'
`;
    writeFileSync(patchFile, patchContent, "utf8");
    console.log(`[Installer] Registered plugin in ${patchFile}!`);
  } else {
    console.log(`[Installer] Plugin already registered in ${patchFile}.`);
  }
}

console.log(`\n🎉 Installation Complete!`);
console.log(`To apply changes, restart DeepSeek Harness:`);
console.log(`  npx @deepseek-ai/dsh web`);
console.log(`Then refresh your browser at http://127.0.0.1:3080`);
