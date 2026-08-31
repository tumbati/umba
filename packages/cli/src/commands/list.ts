import pc from "picocolors";
import { loadIndex } from "../lib/registry.js";

const GROUP_LABELS: Record<string, string> = {
	"registry:ui": "Components",
	"registry:lib": "Lib helpers",
	"registry:hook": "Hooks",
};

export function list(): void {
	const items = loadIndex();
	const groups = new Map<string, typeof items>();

	for (const item of items) {
		const group = groups.get(item.type) ?? [];
		group.push(item);
		groups.set(item.type, group);
	}

	for (const [type, label] of Object.entries(GROUP_LABELS)) {
		const group = groups.get(type);
		if (!group || group.length === 0) continue;
		console.log();
		console.log(pc.bold(label));
		for (const item of group) {
			console.log(`  ${pc.cyan(item.name)}${pc.dim(` — ${item.description}`)}`);
		}
	}
	console.log();
}
