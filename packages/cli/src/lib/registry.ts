import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export type ItemType = "registry:ui" | "registry:lib" | "registry:hook";

export interface RegistryFile {
	path: string;
	target: string;
	type: ItemType;
	content: string;
}

export interface RegistryItem {
	name: string;
	type: ItemType;
	description: string;
	dependencies: string[];
	registryDependencies: string[];
	files: RegistryFile[];
}

export interface RegistryIndexEntry {
	name: string;
	type: ItemType;
	description: string;
	dependencies: string[];
	registryDependencies: string[];
}

/**
 * Walk up from this module's own location looking for `registry/registry.json`. Distance from
 * this file to the package root differs between `tsx src/lib/registry.ts` (dev) and the single
 * bundled `dist/index.js` (prod, where every source file collapses into one), so a fixed
 * relative path (`../../registry`) is only correct in one of the two — searching upward is
 * correct in both.
 */
function findRegistryDir(startDir: string): string {
	let dir = startDir;
	for (let i = 0; i < 6; i++) {
		if (existsSync(path.join(dir, "registry", "registry.json"))) return path.join(dir, "registry");
		const parent = path.dirname(dir);
		if (parent === dir) break;
		dir = parent;
	}
	throw new Error("Could not locate the Tola registry. Run `pnpm build:registry` in packages/cli first.");
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const REGISTRY_DIR = findRegistryDir(__dirname);

let indexCache: RegistryIndexEntry[] | null = null;

export function loadIndex(): RegistryIndexEntry[] {
	if (indexCache) return indexCache;
	const raw = readFileSync(path.join(REGISTRY_DIR, "registry.json"), "utf8");
	indexCache = (JSON.parse(raw) as { items: RegistryIndexEntry[] }).items;
	return indexCache;
}

export function loadItem(name: string): RegistryItem {
	const file = path.join(REGISTRY_DIR, `${name}.json`);
	if (!existsSync(file)) {
		throw new Error(`Unknown Tola component "${name}". Run "tola list" to see everything available.`);
	}
	return JSON.parse(readFileSync(file, "utf8"));
}

export function loadGlobalsCss(): string {
	return readFileSync(path.join(REGISTRY_DIR, "globals.css"), "utf8");
}

/** Resolve requested component names plus every transitive registryDependency, deduped. */
export function resolveTree(names: string[]): RegistryItem[] {
	const resolved = new Map<string, RegistryItem>();
	const queue = [...names];
	while (queue.length > 0) {
		const name = queue.shift();
		if (!name || resolved.has(name)) continue;
		resolved.set(name, loadItem(name));
		const item = resolved.get(name);
		if (item) queue.push(...item.registryDependencies);
	}
	return [...resolved.values()];
}
