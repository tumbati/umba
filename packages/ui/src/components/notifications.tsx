"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import { Bell, BellOff } from "lucide-react";
import { cloneElement, type ReactElement, type ReactNode, useState } from "react";
import { Button, IconButton } from "./button";
import { cn } from "./cn";
import { EmptyState } from "./empty-state";
import { Popover } from "./popover";
import { SkeletonText } from "./skeleton";

export interface Notification {
	id: string;
	title: ReactNode;
	description?: ReactNode;
	time?: ReactNode;
	/** An icon or an avatar. */
	icon?: ReactNode;
	unread?: boolean;
	/** The link this notification follows, such as a router link. */
	render?: ReactElement<Record<string, unknown>>;
}

export function Notifications({
	items,
	open,
	onOpenChange,
	onSelect,
	onReadAll,
	loading = false,
	empty = "No notifications",
	footer,
	className,
}: {
	items: readonly Notification[];
	open?: boolean;
	onOpenChange?: (open: boolean) => void;
	onSelect?: (item: Notification) => void;
	onReadAll?: () => void;
	loading?: boolean;
	empty?: ReactNode;
	/** Displayed below the list, such as a link to all notifications. */
	footer?: ReactNode;
	className?: string;
}) {
	const [ownOpen, setOwnOpen] = useState(false);
	const unread = items.filter((item) => item.unread).length;

	function change(next: boolean) {
		setOwnOpen(next);
		onOpenChange?.(next);
	}

	return (
		<Popover
			align="end"
			open={open ?? ownOpen}
			onOpenChange={change}
			className="flex w-96 flex-col overflow-hidden p-0"
			trigger={
				<IconButton label={unread > 0 ? `Notifications, ${unread} unread` : "Notifications"} className={className}>
					<Bell aria-hidden="true" />
					{unread > 0 ? (
						<span
							aria-hidden="true"
							className="absolute bottom-1/2 left-1/2 flex h-4 min-w-4 items-center justify-center rounded-full bg-selected px-1 text-[0.625rem] leading-none font-semibold text-selected-foreground tabular-nums ring-2 ring-background"
						>
							{unread > 99 ? "99+" : unread}
						</span>
					) : null}
				</IconButton>
			}
		>
			<div className="flex min-h-12 shrink-0 items-center justify-between gap-3 border-b px-4">
				<PopoverPrimitive.Title className="text-sm font-semibold tracking-tight">Notifications</PopoverPrimitive.Title>
				{onReadAll && unread > 0 ? (
					<Button size="sm" variant="ghost" className="-mr-2" onClick={onReadAll}>
						Mark all as read
					</Button>
				) : null}
			</div>
			{loading ? (
				<div className="p-4">
					<SkeletonText label="Loading notifications" />
				</div>
			) : items.length === 0 ? (
				<EmptyState icon={<BellOff aria-hidden="true" />} title={empty} className="py-10" />
			) : (
				<ul className="max-h-96 min-h-0 divide-y overflow-y-auto overscroll-contain">
					{items.map((item) => (
						<li key={item.id}>
							<Row
								item={item}
								onPress={() => {
									onSelect?.(item);
									change(false);
								}}
							/>
						</li>
					))}
				</ul>
			)}
			{footer ? <div className="shrink-0 border-t bg-surface px-4 py-2.5 text-ui">{footer}</div> : null}
		</Popover>
	);
}

function Row({ item, onPress }: { item: Notification; onPress: () => void }) {
	return cloneElement(
		item.render ?? <button type="button" />,
		{
			onClick: onPress,
			className:
				"flex w-full items-start gap-3 px-4 py-3 text-left text-ui outline-none transition-colors hover:bg-accent focus-visible:bg-accent",
		},
		item.icon ? (
			<span className="mt-0.5 flex shrink-0 text-muted-foreground [&_svg:not([class*='size-'])]:size-4">{item.icon}</span>
		) : null,
		<span className="grid min-w-0 flex-1 gap-0.5">
			<span className={cn(item.unread && "font-medium")}>{item.title}</span>
			{item.description ? <span className="text-pretty text-muted-foreground">{item.description}</span> : null}
			{item.time ? <span className="text-xs text-muted-foreground">{item.time}</span> : null}
		</span>,
		item.unread ? (
			<span className="mt-1.5 size-2 shrink-0 rounded-full bg-selected">
				<span className="sr-only">Unread</span>
			</span>
		) : null,
	);
}
