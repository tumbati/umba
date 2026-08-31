import type { LucideIcon } from "lucide-react";
import type * as React from "react";

import { cn } from "../../lib/utils";

function EmptyState({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="empty-state"
			className={cn(
				"flex flex-col items-center gap-1 rounded-lg border border-dashed border-border px-6 py-12 text-center",
				className,
			)}
			{...props}
		/>
	);
}

function EmptyStateIcon({ className, icon: Icon, ...props }: React.ComponentProps<"div"> & { icon: LucideIcon }) {
	return (
		<div
			data-slot="empty-state-icon"
			className={cn(
				"mb-3 flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground",
				className,
			)}
			{...props}
		>
			<Icon className="size-5" />
		</div>
	);
}

function EmptyStateTitle({ className, ...props }: React.ComponentProps<"h3">) {
	return <h3 data-slot="empty-state-title" className={cn("text-sm font-medium", className)} {...props} />;
}

function EmptyStateDescription({ className, ...props }: React.ComponentProps<"p">) {
	return (
		<p
			data-slot="empty-state-description"
			className={cn("mt-1 max-w-sm text-sm text-muted-foreground", className)}
			{...props}
		/>
	);
}

function EmptyStateActions({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div data-slot="empty-state-actions" className={cn("mt-4 flex items-center gap-2", className)} {...props} />
	);
}

export { EmptyState, EmptyStateActions, EmptyStateDescription, EmptyStateIcon, EmptyStateTitle };
