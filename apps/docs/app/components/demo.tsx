import type * as React from "react";

export function Demo({
	title,
	description,
	children,
}: {
	title: string;
	description?: string;
	children: React.ReactNode;
}) {
	return (
		<div className="flex flex-col gap-8">
			<div>
				<h1 className="font-semibold text-2xl tracking-tight">{title}</h1>
				{description && <p className="mt-1 text-muted-foreground text-sm">{description}</p>}
			</div>
			{children}
		</div>
	);
}

export function DemoSection({
	label,
	children,
	className,
}: {
	label?: string;
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<section className="flex flex-col gap-3">
			{label && <h2 className="font-medium text-muted-foreground text-sm">{label}</h2>}
			<div
				className={
					className ?? "flex flex-wrap items-center gap-4 rounded-lg border border-border bg-card p-6"
				}
			>
				{children}
			</div>
		</section>
	);
}
