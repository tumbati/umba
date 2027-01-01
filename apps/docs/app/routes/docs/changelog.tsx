import { Badge, Button, Typeset } from "@tumbati/umba-ui";
import { DocsPage } from "~/docs-page";
import { guideAt } from "~/lib/pages";
import { releases } from "~/lib/releases.server";
import { metaFor, repositoryAddress } from "~/lib/site";
import type { Route } from "./+types/changelog";

const page = guideAt("/docs/changelog");

const packages = ["@tumbati/umba-ui", "@tumbati/umba"];

export const meta = () => metaFor(page);

export const loader = () => releases;

export default function Changelog({ loaderData }: Route.ComponentProps) {
	return (
		<DocsPage
			page={page}
			sections={loaderData.map(({ version, date, html }, index) => ({
				id: `version-${version.replaceAll(".", "-")}`,
				title: `Version ${version}`,
				body: (
					<div className="grid gap-6">
						<p className="flex items-center gap-3 text-ui text-muted-foreground">
							{index === 0 ? <Badge tone="brand">Latest</Badge> : null}
							{date}
						</p>
						<Typeset className="max-w-2xl" dangerouslySetInnerHTML={{ __html: html }} />
						<div className="flex flex-wrap gap-2">
							<Button size="sm" render={<a href={`${repositoryAddress}/releases/tag/v${version}`} />}>
								View release on GitHub
							</Button>
							{packages.map((name) => (
								<Button key={name} size="sm" render={<a href={`https://www.npmjs.com/package/${name}/v/${version}`} />}>
									{name}
								</Button>
							))}
						</div>
					</div>
				),
			}))}
		/>
	);
}
