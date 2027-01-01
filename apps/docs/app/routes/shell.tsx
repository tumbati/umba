import { AppShell, ThemePicker, ThemeSwitch } from "@tumbati/umba-ui";
import { Link, matchPath, Outlet, useLocation } from "react-router";
import { catalog } from "~/lib/catalog";
import { componentsPage, examplesPage, guides, setupGuides } from "~/lib/pages";
import { GitHubLink } from "~/github-link";
import { Logo } from "~/logo";
import { DocsSearch } from "~/search";

export default function Shell() {
	const { pathname } = useLocation();
	const item = (label: string, href: string) => ({
		label,
		render: <Link to={href} prefetch="intent" />,
		active: matchPath(href, pathname) !== null,
	});

	return (
		<AppShell
			flush
			navLabel="Documentation"
			className="mx-auto max-w-[96rem] min-[96rem]:border-x"
			brand={
				<Link to="/" aria-label="Umba home">
					<Logo />
				</Link>
			}
			nav={[
				{
					label: "Guides",
					items: [...guides, examplesPage, componentsPage].map(({ title, href }) => item(title, href)),
				},
				{ label: "Installation guides", items: setupGuides.map(({ title, href }) => item(title, href)) },
				...catalog.map(({ label, entries }) => ({
					label,
					items: entries.map(({ slug, title }) => item(title, `/components/${slug}`)),
				})),
			]}
			header={
				<>
					<DocsSearch />
					<div className="flex shrink-0 items-center gap-4">
						<code className="font-mono text-xs text-muted-foreground max-md:hidden">@tumbati/umba-ui</code>
						<div className="flex items-center gap-1.5">
							<GitHubLink />
							<ThemePicker />
							<ThemeSwitch />
						</div>
					</div>
				</>
			}
		>
			<Outlet />
		</AppShell>
	);
}
