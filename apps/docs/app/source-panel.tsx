import { CodeBlock } from "@tumbati/umba-ui";
import { ChevronRight } from "lucide-react";
import type { Snippet } from "./lib/source.server";

export function SourcePanel({ code, html }: Snippet) {
	return (
		<details className="group rounded-b-xl border-t bg-card">
			<summary className="flex h-11 cursor-pointer list-none items-center gap-2 rounded-b-xl px-4 text-ui text-muted-foreground transition-colors select-none hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
				<ChevronRight aria-hidden="true" className="size-3.5 transition-transform duration-150 group-open:rotate-90" />
				<span className="group-open:hidden">Show code</span>
				<span className="hidden group-open:inline">Hide code</span>
			</summary>
			<CodeBlock code={code} className="max-h-120 overflow-auto rounded-t-none border-t shadow-none">
				<code dangerouslySetInnerHTML={{ __html: html }} />
			</CodeBlock>
		</details>
	);
}
