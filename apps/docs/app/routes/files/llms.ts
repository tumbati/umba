import { catalog } from "~/lib/catalog";
import { componentsPage, examplesPage, guides, type Page, pageOfEntry, setupGuides } from "~/lib/pages";
import { addressOf, siteName } from "~/lib/site";

const section = (title: string, pages: Page[]) =>
	[`## ${title}`, "", ...pages.map(({ title: name, href, description }) => `- [${name}](${addressOf(href)}): ${description}`)].join("\n");

export const loader = () =>
	new Response(
		[
			`# ${siteName}`,
			"> Accessible React components for Tailwind CSS. Copy a single component into a project with `npx @tumbati/umba add button`, or install the `@tumbati/umba-ui` package.",
			section("Guides", [...guides, ...setupGuides, componentsPage, examplesPage]),
			...catalog.map(({ label, entries }) => section(label, entries.map(pageOfEntry))),
		].join("\n\n") + "\n",
		{ headers: { "Content-Type": "text/plain; charset=utf-8" } },
	);
