import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

export const CONFIG_FILE = "components.json";

export interface TolaConfig {
	$schema: string;
	componentsDir: string;
	libDir: string;
	hooksDir: string;
	cssPath: string;
}

export function configPath(cwd: string): string {
	return path.join(cwd, CONFIG_FILE);
}

export function readConfig(cwd: string): TolaConfig | null {
	const file = configPath(cwd);
	if (!existsSync(file)) return null;
	return JSON.parse(readFileSync(file, "utf8"));
}

export function writeConfig(cwd: string, config: TolaConfig): void {
	writeFileSync(configPath(cwd), `${JSON.stringify(config, null, "\t")}\n`);
}

export function defaultConfig(cwd: string): TolaConfig {
	const prefix = existsSync(path.join(cwd, "src")) ? "src/" : "";
	const cssPath = existsSync(path.join(cwd, `${prefix}app`))
		? `${prefix}app/globals.css`
		: `${prefix}styles/globals.css`;
	return {
		$schema: "https://tola.dev/schema.json",
		componentsDir: `${prefix}components/ui`,
		libDir: `${prefix}lib`,
		hooksDir: `${prefix}hooks`,
		cssPath,
	};
}

/** Map a registry file's canonical target (e.g. "components/ui/button.tsx") to a config-relative path. */
export function mapTarget(target: string, config: TolaConfig): string {
	if (target.startsWith("components/ui/")) {
		return path.join(config.componentsDir, target.slice("components/ui/".length));
	}
	if (target.startsWith("components/flags/")) {
		return path.join(path.dirname(config.componentsDir), "flags", target.slice("components/flags/".length));
	}
	if (target.startsWith("components/")) {
		return path.join(path.dirname(config.componentsDir), target.slice("components/".length));
	}
	if (target.startsWith("lib/")) {
		return path.join(config.libDir, target.slice("lib/".length));
	}
	if (target.startsWith("hooks/")) {
		return path.join(config.hooksDir, target.slice("hooks/".length));
	}
	return target;
}
