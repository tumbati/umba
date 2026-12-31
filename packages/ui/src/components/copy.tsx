"use client";

import { Check, Copy } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { type ButtonProps, IconButton } from "./button";
import { cn } from "./cn";

type CopyState = "idle" | "copied" | "failed";

const labels: Record<CopyState, string | null> = {
	idle: null,
	copied: "Copied",
	failed: "Unable to copy. Select the text and copy it manually.",
};

export function CopyButton({
	value,
	label = "Copy",
	size = "sm",
	...props
}: Omit<ButtonProps, "value" | "onClick"> & { value: string; label?: string }) {
	const [state, setState] = useState<CopyState>("idle");

	useEffect(() => {
		if (state === "idle") {
			return;
		}

		const timer = setTimeout(() => setState("idle"), 1600);
		return () => clearTimeout(timer);
	}, [state]);

	async function copy() {
		try {
			await navigator.clipboard.writeText(value);
			setState("copied");
		} catch {
			setState("failed");
		}
	}

	return (
		<IconButton label={labels[state] ?? label} size={size} onClick={() => void copy()} {...props}>
			{state === "copied" ? (
				<Check aria-hidden="true" className="text-success" />
			) : (
				<Copy aria-hidden="true" />
			)}
			<span role="status" className="sr-only">
				{labels[state]}
			</span>
		</IconButton>
	);
}

export function CopyField({ value, label, className }: { value: string; label: string; className?: string }) {
	return (
		<div
			className={cn("flex h-9 items-center gap-2 rounded-lg bg-card pr-1 pl-3 font-mono text-ui shadow-raised", className)}
		>
			<span className="min-w-0 flex-1 truncate select-all">{value}</span>
			<CopyButton value={value} label={`Copy ${label}`} />
		</div>
	);
}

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
			<pre tabIndex={0} className="overflow-x-auto p-4 pr-12 font-mono text-ui leading-relaxed outline-none focus-visible:ring-3 focus-visible:ring-ring/30">
				{children ?? <code>{code}</code>}
			</pre>
		</div>
	);
}
