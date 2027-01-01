"use client";

import { type KeyboardEvent, type PointerEvent, type ReactNode, useId, useState } from "react";
import { cn } from "./cn";
import { floatingSurface } from "./styles";

export type ChartColor = 1 | 2 | 3 | 4 | 5 | 6 | "rest";

export interface Series {
	key: string;
	label: string;
	color?: ChartColor;
}

export interface ChartPoint {
	label: string;
	values: Record<string, number | null>;
}

export interface Slice {
	label: string;
	value: number;
	color?: ChartColor;
}

type Format = (value: number) => string;

const plain: Format = (value) => value.toLocaleString();

function inkOf(color: ChartColor | undefined, index: number): string {
	return `var(--chart-${color ?? (index < 6 ? index + 1 : "rest")})`;
}

function ticksUpTo(max: number, min: number): number[] {
	const span = max - min || 1;
	const rough = span / 4;
	const power = 10 ** Math.floor(Math.log10(rough));
	const step = ([1, 2, 2.5, 5, 10].find((size) => size * power >= rough) ?? 10) * power;
	const first = Math.floor(min / step);
	const last = Math.ceil((max || step) / step);

	return Array.from({ length: last - first + 1 }, (_, index) => Number(((first + index) * step).toPrecision(12)));
}

export function ChartLegend({ items, className }: { items: { label: string; ink: string; note?: ReactNode }[]; className?: string }) {
	return (
		<ul className={cn("flex flex-wrap gap-x-4 gap-y-1.5 text-ui", className)}>
			{items.map(({ label, ink, note }) => (
				<li key={label} className="flex items-center gap-2">
					<span aria-hidden="true" className="size-2 shrink-0 rounded-[3px] forced-color-adjust-none" style={{ background: ink }} />
					<span className="text-muted-foreground">{label}</span>
					{note ? <span className="ml-auto tabular-nums">{note}</span> : null}
				</li>
			))}
		</ul>
	);
}

function DataForReaders({ label, head, rows }: { label: string; head: string[]; rows: string[][] }) {
	return (
		<table className="sr-only">
			<caption>{label}</caption>
			<thead>
				<tr>
					{head.map((name) => (
						<th key={name} scope="col">
							{name}
						</th>
					))}
				</tr>
			</thead>
			<tbody>
				{rows.map(([name, ...cells], index) => (
					<tr key={index}>
						<th scope="row">{name}</th>
						{cells.map((cell, at) => (
							<td key={at}>{cell}</td>
						))}
					</tr>
				))}
			</tbody>
		</table>
	);
}

/** Compares series over an ordered set of labels, on one axis. */
export function Chart({
	label,
	type = "line",
	data,
	series,
	stacked = false,
	height = 220,
	format = plain,
	className,
}: {
	label: string;
	type?: "line" | "area" | "bar";
	data: readonly ChartPoint[];
	series: readonly Series[];
	/** Puts the bars of one label on top of each other. */
	stacked?: boolean;
	height?: number;
	format?: Format;
	className?: string;
}) {
	const [active, setActive] = useState<number | null>(null);
	const inks = series.map((item, index) => inkOf(item.color, index));
	const bars = type === "bar";

	const totals = data.map((point) => {
		const values = series.map((item) => point.values[item.key] ?? 0);
		return bars && stacked ? [values.reduce((sum, value) => sum + value, 0)] : values;
	});
	const ticks = ticksUpTo(Math.max(0, ...totals.flat()), Math.min(0, ...totals.flat()));
	const floor = ticks[0] ?? 0;
	const ceiling = ticks.at(-1) ?? 1;
	const heightOf = (value: number) => ((value - floor) / (ceiling - floor)) * 100;
	const centreOf = (index: number) =>
		bars || data.length < 2 ? ((index + 0.5) / data.length) * 100 : (index / (data.length - 1)) * 100;

	const labelEvery = Math.max(1, Math.ceil(data.length / 6));
	const point = active === null ? undefined : data[active];

	function track(event: PointerEvent<HTMLDivElement>) {
		const box = event.currentTarget.getBoundingClientRect();
		const share = (event.clientX - box.left) / box.width;
		const index = bars ? Math.floor(share * data.length) : Math.round(share * (data.length - 1));
		setActive(Math.min(data.length - 1, Math.max(0, index)));
	}

	function step(event: KeyboardEvent) {
		const change = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;

		if (change !== 0) {
			event.preventDefault();
			setActive((current) => Math.min(data.length - 1, Math.max(0, (current ?? (change > 0 ? -1 : data.length)) + change)));
		}
	}

	return (
		<figure className={cn("grid min-w-0 grid-cols-1 gap-4", className)}>
			{series.length > 1 ? (
				<ChartLegend items={series.map((item, index) => ({ label: item.label, ink: inks[index] ?? "" }))} />
			) : null}
			<div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 text-xs text-muted-foreground tabular-nums">
				<div aria-hidden="true" className="relative" style={{ height }}>
					{ticks.map((tick) => (
						<span key={tick} className="absolute right-0 translate-y-1/2 leading-none" style={{ bottom: `${heightOf(tick)}%` }}>
							{format(tick)}
						</span>
					))}
					{ticks.map((tick) => (
						<span key={tick} className="invisible block h-0">
							{format(tick)}
						</span>
					))}
				</div>
				<div
					tabIndex={0}
					role="group"
					aria-label={`${label}. Use the left and right arrow keys to read each value.`}
					className="relative rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
					style={{ height }}
					onPointerMove={track}
					onPointerLeave={() => setActive(null)}
					onKeyDown={step}
					onBlur={() => setActive(null)}
				>
					{ticks.map((tick) => (
						<span
							key={tick}
							className={cn("absolute inset-x-0 h-px", tick === 0 ? "bg-border-strong" : "bg-border")}
							style={{ bottom: `${heightOf(tick)}%` }}
						/>
					))}
					{active !== null && !bars ? (
						<span className="absolute inset-y-0 w-px bg-border-strong" style={{ left: `${centreOf(active)}%` }} />
					) : null}
					{bars ? (
						<Bars {...{ data, series, inks, stacked, heightOf, active }} />
					) : (
						<Lines {...{ data, series, inks, heightOf, centreOf, active }} filled={type === "area"} />
					)}
					{point && active !== null ? (
						<div
							role="status"
							className={cn(
								floatingSurface,
								"pointer-events-none absolute top-0 z-10 grid min-w-36 gap-1.5 rounded-lg px-3 py-2 text-popover-foreground",
								centreOf(active) > 55 ? "-translate-x-[calc(100%+0.75rem)]" : "translate-x-3",
							)}
							style={{ left: `${centreOf(active)}%` }}
						>
							<span className="font-medium">{point.label}</span>
							{series.map((item, index) => {
								const value = point.values[item.key];

								return (
									<span key={item.key} className="flex items-center gap-2 whitespace-nowrap">
										<span className="size-2 rounded-[3px] forced-color-adjust-none" style={{ background: inks[index] }} />
										<span className="text-muted-foreground">{item.label}</span>
										<span className="ml-auto pl-3 font-medium">
											{value === null || value === undefined ? "No data" : format(value)}
										</span>
									</span>
								);
							})}
						</div>
					) : null}
				</div>
				<div aria-hidden="true" className="relative col-start-2 mt-2 h-4">
					{data.map((item, index) =>
						index % labelEvery === 0 ? (
							<span
								key={item.label}
								className={cn(
									"absolute whitespace-nowrap",
									!bars && index === 0 ? "" : !bars && index === data.length - 1 ? "-translate-x-full" : "-translate-x-1/2",
								)}
								style={{ left: `${centreOf(index)}%` }}
							>
								{item.label}
							</span>
						) : null,
					)}
				</div>
			</div>
			<DataForReaders
				label={label}
				head={["Label", ...series.map((item) => item.label)]}
				rows={data.map((item) => [
					item.label,
					...series.map(({ key }) => {
						const value = item.values[key];
						return value === null || value === undefined ? "No data" : format(value);
					}),
				])}
			/>
		</figure>
	);
}

interface MarksProps {
	data: readonly ChartPoint[];
	series: readonly Series[];
	inks: string[];
	heightOf: (value: number) => number;
	active: number | null;
}

function Bars({ data, series, inks, stacked, heightOf, active }: MarksProps & { stacked: boolean }) {
	const base = heightOf(0);

	return (
		<div className="absolute inset-0 flex">
			{data.map((point, at) => {
				let below = 0;

				return (
					<div
						key={point.label}
						className={cn(
							"relative flex flex-1 justify-center gap-0.5 transition-opacity",
							active !== null && active !== at && "opacity-45",
						)}
					>
						{series.map((item, index) => {
							const value = point.values[item.key] ?? 0;
							const from = stacked ? below : 0;
							below += value;
							const low = Math.min(heightOf(from), heightOf(from + value));
							const size = Math.abs(heightOf(from + value) - heightOf(from));
							const raised = stacked && from > 0;

							return (
								<span
									key={item.key}
									className={cn(
										"w-[70%] max-w-6 forced-color-adjust-none",
										stacked ? "absolute" : "relative",
										value < 0 ? "rounded-b-sm" : (!stacked || index === series.length - 1) && "rounded-t-sm",
									)}
									style={{
										background: inks[index],
										bottom: raised ? `calc(${low}% + 2px)` : `${value < 0 ? low : stacked ? low : base}%`,
										height: raised ? `max(0px, calc(${size}% - 2px))` : `${size}%`,
										alignSelf: "flex-end",
										marginBottom: 0,
									}}
								/>
							);
						})}
					</div>
				);
			})}
		</div>
	);
}

function Lines({
	data,
	series,
	inks,
	heightOf,
	centreOf,
	active,
	filled,
}: MarksProps & { centreOf: (index: number) => number; filled: boolean }) {
	const runsOf = (key: string) => {
		const runs: [number, number][][] = [[]];

		data.forEach((point, index) => {
			const value = point.values[key];

			if (value === null || value === undefined) {
				runs.push([]);
			} else {
				runs.at(-1)?.push([centreOf(index), 100 - heightOf(value)]);
			}
		});

		return runs.filter((run) => run.length > 0);
	};
	const base = 100 - heightOf(0);

	return (
		<>
			<svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
				{series.map((item, index) =>
					runsOf(item.key).map((run) => {
						const path = `M${run.map(([x, y]) => `${x},${y}`).join("L")}`;

						return (
							<g key={`${item.key}-${run[0]?.[0]}`}>
								{filled ? (
									<path d={`${path}L${run.at(-1)?.[0]},${base}L${run[0]?.[0]},${base}Z`} fill={inks[index]} opacity={0.1} />
								) : null}
								<path
									d={path}
									fill="none"
									stroke={inks[index]}
									strokeWidth={2}
									strokeLinejoin="round"
									strokeLinecap="round"
									vectorEffect="non-scaling-stroke"
								/>
							</g>
						);
					}),
				)}
			</svg>
			{active === null
				? null
				: series.map((item, index) => {
						const value = data[active]?.values[item.key];

						return value === null || value === undefined ? null : (
							<span
								key={item.key}
								className="absolute size-2.5 -translate-x-1/2 translate-y-1/2 rounded-full ring-2 ring-card forced-color-adjust-none"
								style={{ background: inks[index], left: `${centreOf(active)}%`, bottom: `${heightOf(value)}%` }}
							/>
						);
					})}
		</>
	);
}

/** A small line without axes, drawn beside the figure it explains. */
export function Sparkline({ label, values, color = 1, className }: { label: string; values: readonly number[]; color?: ChartColor; className?: string }) {
	const low = Math.min(...values);
	const span = Math.max(...values) - low || 1;
	const points = values.map((value, index) => `${(index / Math.max(1, values.length - 1)) * 100},${100 - ((value - low) / span) * 100}`);

	return (
		<svg
			role="img"
			aria-label={label}
			viewBox="0 0 100 100"
			preserveAspectRatio="none"
			className={cn("h-8 w-full overflow-visible", className)}
		>
			<polyline
				points={points.join(" ")}
				fill="none"
				stroke={inkOf(color, 0)}
				strokeWidth={2}
				strokeLinejoin="round"
				strokeLinecap="round"
				vectorEffect="non-scaling-stroke"
			/>
		</svg>
	);
}

function describe(label: string, slices: readonly Slice[], format: Format): string {
	return `${label}. ${slices.map((slice) => `${slice.label} ${format(slice.value)}`).join(", ")}`;
}

const percent = (value: number, total: number) =>
	(total === 0 ? 0 : value / total).toLocaleString(undefined, { style: "percent", maximumFractionDigits: 1 });

/** Parts of a whole in a single bar. */
export function ShareBar({
	label,
	slices,
	format = plain,
	legend = true,
	className,
}: {
	label: string;
	slices: readonly Slice[];
	format?: Format;
	legend?: boolean;
	className?: string;
}) {
	const total = slices.reduce((sum, slice) => sum + slice.value, 0);

	return (
		<div className={cn("grid gap-3", className)}>
			<div role="img" aria-label={describe(label, slices, format)} className="flex h-2.5 gap-0.5 overflow-hidden rounded-full bg-muted forced-color-adjust-none">
				{slices.map((slice, index) =>
					slice.value > 0 ? (
						<span
							key={slice.label}
							title={`${slice.label}, ${format(slice.value)} (${percent(slice.value, total)})`}
							className="min-w-1"
							style={{ background: inkOf(slice.color, index), flexGrow: slice.value }}
						/>
					) : null,
				)}
			</div>
			{legend ? <SliceLegend slices={slices} format={format} /> : null}
		</div>
	);
}

function SliceLegend({ slices, format, className }: { slices: readonly Slice[]; format: Format; className?: string }) {
	return (
		<ChartLegend
			className={className}
			items={slices.map((slice, index) => ({
				label: slice.label,
				ink: inkOf(slice.color, index),
				note: format(slice.value),
			}))}
		/>
	);
}

/** Parts of a whole in a ring, with the total in the middle. */
export function Donut({
	label,
	slices,
	format = plain,
	centre,
	size = 148,
	className,
}: {
	label: string;
	slices: readonly Slice[];
	format?: Format;
	centre?: { value: ReactNode; label: ReactNode };
	size?: number;
	className?: string;
}) {
	const id = useId();
	const [active, setActive] = useState<number | null>(null);
	const total = slices.reduce((sum, slice) => sum + slice.value, 0);
	const gap = slices.filter((slice) => slice.value > 0).length > 1 ? 0.8 : 0;
	const picked = active === null ? undefined : slices[active];
	let travelled = 0;

	return (
		<div className={cn("flex flex-wrap items-center gap-6", className)}>
			<div className="relative" style={{ width: size, height: size }}>
				<svg viewBox="0 0 42 42" role="img" aria-labelledby={id} className="size-full -rotate-90">
					<title id={id}>{describe(label, slices, format)}</title>
					<circle cx="21" cy="21" r="15.9155" fill="none" strokeWidth="5" className="stroke-muted" />
					{slices.map((slice, index) => {
						const share = total === 0 ? 0 : (slice.value / total) * 100;
						const start = travelled;
						travelled += share;

						return share > 0 ? (
							<circle
								key={slice.label}
								cx="21"
								cy="21"
								r="15.9155"
								fill="none"
								stroke={inkOf(slice.color, index)}
								strokeWidth="5"
								strokeDasharray={`${Math.max(share - gap, 0.4)} 100`}
								strokeDashoffset={-start}
								opacity={active === null || active === index ? 1 : 0.4}
								className="transition-opacity"
								onPointerEnter={() => setActive(index)}
								onPointerLeave={() => setActive(null)}
							/>
						) : null;
					})}
				</svg>
				<div className="pointer-events-none absolute inset-0 grid place-content-center text-center">
					<span className="text-xl font-semibold tracking-tight">
						{picked ? percent(picked.value, total) : (centre?.value ?? format(total))}
					</span>
					<span className="max-w-20 truncate text-xs text-muted-foreground">{picked?.label ?? centre?.label ?? "Total"}</span>
				</div>
			</div>
			<SliceLegend slices={slices} format={format} className="min-w-36 flex-1 flex-col" />
		</div>
	);
}
