import { cn } from "@tumbati/umba-ui";
import type { ReactNode } from "react";

export function TableFrame({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
	return (
		<div
			role="group"
			aria-label={label}
			tabIndex={0}
			className={cn("relative overflow-x-auto rounded-xl bg-card shadow-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring", className)}
		>
			{children}
		</div>
	);
}
