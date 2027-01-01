import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import Turndown from "turndown";
import { gfm } from "turndown-plugin-gfm";
import { pageOfEntry, pages, textAddressOf } from "./app/lib/pages";
import { entries } from "./app/lib/catalog";
import { frameworks } from "./app/lib/frameworks";
import { readReference } from "./app/lib/reference";

const converter = new Turndown({ headingStyle: "atx", codeBlockStyle: "fenced", bulletListMarker: "-" });
converter.use(gfm);
converter.remove(["script", "style", "nav", "button", "input", "img"]);
converter.addRule("visual", {
	filter: (node) =>
		node.nodeName === "svg" ||
		node.getAttribute("aria-hidden") === "true" ||
		node.hasAttribute("data-visual") ||
		["radiogroup", "tablist"].includes(node.getAttribute("role") ?? ""),
	replacement: () => "",
});
converter.addRule("term", { filter: "dt", replacement: (content) => `\n- \`${content.trim()}\`: ` });
converter.addRule("details", { filter: "dd", replacement: (content) => content.trim() });

const withLineBreaks = (html: string) => html.replace(/<pre[\s\S]*?<\/pre>/g, (block) => block.replace(/<br\s*\/?>/g, "\n"));
const contentOf = (html: string) => withLineBreaks(html.match(/<main[^>]*>([\s\S]*)<\/main>/)?.[1] ?? "");

export async function writeTextPages(folder: string) {
	const { components, frameworks: setups } = readReference();
	const described = new Map([
		...entries.map((entry, index) => [pageOfEntry(entry).href, components[index]?.text] as const),
		...frameworks.map(({ href }, index) => [href, setups[index]?.text] as const),
	]);

	for (const { href } of pages) {
		const text = described.get(href) ?? `${converter.turndown(contentOf(await readFile(path.join(folder, href, "index.html"), "utf8")))}\n`;
		const target = path.join(folder, textAddressOf(href));
		await mkdir(path.dirname(target), { recursive: true });
		await writeFile(target, text);
	}
}
