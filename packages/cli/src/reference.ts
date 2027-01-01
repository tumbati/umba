import { readFileSync } from "node:fs";
import type { ComponentReference, Reference } from "../../../apps/docs/app/lib/reference";
import { componentNames, distributed } from "./source";

export type { ComponentReference };

const { components, frameworks, theme }: Reference = JSON.parse(readFileSync(distributed("reference.json"), "utf8"));

export { frameworks, theme };

const simplify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

export function findComponent(name: string): ComponentReference {
	const wanted = simplify(name);
	const found =
		components.find(({ slug, title }) => [slug, title].some((known) => simplify(known) === wanted)) ??
		components.find(({ sources }) => sources.some((source) => simplify(source) === wanted));

	if (!found) {
		throw new Error(`There is no component called ${name}. Use search_components to find one.`);
	}

	return found;
}

/** Accepts the name of a file or of a documented component, and returns the files to copy. */
export function filesFor(names: readonly string[]): string[] {
	const files = new Set(componentNames());
	return [...new Set(names.flatMap((name) => (files.has(name) ? [name] : findComponent(name).sources)))];
}

export function searchComponents(query: string): ComponentReference[] {
	const words = query.toLowerCase().split(/\s+/).filter(Boolean);
	const score = ({ slug, title, description, category, sources }: ComponentReference) => {
		const name = `${slug} ${title} ${sources.join(" ")}`.toLowerCase();
		const details = `${description} ${category}`.toLowerCase();
		return words.reduce((total, word) => total + (name.includes(word) ? 3 : details.includes(word) ? 1 : 0), 0);
	};

	return words.length === 0
		? components
		: components
				.map((component) => ({ component, points: score(component) }))
				.filter(({ points }) => points > 0)
				.sort((a, b) => b.points - a.points)
				.map(({ component }) => component);
}
