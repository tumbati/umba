import { entries } from "./catalog";
import { screens } from "./screens";

export interface Page {
	title: string;
	href: string;
	description: string;
}

export const guides: Page[] = [
	{ title: "Introduction", href: "/docs", description: "The purpose of Umba and the principles its components follow." },
	{ title: "Installation", href: "/docs/installation", description: "Set up Umba in a new or existing React project." },
	{ title: "Theming", href: "/docs/theming", description: "Change the colours, corners and fonts used by every component." },
	{ title: "Foundations", href: "/docs/foundations", description: "The colours, typography, corners and shadows defined by the theme." },
	{ title: "CLI", href: "/docs/cli", description: "Copy component source code into a project with the command line tool." },
	{ title: "Typeset", href: "/docs/typeset", description: "Style plain HTML and rendered Markdown." },
	{ title: "Changelog", href: "/docs/changelog", description: "Changes to Umba, with the most recent first." },
];

export const componentsPage: Page = {
	title: "Components",
	href: "/components",
	description: "All components, grouped by purpose.",
};

export const examplesPage: Page = {
	title: "Example pages",
	href: "/examples",
	description: "Complete pages built with Umba, with their source code.",
};

export const screenPaths = screens.map(({ slug }) => `/examples/${slug}`);

export const pages: Page[] = [
	...guides,
	examplesPage,
	componentsPage,
	...entries.map(({ slug, title, description }) => ({ title, description, href: `/components/${slug}` })),
];

export function neighboursOf(href: string): { previous?: Page; next?: Page } {
	const position = pages.findIndex((page) => page.href === href);
	return { previous: pages[position - 1], next: pages[position + 1] };
}

export function guideAt(href: string): Page {
	const guide = guides.find((page) => page.href === href);

	if (!guide) {
		throw new Error(`There is no guide at ${href}.`);
	}

	return guide;
}

export const metaFor = ({ title, description }: Pick<Page, "title" | "description">) => [
	{ title: `${title} | Umba` },
	{ name: "description", content: description },
];
