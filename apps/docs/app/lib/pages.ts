import { type Entry, entries } from "./catalog";
import { frameworks } from "./frameworks";

export interface Page {
	title: string;
	href: string;
	description: string;
	/** The title for search engines. The page title is used when this is omitted. */
	searchTitle?: string;
	/** The description for search engines. The page description is used when this is omitted. */
	summary?: string;
}

export const guides: Page[] = [
	{
		title: "Introduction",
		href: "/docs",
		description: "The purpose of Umba and the principles its components follow.",
		searchTitle: "A React component library for Tailwind CSS",
		summary:
			"Umba provides accessible React components built with Base UI and Tailwind CSS. Each component is a single import, and its source code can be copied into a project.",
	},
	{
		title: "Installation",
		href: "/docs/installation",
		description: "Add a single component to an existing project, start a new one, or install the whole package.",
		searchTitle: "Add React components to an existing project",
		summary:
			"Add a single React component to an existing project with one command. Umba works with Vite, Next.js and React Router, and can also be installed as a package.",
	},
	{
		title: "Theming",
		href: "/docs/theming",
		description: "Change the colours, corners and fonts used by every component.",
		searchTitle: "Theme editor and Tailwind CSS colours",
		summary:
			"Choose from every Tailwind CSS colour and shade, nine sets of greys and five corner sizes. Preview the theme on real components, then copy it into a project.",
	},
	{
		title: "Foundations",
		href: "/docs/foundations",
		description: "The logo, colours, typography, corners and shadows used by Umba.",
		searchTitle: "Colours, typography and shadows",
		summary: "The logo, colour roles, text styles, corner sizes and shadows shared by every Umba component, in the light and dark themes.",
	},
	{
		title: "CLI",
		href: "/docs/cli",
		description: "Copy component source code into a project with the command line tool.",
		searchTitle: "Command line tool for React components",
		summary:
			"Copy the source code of a React component into a project with one command. The tool imports the theme, installs the required packages and keeps existing files.",
	},
	{
		title: "AI assistants",
		href: "/docs/ai",
		description: "Let Claude Code, Cursor and other AI tools find, read and add components.",
		searchTitle: "MCP server for React components",
		summary:
			"Connect Claude Code, Cursor or VS Code to the Umba MCP server. The assistant can search React components, read their props and examples, and add them to a project.",
	},
	{
		title: "Typeset",
		href: "/docs/typeset",
		description: "Style plain HTML and rendered Markdown.",
		searchTitle: "Typography styles for Markdown and HTML",
		summary: "Style rendered Markdown and plain HTML with one class. Typeset covers headings, lists, tables, code and quotations in the light and dark themes.",
	},
	{
		title: "Changelog",
		href: "/docs/changelog",
		description: "Changes to Umba, with the most recent first.",
		summary: "New components, themes and other changes to the Umba React component library, with the most recent release first.",
	},
];

export const setupGuides: Page[] = [
	...frameworks.map(({ title, href, description }) => ({
		title,
		href,
		description,
		searchTitle: `Install React components with ${title}`,
		summary: `Add Umba components to an existing ${title} project, or start a new one. Includes the Tailwind CSS setup, the theme, dark mode and complete code examples.`,
	})),
	{
		title: "Manual installation",
		href: "/docs/installation/manual",
		description: "Copy the files yourself, without the command line tool.",
		searchTitle: "Install React components manually",
		summary: "Copy Umba components into a React project by hand. Includes the packages, shared files, theme and stylesheet needed before adding a component.",
	},
];

export const textAddressOf = (href: string) => `${href}.md`;

export const componentsPage: Page = {
	title: "Components",
	href: "/components",
	description: "All components, grouped by purpose.",
	searchTitle: "React components for Tailwind CSS",
	summary: `Browse ${entries.length} documented React component pages for Tailwind CSS, including forms, data tables, charts, dialogs and navigation, with examples and source code.`,
};

export const examplesPage: Page = {
	title: "Example pages",
	href: "/examples",
	description: "Complete pages built with Umba, with their source code.",
	searchTitle: "React and Tailwind CSS page examples",
	summary: "Complete React pages with source code, including sign in, a data table, settings, checkout, an invoice and a CSV import, built with Tailwind CSS.",
};

export const pageOfEntry = ({ slug, title, description }: Entry): Page => ({
	title,
	description,
	href: `/components/${slug}`,
	searchTitle: `React ${title} component for Tailwind CSS`,
	summary: `${description} A React component for Tailwind CSS with examples, props and source code.`,
});

export const pages: Page[] = [
	...guides.flatMap((guide) => (guide.href === "/docs/installation" ? [guide, ...setupGuides] : [guide])),
	examplesPage,
	componentsPage,
	...entries.map(pageOfEntry),
];

export function neighboursOf(href: string): { previous?: Page; next?: Page } {
	const position = pages.findIndex((page) => page.href === href);
	return { previous: pages[position - 1], next: pages[position + 1] };
}

export function guideAt(href: string): Page {
	const guide = pages.find((page) => page.href === href);

	if (!guide) {
		throw new Error(`There is no guide at ${href}.`);
	}

	return guide;
}
