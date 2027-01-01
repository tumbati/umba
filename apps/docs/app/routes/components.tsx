import { DocsPage } from "~/docs-page";
import { catalog } from "~/lib/catalog";
import { componentsPage } from "~/lib/pages";
import { metaFor } from "~/lib/site";
import { LinkGrid } from "~/link-grid";

export const meta = () => metaFor(componentsPage);

const sections = catalog.map(({ label, entries }) => ({
	id: label.toLowerCase().replaceAll(" ", "-"),
	title: label,
	body: <LinkGrid links={entries.map(({ slug, title, description }) => ({ title, description, href: `/components/${slug}` }))} />,
}));

export default function Components() {
	return <DocsPage page={componentsPage} sections={sections} />;
}
