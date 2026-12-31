import { CodeBlock, cn, SegmentedControl } from "@tumbati/umba-ui";
import { useState } from "react";
import type { Snippet } from "./lib/source.server";

export function SnippetBlock({ snippet, title, className }: { snippet: Snippet; title?: string; className?: string }) {
	return (
		<CodeBlock code={snippet.code} title={title} className={cn("not-typeset", className)}>
			<code dangerouslySetInnerHTML={{ __html: snippet.html }} />
		</CodeBlock>
	);
}

const managers = {
	pnpm: { add: "pnpm add", run: "pnpm dlx" },
	npm: { add: "npm install", run: "npx" },
	yarn: { add: "yarn add", run: "yarn dlx" },
	bun: { add: "bun add", run: "bunx" },
};

type Manager = keyof typeof managers;

const choices = Object.keys(managers).map((value) => ({ value: value as Manager, label: value }));

export function PackageCommand({ kind, children }: { kind: "add" | "run"; children: string }) {
	const [manager, setManager] = useState<Manager>("pnpm");

	return (
		<div className="not-typeset min-w-0 rounded-xl bg-surface shadow-raised">
			<div className="px-2 py-2">
				<SegmentedControl size="sm" label="Package manager" options={choices} value={manager} onValueChange={setManager} />
			</div>
			<CodeBlock code={`${managers[manager][kind]} ${children}`} />
		</div>
	);
}
