import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";
import { panelClass } from "./styles";

export function Stat({
	label,
	value,
	icon,
	change,
	goodWhen = "up",
	note,
	children,
	className,
}: {
	label: ReactNode;
	value: ReactNode;
	icon?: ReactNode;
	/** The change from the previous period as a fraction. A value of 0.12 is shown as 12%. */
	change?: number;
	goodWhen?: "up" | "down";
	note?: ReactNode;
	/** Drawn under the figures, such as a sparkline. */
	children?: ReactNode;
	className?: string;
}) {
	return (
		<div className={cn("grid content-start gap-1 p-4", className)}>
			<div className="flex items-center justify-between gap-2 text-ui text-muted-foreground [&_svg:not([class*='size-'])]:size-4">
				{label}
				{icon}
			</div>
			<div className="flex flex-wrap items-baseline gap-x-2.5">
				<span className="text-2xl font-semibold tracking-tight">{value}</span>
				{change === undefined ? null : <Change value={change} goodWhen={goodWhen} />}
			</div>
			{note ? <p className="text-xs text-muted-foreground">{note}</p> : null}
			{children}
		</div>
	);
}

function Change({ value, goodWhen }: { value: number; goodWhen: "up" | "down" }) {
	const good = value > 0 === (goodWhen === "up");
	const Icon = value < 0 ? ArrowDownRight : ArrowUpRight;

	return (
		<span
			className={cn(
				"inline-flex items-center gap-0.5 text-ui font-medium tabular-nums",
				value === 0 ? "text-muted-foreground" : good ? "text-success" : "text-destructive",
			)}
		>
			{value === 0 ? null : <Icon aria-hidden="true" className="size-3.5" />}
			<span className="sr-only">{value === 0 ? "No change" : value < 0 ? "Down" : "Up"}</span>
			{Math.abs(value).toLocaleString(undefined, { style: "percent", maximumFractionDigits: 1 })}
		</span>
	);
}

export function StatGroup({ className, ...props }: ComponentProps<"div">) {
	return (
		<div className={cn(panelClass, "overflow-hidden rounded-xl", className)}>
			<div
				className="-m-px grid grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))] *:border-t *:border-l"
				{...props}
			/>
		</div>
	);
}
