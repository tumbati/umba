import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

export type PackageManager = "pnpm" | "yarn" | "bun" | "npm";

export function detectPackageManager(cwd: string): PackageManager {
	if (existsSync(path.join(cwd, "pnpm-lock.yaml"))) return "pnpm";
	if (existsSync(path.join(cwd, "yarn.lock"))) return "yarn";
	if (existsSync(path.join(cwd, "bun.lockb")) || existsSync(path.join(cwd, "bun.lock"))) return "bun";
	return "npm";
}

export function installCommand(pm: PackageManager, packages: string[], dev = false): string {
	const list = packages.join(" ");
	switch (pm) {
		case "pnpm":
			return `pnpm add ${dev ? "-D " : ""}${list}`;
		case "yarn":
			return `yarn add ${dev ? "-D " : ""}${list}`;
		case "bun":
			return `bun add ${dev ? "-d " : ""}${list}`;
		default:
			return `npm install ${dev ? "-D " : ""}${list}`;
	}
}

export function readTargetPackageJson(cwd: string): { dependencies: Record<string, string>; devDependencies: Record<string, string> } {
	const file = path.join(cwd, "package.json");
	if (!existsSync(file)) return { dependencies: {}, devDependencies: {} };
	const pkg = JSON.parse(readFileSync(file, "utf8"));
	return { dependencies: pkg.dependencies ?? {}, devDependencies: pkg.devDependencies ?? {} };
}
