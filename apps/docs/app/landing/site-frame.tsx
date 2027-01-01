import { cn, IconButton, SideNav, Sheet, ThemePicker, ThemeSwitch } from "@tumbati/umba-ui";
import { Menu } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Link } from "react-router";
import { catalog } from "../lib/catalog";
import { componentsPage, examplesPage, guideAt, guides } from "../lib/pages";
import { GitHubLink } from "../github-link";
import { Logo } from "../logo";
import { gutter } from "../page";
import { DocsSearch } from "../search";
import { VersionLink } from "../version-link";

const main = [guideAt("/docs"), componentsPage, examplesPage, guideAt("/docs/theming"), guideAt("/docs/typeset"), guideAt("/docs/changelog")];

const linkClass =
	"rounded-sm text-ui text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function SiteFrame({ children }: { children: ReactNode }) {
	const [open, setOpen] = useState(false);

	return (
		<div className="mx-auto min-h-dvh max-w-[96rem] min-[96rem]:border-x">
			<a
				href="#main"
				className="sr-only z-70 rounded-lg bg-primary px-3 py-2 text-ui text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
			>
				Skip to content
			</a>
			<header className={cn("sticky top-0 z-20 flex h-14 items-center gap-6 border-b bg-background", gutter)}>
				<Sheet
					side="left"
					title={<Logo />}
					open={open}
					onOpenChange={setOpen}
					trigger={
						<IconButton label="Open navigation" className="-mr-4 -ml-2 xl:hidden">
							<Menu aria-hidden="true" />
						</IconButton>
					}
				>
					<SideNav
						sections={[{ items: main.map(({ title, href }) => ({ label: title, render: <Link to={href} /> })) }]}
						onNavigate={() => setOpen(false)}
					/>
				</Sheet>
				<Link to="/" aria-label="Umba home">
					<Logo />
				</Link>
				<nav aria-label="Main" className="flex gap-6 whitespace-nowrap max-xl:hidden">
					{main.map(({ title, href }) => (
						<Link key={href} to={href} prefetch="intent" className={linkClass}>
							{title}
						</Link>
					))}
				</nav>
				<div className="ml-auto flex items-center gap-3">
					<DocsSearch />
					<VersionLink />
					<div className="flex items-center gap-1.5">
						<GitHubLink />
						<ThemePicker />
						<div className="max-sm:hidden">
							<ThemeSwitch />
						</div>
					</div>
				</div>
			</header>
			<main id="main">{children}</main>
			<Footer />
		</div>
	);
}

const columns = [
	{ label: "Guides", links: [...guides, examplesPage].map(({ title, href }) => ({ title, href })) },
	...catalog.map(({ label, entries }) => ({
		label,
		links: entries.map(({ slug, title }) => ({ title, href: `/components/${slug}` })),
	})),
];

function Footer() {
	return (
		<footer className={cn("grid gap-12 border-t py-14", gutter)}>
			<div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 xl:grid-cols-8">
				{columns.map(({ label, links }) => (
					<nav key={label} aria-label={label} className="grid content-start gap-3">
						<p className="text-ui font-medium">{label}</p>
						<ul className="grid gap-2.5">
							{links.map(({ title, href }) => (
								<li key={href}>
									<Link to={href} className={linkClass}>
										{title}
									</Link>
								</li>
							))}
						</ul>
					</nav>
				))}
			</div>
			<div className="flex flex-wrap items-center justify-between gap-4 text-ui text-muted-foreground">
				<Logo />
				<div className="sm:hidden">
					<ThemeSwitch />
				</div>
				<p>An open source design system by Tumbati</p>
			</div>
		</footer>
	);
}
