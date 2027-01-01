import { Link } from "react-router";
import type { Page } from "./lib/pages";

export function LinkGrid({ links }: { links: Page[] }) {
	return (
		<ul className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
			{links.map(({ title, description, href }) => (
				<li key={href} className="relative rounded-xl bg-card p-4 shadow-raised transition-colors hover:bg-surface">
					<Link
						to={href}
						prefetch="intent"
						className="text-sm font-semibold tracking-tight after:absolute after:inset-0 after:rounded-xl outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-ring"
					>
						{title}
					</Link>
					<p className="mt-1 text-ui text-pretty text-muted-foreground">{description}</p>
				</li>
			))}
		</ul>
	);
}
