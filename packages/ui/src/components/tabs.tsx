"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cloneElement, type ReactElement, type ReactNode } from "react";
import { cn } from "./cn";
import { focusRing } from "./styles";

const barClass = "relative flex max-w-full gap-1 overflow-x-auto border-b [scrollbar-width:none]";
const tabClass = cn(
	"relative inline-flex h-10 shrink-0 items-center gap-2 rounded-t-md px-3 text-ui font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground",
	"data-active:text-foreground aria-[current=page]:text-foreground data-disabled:pointer-events-none data-disabled:opacity-50",
	"[&_svg:not([class*='size-'])]:size-4",
	focusRing,
	"focus-visible:-outline-offset-2",
);

interface TabFace {
	label: string;
	icon?: ReactNode;
	count?: number;
}

function Face({ icon, label, count }: TabFace) {
	return (
		<>
			{icon}
			{label}
			{count === undefined ? null : (
				<span className="rounded-full bg-muted px-1.5 text-xs text-muted-foreground tabular-nums">{count}</span>
			)}
		</>
	);
}

export interface Tab<Value extends string> extends TabFace {
	value: Value;
	disabled?: boolean;
	content: ReactNode;
}

export function Tabs<Value extends string>({
	tabs,
	value,
	defaultValue,
	onValueChange,
	keepMounted = false,
	className,
}: {
	tabs: readonly Tab<Value>[];
	value?: Value;
	defaultValue?: Value;
	onValueChange?: (value: Value) => void;
	/** Keeps hidden panels in the page, so fields inside them are still submitted. */
	keepMounted?: boolean;
	className?: string;
}) {
	return (
		<TabsPrimitive.Root
			value={value}
			defaultValue={defaultValue ?? tabs[0]?.value}
			onValueChange={(next) => onValueChange?.(next as Value)}
			className={cn("grid min-w-0 grid-cols-1 gap-6", className)}
		>
			<TabsPrimitive.List className={barClass}>
				{tabs.map((tab) => (
					<TabsPrimitive.Tab key={tab.value} value={tab.value} disabled={tab.disabled} className={tabClass}>
						<Face {...tab} />
					</TabsPrimitive.Tab>
				))}
				<TabsPrimitive.Indicator className="absolute bottom-0 left-0 h-0.5 w-(--active-tab-width) translate-x-(--active-tab-left) rounded-full bg-selected forced-color-adjust-none transition-[translate,width] duration-250 ease-soft" />
			</TabsPrimitive.List>
			{tabs.map((tab) => (
				<TabsPrimitive.Panel
					key={tab.value}
					value={tab.value}
					keepMounted={keepMounted}
					className={cn("min-w-0 rounded-lg", focusRing)}
				>
					{tab.content}
				</TabsPrimitive.Panel>
			))}
		</TabsPrimitive.Root>
	);
}

/** Tabs that navigate to separate pages through the link supplied by the application. */
export function LinkTabs({
	label,
	tabs,
	className,
}: {
	label: string;
	tabs: readonly (TabFace & { render: ReactElement<Record<string, unknown>>; active: boolean })[];
	className?: string;
}) {
	return (
		<nav aria-label={label} className={cn(barClass, className)}>
			{tabs.map(({ render, active, ...face }) =>
				cloneElement(
					render,
					{
						key: face.label,
						"aria-current": active ? "page" : undefined,
						className: cn(
							tabClass,
							active && "after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-selected",
						),
					},
					<Face {...face} />,
				),
			)}
		</nav>
	);
}
