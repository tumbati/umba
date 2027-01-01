import type { ReactNode } from "react";
import { cn } from "./cn";
import { CopyButton } from "./copy";

export function Code({ children, className }: { children: ReactNode; className?: string }) {
	return (
		<code className={cn("rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[0.875em]", className)}>{children}</code>
	);
}

export function CodeBlock({
	code,
	title,
	children,
	className,
}: {
	code: string;
	title?: ReactNode;
	/** Highlighted markup to draw in place of the plain code. */
	children?: ReactNode;
	className?: string;
}) {
	return (
		<div className={cn("relative min-w-0 rounded-xl bg-card shadow-raised", className)}>
			{title ? <div className="rounded-t-[inherit] border-b bg-surface px-4 py-2.5 text-ui text-muted-foreground">{title}</div> : null}
			<CopyButton value={code} label="Copy code" className={cn("absolute right-2 bg-card", title ? "top-1.5" : "top-2")} />
			<pre tabIndex={0} className="overflow-x-auto p-4 pr-12 font-mono text-ui leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
				{children ?? <code>{code}</code>}
			</pre>
		</div>
	);
}
