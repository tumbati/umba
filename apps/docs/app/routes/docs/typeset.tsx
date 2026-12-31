import { Button, Typeset } from "@tumbati/umba-ui";
import { DocsPage } from "~/docs-page";
import { guideAt, metaFor } from "~/lib/pages";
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
		sizes: ["tsx", `<Typeset size="sm">{message}</Typeset>\n<Typeset size="md">{guide}</Typeset>\n<Typeset size="lg">{story}</Typeset>`],
		preset: ["css", `.typeset-article {\n  --typeset-size: 1.0625rem;\n  --typeset-leading: 1.8;\n  --typeset-flow: 1.5;\n}`],
		presetUse: ["tsx", `<Typeset className="typeset-article max-w-prose">{article}</Typeset>`],
		optOut: ["tsx", `<Typeset>\n  <p>The estimate below is live.</p>\n  <div className="not-typeset">\n    <Estimate />\n  </div>\n</Typeset>`],
	});

export default function TypesetGuide({ loaderData }: Route.ComponentProps) {
	return (
		<DocsPage
			page={page}
			sections={[
				{
					id: "try-it",
					title: "Try it",
					description: "Three values set the whole page. Headings, lists, quotes and tables follow them.",
					body: <TypesetStudio />,
				},
				{
					id: "why",
					title: "Why it exists",
					body: (
						<Typeset className="max-w-2xl">
							<p>
								Markdown gives you headings, paragraphs and lists with no styles at all. Each project then styles them one by
								one, and the blog, the help pages and the chat all end up slightly different.
							</p>
							<p>
								Put that content inside <code>Typeset</code> and it is ready to read. It uses the same colours, corners and
								fonts as the rest of Umba, so dark mode needs no extra work. The guides on this site are set with it.
							</p>
						</Typeset>
					),
				},
				{
					id: "use",
					title: "Use it",
					body: (
						<Typeset className="max-w-2xl">
							<p>Wrap elements, or the output of any markdown renderer that returns React elements.</p>
							<SnippetBlock snippet={loaderData.use} />
							<p>
								It also accepts a string of HTML. React does not clean that string, so only pass HTML that you trust or that
								has already been sanitised.
							</p>
							<SnippetBlock snippet={loaderData.html} />
						</Typeset>
					),
				},
				{
					id: "sizes",
					title: "Sizes",
					description: "Small suits messages and side panels, medium suits guides, and large suits long stories.",
					body: <SnippetBlock snippet={loaderData.sizes} />,
				},
				{
					id: "controls",
					title: "The three controls",
					body: (
						<Typeset className="max-w-2xl">
							<dl>
								<dt>Size</dt>
								<dd>The size of the body text. Headings and code scale from it.</dd>
								<dt>Leading</dt>
								<dd>The height of each line. Longer lines need more of it.</dd>
								<dt>Flow</dt>
								<dd>The space between blocks, as a multiple of the size. Headings take more above and less below.</dd>
							</dl>
							<p>Set them in a class to make a preset for one kind of page. Place the class after the theme import.</p>
							<SnippetBlock snippet={loaderData.preset} title="app.css" />
							<SnippetBlock snippet={loaderData.presetUse} />
						</Typeset>
					),
				},
				{
					id: "opt-out",
					title: "Leave something alone",
					body: (
						<Typeset className="max-w-2xl">
							<p>
								Mark an element with <code>not-typeset</code> and nothing inside it is touched. Links that have their own
								class are also left alone, so a button works anywhere in the text.
							</p>
							<SnippetBlock snippet={loaderData.optOut} />
							<Button render={<a href="#try-it" />}>Back to the controls</Button>
						</Typeset>
					),
				},
			]}
		/>
	);
}
