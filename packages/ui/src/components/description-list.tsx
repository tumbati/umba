import type { ReactNode } from "react";
import { cn } from "./cn";

export function DescriptionList({
	items,
	className,
}: {
	items: { label: string; value: ReactNode }[];
	className?: string;
}) {
	return (
		<dl className={cn("divide-y text-ui", className)}>
			{items.map(({ label, value }) => (
				<div key={label} className="grid gap-x-4 gap-y-0.5 py-2.5 first:pt-0 last:pb-0 sm:grid-cols-[minmax(8rem,1fr)_2fr]">
					<dt className="text-muted-foreground">{label}</dt>
					<dd className="min-w-0 break-words">{value ?? <span className="text-muted-foreground">Not provided</span>}</dd>
				</div>
			))}
		</dl>
	);
}
