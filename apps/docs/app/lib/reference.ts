import { readFileSync } from "node:fs";
import path from "node:path";
import { accents, neutrals, primaries, radii, shades } from "@tumbati/umba-ui";
import { type ComponentApi, packageAddress, readApi, readImports } from "./api.server";
import { catalog, type Entry } from "./catalog";
import { type Code, examplesIn, headingOf } from "./example-source";
import { exampleFor, type Framework, frameworks } from "./frameworks";

export interface ComponentReference {
	slug: string;
	title: string;
	description: string;
	category: string;
	sources: string[];
	text: string;
}

export interface Reference {
	components: ComponentReference[];
	frameworks: { slug: string; title: string; text: string }[];
	theme: string;
}

const examplesFolder = path.resolve(process.cwd(), "../../apps/docs/app/examples");

const block = (lang: string, code: string) => `\`\`\`${lang}\n${code}\n\`\`\``;
const page = (...parts: string[]) => `${parts.filter(Boolean).join("\n\n")}\n`;

function propsOf({ name, props }: ComponentApi): string {
	const lines = props.map(({ name: prop, type, required, fallback, description }) =>
		[
			`- \`${prop}${required ? "" : "?"}: ${type}\``,
			...(fallback ? [`Default: \`${fallback}\`.`] : []),
			...(description ? [description] : []),
		].join(" "),
	);

	return page(`### ${name}`, lines.join("\n") || "No props of its own.").trim();
}

function describeComponent(entry: Entry): string {
	const examples = examplesIn(readFileSync(path.join(examplesFolder, `${entry.file}.tsx`), "utf8"), entry);
	const commands = `npx @tumbati/umba add ${entry.sources.join(" ")}`;

	return page(
		`# ${entry.title}`,
		entry.description,
		"## Installation",
		block("bash", commands),
		"## Usage",
		"Import the copied component. Change `@/components/ui` to match the folder of the project.",
		block("tsx", readImports(entry.sources, (source) => `@/components/ui/${source}`)),
		"Use this import instead when the project has the whole package.",
		block("tsx", readImports(entry.sources, packageAddress)),
		"## Examples",
		...examples.flatMap(({ name, code }) => [`### ${headingOf(name)}`, block("tsx", code)]),
		"## Props",
		...readApi(entry.sources).map(propsOf),
	);
}

const stepsOf = (steps: { title: string; code: Code }[]) => steps.flatMap(({ title, code: [lang, code] }) => [`\`${title}\``, block(lang, code)]);

function describeFramework(framework: Framework): string {
	const { title, description, create, created, tailwind, page: file, alias, theme } = framework;

	return page(
		`# ${title}`,
		description,
		"Umba requires React 19 and Tailwind CSS 4.2 or later. Run every command from the folder that contains `package.json`.",
		"## Start a new project",
		"Skip this step for an existing project.",
		block("bash", `npx ${create}`),
		created,
		"## Set up Tailwind CSS",
		"Skip this step if the main stylesheet already imports Tailwind CSS.",
		block("bash", `npm install ${tailwind.packages}`),
		...stepsOf(tailwind.steps),
		"## Add a component",
		"The command copies the component and the files it uses, imports the theme and installs the required packages.",
		block("bash", "npx @tumbati/umba add button"),
		`\`${file}\``,
		block("tsx", exampleFor(framework)),
		alias,
		"## Apply the saved theme and show messages",
		theme.text,
		"This step uses two more components.",
		block("bash", "npx @tumbati/umba add theme toast"),
		...stepsOf(theme.steps),
	);
}

const describeTheme = () =>
	page(
		"# Theme options",
		"Set these attributes on the `html` element, or on any component or section. They require the `themes.css` stylesheet, which the command line tool imports.",
		block("html", `<html data-accent="violet" data-neutral="slate" data-radius="large">`),
		[
			["data-accent", "The colour of selected items and focus", accents],
			["data-shade", "The shade of solid colour", shades],
			["data-neutral", "The greys of pages, panels and text", neutrals],
			["data-primary", "Primary buttons in black and white, or in the accent colour", primaries],
			["data-radius", "The corner size", radii],
		]
			.map(([name, text, values]) => `- \`${name}\`: ${text}. ${(values as readonly string[]).join(", ")}.`)
			.join("\n"),
		"Set `data-theme` to `light` or `dark` to fix the theme. It follows the device setting by default.",
		"Use the colour roles in class names, such as `bg-card`, `text-muted-foreground` and `border-border`. They change with the theme, so literal colours and `dark:` classes are not needed.",
	);

export const readReference = (): Reference => ({
	components: catalog.flatMap(({ label, entries }) =>
		entries.map((entry) => ({
			slug: entry.slug,
			title: entry.title,
			description: entry.description,
			category: label,
			sources: entry.sources,
			text: describeComponent(entry),
		})),
	),
	frameworks: frameworks.map((framework) => ({ slug: framework.slug, title: framework.title, text: describeFramework(framework) })),
	theme: describeTheme(),
});
