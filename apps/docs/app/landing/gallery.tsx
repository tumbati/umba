import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { Example } from "../example";
import { entries } from "../lib/catalog";

const shown: Record<string, string> = {
	button: "Icons",
	menu: "Default",
	"segmented-control": "Labels",
	input: "Affixes",
	select: "Multiple",
	checkbox: "SelectAll",
	"date-picker": "Default",
	slider: "Default",
	toasts: "Kinds",
	badge: "Tones",
	avatar: "Default",
	progress: "Meter",
};

const tiles = entries.filter(({ slug }) => slug in shown);

export function Gallery() {
	return (
		<section aria-label="Components" className="grid gap-px border-b bg-border sm:grid-cols-2 xl:grid-cols-3">
			{tiles.map(({ slug, title, file, name }) => (
				<article key={slug} className="flex min-h-72 min-w-0 flex-col bg-background p-5 max-sm:nth-[n+5]:hidden">
					<h2 className="text-sm text-muted-foreground">
						<Link
							to={`/components/${slug}`}
							prefetch="intent"
							className="group inline-flex items-center gap-1 rounded-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
						>
							{title}
							<ArrowUpRight
								aria-hidden="true"
								className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
							/>
						</Link>
					</h2>
					<div className="flex min-w-0 flex-1 flex-wrap content-center items-center justify-center gap-3 py-6">
						<Example file={file} group={name} name={shown[slug] ?? ""} />
					</div>
				</article>
			))}
		</section>
	);
}
