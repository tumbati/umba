import { readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CLI_ROOT = path.resolve(__dirname, "..");
const UI_SRC = path.resolve(CLI_ROOT, "../ui/src");
const UI_PKG_JSON = path.resolve(CLI_ROOT, "../ui/package.json");
const OUT_DIR = path.resolve(CLI_ROOT, "registry");

type ItemType = "registry:ui" | "registry:lib" | "registry:hook";

interface RegistryFile {
	path: string;
	target: string;
	type: ItemType;
	content: string;
}

interface RegistryItem {
	name: string;
	type: ItemType;
	description: string;
	dependencies: string[];
	registryDependencies: string[];
	files: RegistryFile[];
}

// The one real name collision in the source tree: components/ui/motion.tsx (an addable
// UI component) and lib/motion.ts (the shared motion-token helpers) are both "motion".
// Renaming the lib item's registry name avoids `tola add motion` being ambiguous.
const LIB_NAME_OVERRIDES: Record<string, string> = {
	motion: "motion-tokens",
};

const EXCLUDED_PACKAGES = new Set(["react", "react-dom", "next", "next-themes"]);

function toPackageName(specifier: string): string {
	const parts = specifier.split("/");
	if (specifier.startsWith("@")) return parts.slice(0, 2).join("/");
	return parts[0];
}

function extractImportSpecifiers(source: string): string[] {
	const specifiers: string[] = [];
	const importRe = /^\s*import\s+[^;]*?from\s+["']([^"']+)["']/gm;
	let match: RegExpExecArray | null;
	// biome-ignore lint: simple regex scan loop
	while ((match = importRe.exec(source))) {
		specifiers.push(match[1]);
	}
	return specifiers;
}

function describeComponent(name: string): string {
	const words = name.replace(/-/g, " ");
	return `Tola ${words} component.`;
}

function loadUiComponents(): RegistryItem[] {
	const dir = path.join(UI_SRC, "components/ui");
	const files = readdirSync(dir).filter((f) => f.endsWith(".tsx"));
	const items: RegistryItem[] = [];

	for (const file of files) {
		const name = file.replace(/\.tsx$/, "");
		const abs = path.join(dir, file);
		const content = readFileSync(abs, "utf8");
		const specifiers = extractImportSpecifiers(content);

		const dependencies = new Set<string>();
		const registryDependencies = new Set<string>();

		for (const spec of specifiers) {
			if (spec === "./flags-map") {
				// Not a separate registry item — its content is bundled directly into the `flag` item's
				// files below, the same way the flag SVGs are, since it's just per-country asset data.
			} else if (spec.startsWith("./")) {
				registryDependencies.add(spec.slice(2));
			} else if (spec.startsWith("../../lib/")) {
				const libName = spec.slice("../../lib/".length);
				registryDependencies.add(LIB_NAME_OVERRIDES[libName] ?? libName);
			} else if (spec.startsWith("../../hooks/")) {
				registryDependencies.add(spec.slice("../../hooks/".length));
			} else if (spec.startsWith(".") || spec.startsWith("..")) {
				throw new Error(`Unhandled relative import "${spec}" in ${file} — extend build-registry.ts`);
			} else {
				const pkg = toPackageName(spec);
				if (!EXCLUDED_PACKAGES.has(pkg)) dependencies.add(pkg);
			}
		}

		const files_: RegistryFile[] = [
			{
				path: `components/ui/${file}`,
				target: `components/ui/${file}`,
				type: "registry:ui",
				content,
			},
		];

		// flag.tsx and country-picker.tsx render per-country flag SVGs shipped alongside them.
		if (name === "flag" || name === "country-picker") {
			const flagsDir = path.join(UI_SRC, "components/flags");
			for (const svg of readdirSync(flagsDir).filter((f) => f.endsWith(".svg"))) {
				files_.push({
					path: `components/flags/${svg}`,
					target: `components/flags/${svg}`,
					type: "registry:ui",
					content: readFileSync(path.join(flagsDir, svg), "utf8"),
				});
			}
		}

		// flag.tsx statically imports every flag SVG through this generated map (so bundlers can
		// resolve each as a real asset) — ship it alongside flag.tsx, not as its own registry item.
		if (name === "flag") {
			const flagsMapPath = path.join(dir, "flags-map.ts");
			files_.push({
				path: "components/ui/flags-map.ts",
				target: "components/ui/flags-map.ts",
				type: "registry:ui",
				content: readFileSync(flagsMapPath, "utf8"),
			});
		}

		items.push({
			name,
			type: "registry:ui",
			description: describeComponent(name),
			dependencies: [...dependencies].sort(),
			registryDependencies: [...registryDependencies].sort(),
			files: files_,
		});
	}

	// theme-provider.tsx lives directly under components/, not components/ui/.
	const themeProviderPath = path.join(UI_SRC, "components/theme-provider.tsx");
	const themeProviderContent = readFileSync(themeProviderPath, "utf8");
	const themeSpecifiers = extractImportSpecifiers(themeProviderContent);
	const themeDeps = new Set<string>();
	for (const spec of themeSpecifiers) {
		if (!spec.startsWith(".")) {
			const pkg = toPackageName(spec);
			if (!EXCLUDED_PACKAGES.has(pkg)) themeDeps.add(pkg);
		}
	}
	items.push({
		name: "theme-provider",
		type: "registry:ui",
		description: "Tola theme provider (wraps next-themes) for light/dark mode.",
		dependencies: [...themeDeps].sort(),
		registryDependencies: [],
		files: [
			{
				path: "components/theme-provider.tsx",
				target: "components/theme-provider.tsx",
				type: "registry:ui",
				content: themeProviderContent,
			},
		],
	});

	return items;
}

function loadLibItems(): RegistryItem[] {
	const dir = path.join(UI_SRC, "lib");
	const files = readdirSync(dir).filter((f) => f.endsWith(".ts"));
	const items: RegistryItem[] = [];

	for (const file of files) {
		const rawName = file.replace(/\.ts$/, "");
		const name = LIB_NAME_OVERRIDES[rawName] ?? rawName;
		const abs = path.join(dir, file);
		const content = readFileSync(abs, "utf8");
		const specifiers = extractImportSpecifiers(content);

		const dependencies = new Set<string>();
		for (const spec of specifiers) {
			if (!spec.startsWith(".")) {
				const pkg = toPackageName(spec);
				if (!EXCLUDED_PACKAGES.has(pkg)) dependencies.add(pkg);
			}
		}

		items.push({
			name,
			type: "registry:lib",
			description: `Tola \`${rawName}\` shared library helper.`,
			dependencies: [...dependencies].sort(),
			registryDependencies: [],
			files: [
				{
					path: `lib/${file}`,
					target: `lib/${file}`,
					type: "registry:lib",
					content,
				},
			],
		});
	}

	return items;
}

function loadHookItems(): RegistryItem[] {
	const dir = path.join(UI_SRC, "hooks");
	const files = readdirSync(dir).filter((f) => f.endsWith(".ts"));
	const items: RegistryItem[] = [];

	for (const file of files) {
		const name = file.replace(/\.ts$/, "");
		const abs = path.join(dir, file);
		const content = readFileSync(abs, "utf8");
		const specifiers = extractImportSpecifiers(content);

		const dependencies = new Set<string>();
		for (const spec of specifiers) {
			if (!spec.startsWith(".")) {
				const pkg = toPackageName(spec);
				if (!EXCLUDED_PACKAGES.has(pkg)) dependencies.add(pkg);
			}
		}

		items.push({
			name,
			type: "registry:hook",
			description: `Tola \`${name}\` shared hook.`,
			dependencies: [...dependencies].sort(),
			registryDependencies: [],
			files: [
				{
					path: `hooks/${file}`,
					target: `hooks/${file}`,
					type: "registry:hook",
					content,
				},
			],
		});
	}

	return items;
}

function crossCheckDependencies(items: RegistryItem[]) {
	const declared: Record<string, string> = JSON.parse(readFileSync(UI_PKG_JSON, "utf8")).dependencies ?? {};
	const declaredNames = new Set(Object.keys(declared));
	const inferred = new Set<string>();
	for (const item of items) for (const dep of item.dependencies) inferred.add(dep);

	const missing = [...inferred].filter((d) => !declaredNames.has(d));
	if (missing.length > 0) {
		throw new Error(
			`Registry inferred dependencies not present in packages/ui/package.json: ${missing.join(", ")}`,
		);
	}
	console.log(`Cross-check OK — ${inferred.size} distinct npm packages inferred, all declared in packages/ui.`);
}

function main() {
	const items = [...loadUiComponents(), ...loadLibItems(), ...loadHookItems()];
	crossCheckDependencies(items);

	mkdirSync(OUT_DIR, { recursive: true });
	for (const item of items) {
		writeFileSync(path.join(OUT_DIR, `${item.name}.json`), `${JSON.stringify(item, null, "\t")}\n`);
	}

	const index = items
		.map(({ name, type, description, dependencies, registryDependencies }) => ({
			name,
			type,
			description,
			dependencies,
			registryDependencies,
		}))
		.sort((a, b) => a.type.localeCompare(b.type) || a.name.localeCompare(b.name));

	writeFileSync(path.join(OUT_DIR, "registry.json"), `${JSON.stringify({ items: index }, null, "\t")}\n`);

	// globals.css isn't a component — `tola init` copies it verbatim to seed every design token.
	const globalsCss = readFileSync(path.join(UI_SRC, "styles/globals.css"), "utf8");
	writeFileSync(path.join(OUT_DIR, "globals.css"), globalsCss);

	console.log(`Wrote ${items.length} registry items + globals.css to ${path.relative(CLI_ROOT, OUT_DIR)}/`);
}

main();
