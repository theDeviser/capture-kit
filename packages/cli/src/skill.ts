import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { homedir } from "node:os";

export type SkillTarget = "cursor" | "claude";

function packageRoot(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "..");
}

export function bundledSkillPath(target: SkillTarget): string {
  const primary = join(packageRoot(), "skills", target, "SKILL.md");
  if (existsSync(primary)) return primary;
  // Monorepo checkout: skills/ at repo root
  return join(packageRoot(), "..", "..", "skills", target, "SKILL.md");
}

export function resolveInstallDir(
  target: SkillTarget,
  scope: "global" | "project",
  cwd = process.cwd(),
): string {
  if (scope === "project") {
    return target === "cursor"
      ? join(cwd, ".cursor", "skills", "capture-kit")
      : join(cwd, ".claude", "skills", "capture-kit");
  }
  return target === "cursor"
    ? join(homedir(), ".cursor", "skills", "capture-kit")
    : join(homedir(), ".claude", "skills", "capture-kit");
}

export function installSkill(
  target: SkillTarget,
  scope: "global" | "project",
  cwd = process.cwd(),
): { dest: string; bytes: number } {
  const src = bundledSkillPath(target);
  if (!existsSync(src)) {
    throw new Error(`Bundled skill missing: ${src}`);
  }
  const destDir = resolveInstallDir(target, scope, cwd);
  mkdirSync(destDir, { recursive: true });
  const dest = join(destDir, "SKILL.md");
  const body = readFileSync(src, "utf8");
  writeFileSync(dest, body, "utf8");
  return { dest, bytes: Buffer.byteLength(body) };
}

export function installSkills(
  targets: SkillTarget[],
  scope: "global" | "project",
  cwd = process.cwd(),
): { dest: string; target: SkillTarget }[] {
  return targets.map((target) => {
    const { dest } = installSkill(target, scope, cwd);
    return { dest, target };
  });
}
