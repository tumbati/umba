import { Button } from "@tumbati/umba-ui";
import { ExternalLink } from "lucide-react";
import { DocsPage } from "~/docs-page";
import { examplesPage } from "~/lib/pages";
import { metaFor } from "~/lib/site";
import { screens } from "~/lib/screens";
import { readScreen } from "~/lib/source.server";
import { SourcePanel } from "~/source-panel";
import type { Route } from "./+types/examples";

export const meta = () => metaFor(examplesPage);

export const loader = async () =>
	Promise.all(screens.map(async (screen) => ({ ...screen, source: await readScreen(screen.slug) })));

export default function Examples({ loaderData }: Route.ComponentProps) {
	return (
		<DocsPage
			page={examplesPage}
			sections={loaderData.map(({ slug, title, description, source }) => ({
				id: slug,
				title,
				description,
				body: (
					<div className="grid min-w-0 grid-cols-1 gap-4">
						<Button className="justify-self-start" render={<a href={`/examples/${slug}`} target="_blank" rel="noreferrer" />}>
							Open {title.toLowerCase()} page
							<ExternalLink aria-hidden="true" />
						</Button>
						<div className="min-w-0 rounded-xl shadow-raised">
							<div className="h-140 overflow-hidden rounded-t-xl">
								<iframe
									src={`/examples/${slug}`}
									title={`${title} page`}
									loading="lazy"
									className="size-full border-0 sm:h-[160%] sm:w-[160%] sm:origin-top-left sm:scale-[0.625]"
								/>
							</div>
							<SourcePanel {...source} />
						</div>
					</div>
				),
			}))}
		/>
	);
}
