import { Link } from "react-router";
import type { Page } from "./lib/pages";

interface GridLink extends Page {
	icon?: string;
}

export function LinkGrid({ links }: { links: GridLink[] }) {
	return (
		<ul className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
			{links.map(({ title, description, href, icon }) => (
				<li key={href} className="relative flex gap-3.5 rounded-xl bg-card p-4 shadow-raised transition-colors hover:bg-surface">
					{icon && (
						<span className="grid size-9 shrink-0 place-items-center rounded-lg border bg-white">
							<img src={icon} alt="" width="20" height="20" className="size-5 object-contain" />
						</span>
					)}
					<div className="min-w-0">
						<Link
							to={href}
							prefetch="intent"
							className="text-sm font-semibold tracking-tight after:absolute after:inset-0 after:rounded-xl outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-ring"
						>
							{title}
						</Link>
						<p className="mt-1 text-ui text-pretty text-muted-foreground">{description}</p>
					</div>
				</li>
			))}
		</ul>
	);
}
