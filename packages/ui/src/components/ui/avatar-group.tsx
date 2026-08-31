import type * as React from "react";
import { Children } from "react";

import { cn } from "../../lib/utils";
import { Avatar, AvatarFallback } from "./avatar";

function AvatarGroup({
	className,
	children,
	max,
	...props
}: React.ComponentProps<"div"> & { max?: number }) {
	const items = Children.toArray(children);
	const visible = max ? items.slice(0, max) : items;
	const overflow = max ? items.length - visible.length : 0;

	return (
		<div
			data-slot="avatar-group"
			className={cn(
				"flex items-center -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background",
				className,
			)}
			{...props}
		>
			{visible}
			{overflow > 0 && (
				<Avatar data-slot="avatar">
					<AvatarFallback>+{overflow}</AvatarFallback>
				</Avatar>
			)}
		</div>
	);
}

export { AvatarGroup };
