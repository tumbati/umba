import { Button, Typeset } from "@tumbati/umba-ui";
import { DocsPage } from "~/docs-page";
import { guideAt } from "~/lib/pages";
import { metaFor } from "~/lib/site";
import { snippets } from "~/lib/source.server";
import { SnippetBlock } from "~/snippet";
import { TypesetStudio } from "~/typeset-studio";
import type { Route } from "./+types/typeset";

const page = guideAt("/docs/typeset");

export const meta = () => metaFor(page);

export const loader = () =>
	snippets({
		use: ["tsx", `import { Typeset } from "@tumbati/umba-ui";\n\n<Typeset>{article}</Typeset>`],
		html: ["tsx", `<Typeset dangerouslySetInnerHTML={{ __html: trustedHtml }} />`],
		sizes: ["tsx", `<Typeset size="sm">{message}</Typeset>\n<Typeset size="md">{guide}</Typeset>\n<Typeset size="lg">{article}</Typeset>`],
		preset: ["css", `.typeset-article {\n  --typeset-size: 1.0625rem;\n  --typeset-leading: 1.8;\n  --typeset-flow: 1.5;\n}`],
		presetUse: ["tsx", `<Typeset className="typeset-article max-w-prose">{article}</Typeset>`],
		optOut: ["tsx", `<Typeset>\n  <p>The estimate is shown below.</p>\n  <div className="not-typeset">\n    <Estimate />\n  </div>\n</Typeset>`],
	});

export default function TypesetGuide({ loaderData }: Route.ComponentProps) {
	return (
		<DocsPage
			page={page}
			sections={[
				{
					id: "try-it",
					title: "Typeset editor",
					description: "Adjust the size, leading and flow, then copy the CSS into your stylesheet.",
					body: <TypesetStudio />,
				},
				{
					id: "why",
					title: "Overview",
					body: (
						<Typeset className="max-w-2xl">
							<p>
								<code>Typeset</code> styles the headings, paragraphs, lists and tables produced by a Markdown renderer. It uses
								the same theme as the other components, in both light and dark.
							</p>
						</Typeset>
					),
				},
				{
					id: "use",
					title: "Usage",
					body: (
						<Typeset className="max-w-2xl">
							<p>Wrap elements, or the output of any Markdown renderer that returns React elements.</p>
							<SnippetBlock snippet={loaderData.use} />
							<p>
								HTML strings are also supported. React does not sanitise them, so only pass HTML that is trusted or already
								sanitised.
							</p>
							<SnippetBlock snippet={loaderData.html} />
						</Typeset>
					),
				},
				{
					id: "sizes",
					title: "Sizes",
					description: "Use small for messages and side panels, medium for guides, and large for long articles.",
					body: <SnippetBlock snippet={loaderData.sizes} />,
				},
				{
					id: "controls",
					title: "Spacing and size variables",
					body: (
						<Typeset className="max-w-2xl">
							<dl>
								<dt>Size</dt>
								<dd>The size of body text. Headings and code scale with it.</dd>
								<dt>Leading</dt>
								<dd>The height of each line.</dd>
								<dt>Flow</dt>
								<dd>The space between blocks, as a multiple of the text size.</dd>
							</dl>
							<p>Set these variables in a class to create a reusable preset. Define the class after the theme import.</p>
							<SnippetBlock snippet={loaderData.preset} title="app.css" />
							<SnippetBlock snippet={loaderData.presetUse} />
						</Typeset>
					),
				},
				{
					id: "opt-out",
					title: "Exclude content",
					body: (
						<Typeset className="max-w-2xl">
							<p>
								Add <code>not-typeset</code> to an element to exclude it and its content. Links with their own class are also
								excluded.
							</p>
							<SnippetBlock snippet={loaderData.optOut} />
							<Button render={<a href="#try-it" />}>Back to the typeset editor</Button>
						</Typeset>
					),
				},
			]}
		/>
	);
}
