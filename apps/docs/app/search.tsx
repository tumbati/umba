import { Button, CommandPalette, Kbd } from "@tumbati/umba-ui";
import { Search } from "lucide-react";
import { useNavigate } from "react-router";
import { catalog } from "./lib/catalog";
import { componentsPage, examplesPage, guides, setupGuides } from "./lib/pages";

const groups = [
	{ label: "Guides", items: [...guides, ...setupGuides, examplesPage, componentsPage] },
	...catalog.map(({ label, entries }) => ({
		label,
		items: entries.map(({ slug, title, description }) => ({ title, description, href: `/components/${slug}` })),
	})),
];

export function DocsSearch() {
	const navigate = useNavigate();

	return (
		<CommandPalette
			placeholder="Search the documentation"
			trigger={
				<Button size="sm" aria-keyshortcuts="Control+K Meta+K" className="font-normal text-muted-foreground sm:w-60 sm:justify-start">
					<Search aria-hidden="true" />
					<span className="max-sm:sr-only">Search</span>
					<Kbd className="-mr-1 ml-auto max-sm:hidden">Ctrl K</Kbd>
				</Button>
			}
			groups={groups.map(({ label, items }) => ({
				label,
				items: items.map(({ title, description, href }) => ({
					id: href,
					label: title,
					keywords: [description],
					onSelect: () => navigate(href),
				})),
			}))}
		/>
	);
}
