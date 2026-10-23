import { context } from "esbuild";
import { readFileSync, writeFileSync, cpSync, existsSync, mkdirSync } from "node:fs";
import { exec } from "node:child_process";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const args = process.argv.slice(2);
const hasFlag = (name) => args.includes(name);
const argValue = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};

function readJson(p) { return JSON.parse(readFileSync(p, "utf8")); }

function getAppDataDir() {
  switch (process.platform) {
    case "darwin": return path.join(os.homedir(), "Library", "Application Support");
    case "win32": return process.env.APPDATA || path.join(os.homedir(), "AppData", "Roaming");
    default: return process.env.XDG_DATA_HOME || path.join(os.homedir(), ".local", "share");
  }
}

function openUrl(url) {
  const cmd =
    process.platform === "darwin" ? `open "${url}"`
    : process.platform === "win32" ? `start "" "${url}"`
    : `xdg-open "${url}"`;
  exec(cmd, () => {});
}

async function main() {
  const manifest = readJson(path.join(root, "sjmcl.ext.json"));
  const identifier = manifest.identifier;
  if (!/^[a-z][a-z0-9_-]*(\.[a-z][a-z0-9_-]*)+$/.test(identifier)) {
    throw new Error("Invalid extension identifier in sjmcl.ext.json: " + identifier);
  }
  const targetDir = argValue("--path")
    ? path.resolve(argValue("--path"))
    : path.join(getAppDataDir(), "SJMCL", "UserContent", "Extensions", identifier);
  const noReload = hasFlag("--no-reload");

  mkdirSync(targetDir, { recursive: true });

  function copyStatics() {
    writeFileSync(path.join(targetDir, "sjmcl.ext.json"), JSON.stringify(manifest, null, 2));
    const icon = path.join(root, "icon.png");
    if (existsSync(icon)) cpSync(icon, path.join(targetDir, "icon.png"));
    for (const dir of ["assets", "data"]) {
      const sDir = path.join(root, dir);
      if (existsSync(sDir)) cpSync(sDir, path.join(targetDir, dir), { recursive: true });
    }
  }

  let firstBuild = true;
  let hadErrors = false;

  const ctx = await context({
    entryPoints: [path.join(root, "src", "index.ts")],
    bundle: true,
    target: "es2020",
    platform: "neutral",
    jsx: "transform",
    jsxFactory: "api.React.createElement",
    jsxFragment: "api.React.Fragment",
    outfile: path.join(targetDir, manifest.frontend.entry),
    legalComments: "none",
    logLevel: "silent",
    plugins: [{
      name: "sjmcl-dev",
      setup(build) {
        build.onEnd((result) => {
          if (result.errors.length > 0) {
            hadErrors = true;
            console.error("[dev] build failed (" + result.errors.length + " error(s))");
            for (const e of result.errors) console.error("  " + e.text);
            return;
          }
          const outFile = path.join(targetDir, manifest.frontend.entry);
          let js = readFileSync(outFile, "utf8");
          js = js.replace(/\bh\(/g, "api.React.createElement(");
          js = "(function() {\n" + js + "\n})();";
          writeFileSync(outFile, js, "utf8");

          copyStatics();
          console.log("[dev] built -> " + targetDir);
          if (!noReload && (firstBuild || !hadErrors)) {
            const deeplink = "sjmcl://reload-extension?id=" + identifier;
            openUrl(deeplink);
            console.log("[dev] reload: " + deeplink);
          }
          firstBuild = false;
          hadErrors = false;
        });
      },
    }],
  });

  console.log("[dev] watching src/, output -> " + targetDir);
  console.log('[dev] enable "' + identifier + '" in SJMCL Settings > Extensions first (use refresh if missing)');
  await ctx.watch();
}

main().catch((e) => { console.error("[dev] failed:", e.message); process.exitCode = 1; });
