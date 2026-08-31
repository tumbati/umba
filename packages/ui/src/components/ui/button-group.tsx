import type * as React from "react";
import { cn } from "../../lib/utils";

interface ButtonGroupProps extends React.ComponentProps<"div"> {
	orientation?: "horizontal" | "vertical";
}

/**
 * Groups buttons (or button-like links) into a connected segmented set.
 * Adjacent corners are squared so the buttons read as one control.
 * Use plain `<Button>` (or `<a className={buttonVariants(...)}>`) as children.
 */
function ButtonGroup({ className, orientation = "horizontal", ...props }: ButtonGroupProps) {
	return (
		<div
			role="group"
			data-slot="button-group"
			data-orientation={orientation}
			className={cn(
				"isolate inline-flex w-fit",
				orientation === "horizontal"
					? [
							"flex-row",
							// Strip inner borders to avoid double-borders between adjacent buttons.
							"[&>*:not(:first-child)]:-ml-px [&>*:not(:first-child)]:rounded-l-none",
							"[&>*:not(:last-child)]:rounded-r-none",
							// Bring focused button forward.
							"[&>*:focus-visible]:z-10",
						]
					: [
							"flex-col",
							"[&>*:not(:first-child)]:-mt-px [&>*:not(:first-child)]:rounded-t-none",
							"[&>*:not(:last-child)]:rounded-b-none",
							"[&>*:focus-visible]:z-10",
						],
				className,
			)}
			{...props}
		/>
	);
}

export { ButtonGroup };
