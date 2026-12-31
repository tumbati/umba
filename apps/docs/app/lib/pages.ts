import { entries } from "./catalog";

export interface Page {
	title: string;
	href: string;
	description: string;
}

export const guides: Page[] = [
	{ title: "Introduction", href: "/docs", description: "What Umba is, and the ideas every component follows." },
	{ title: "Installation", href: "/docs/installation", description: "Add Umba to a new or existing React project." },
	{ title: "Theming", href: "/docs/theming", description: "Change the colours, corners and fonts of every component from one place." },
	{ title: "Foundations", href: "/docs/foundations", description: "The colours, type, corners and shadows that every component reads." },
	{ title: "CLI", href: "/docs/cli", description: "Copy a component into a project when it has to change." },
	{ title: "Typeset", href: "/docs/typeset", description: "Turn plain HTML and rendered markdown into comfortable reading." },
	{ title: "Changelog", href: "/docs/changelog", description: "What is new in Umba, with the latest first." },
];

export const componentsPage: Page = {
	title: "Components",
	href: "/components",
	description: "Every component, grouped by the job it does.",
};

export const pages: Page[] = [
	...guides,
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
