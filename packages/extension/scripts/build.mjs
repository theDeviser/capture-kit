import * as esbuild from "esbuild";
import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "dist");

mkdirSync(out, { recursive: true });

await esbuild.build({
  entryPoints: {
    background: join(root, "src/background.ts"),
    content: join(root, "src/content.ts"),
    popup: join(root, "src/popup.ts"),
  },
  bundle: true,
  outdir: out,
  format: "esm",
  platform: "browser",
  target: ["chrome120"],
  logLevel: "info",
});

cpSync(join(root, "src/popup.html"), join(out, "popup.html"));
const manifest = JSON.parse(
  readFileSync(join(root, "manifest.json"), "utf8"),
);
writeFileSync(join(out, "manifest.json"), JSON.stringify(manifest, null, 2));
console.log("Extension built → packages/extension/dist (Load unpacked)");
