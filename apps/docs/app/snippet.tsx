import { CodeBlock, cn, SegmentedControl } from "@tumbati/umba-ui";
import { useState } from "react";
import type { Snippet } from "./lib/source.server";
import bunIcon from "./package-managers/bun.svg";
import npmIcon from "./package-managers/npm.svg";
import pnpmIcon from "./package-managers/pnpm.svg";
import yarnIcon from "./package-managers/yarn.svg";

export function SnippetBlock({ snippet, title, className }: { snippet: Snippet; title?: string; className?: string }) {
	return (
		<CodeBlock code={snippet.code} title={title} className={cn("not-typeset", className)}>
			<code dangerouslySetInnerHTML={{ __html: snippet.html }} />
		</CodeBlock>
	);
}

const managers = {
	pnpm: { icon: pnpmIcon, add: "pnpm add", run: "pnpm dlx" },
	npm: { icon: npmIcon, add: "npm install", run: "npx" },
	yarn: { icon: yarnIcon, add: "yarn add", run: "yarn dlx" },
	bun: { icon: bunIcon, add: "bun add", run: "bunx" },
};

type Manager = keyof typeof managers;

const choices = Object.entries(managers).map(([value, { icon }]) => ({
	value: value as Manager,
	label: value,
	icon: <img src={icon} alt="" width="14" height="14" className="size-3.5 object-contain" />,
}));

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
