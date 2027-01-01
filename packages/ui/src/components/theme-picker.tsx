"use client";

import { Check, Palette, RotateCcw } from "lucide-react";
import { type HTMLAttributes, type ReactNode, useId } from "react";
import { Button, IconButton } from "./button";
import { cn } from "./cn";
import { Popover } from "./popover";
import { SegmentedControl } from "./segmented-control";
import { accents, neutrals, shades, type ThemeOptions, useTheme } from "./theme";

const titleOf = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

const primaryChoices = [
	{ value: "neutral", label: "Black or white" },
	{ value: "accent", label: "Colour" },
] as const;

const radiusChoices = [
	{ value: "none", label: "None" },
	{ value: "small", label: "S" },
	{ value: "medium", label: "M" },
	{ value: "large", label: "L" },
	{ value: "full", label: "XL" },
] as const;

/** Changes the theme of the whole page and saves it for the next visit. Requires `themes.css`. */
export function ThemeControls({ className }: { className?: string }) {
	const { options, setOptions, resetOptions } = useTheme();
	const { accent, shade, neutral, primary, radius } = options;

	return (
		<div className={cn("grid min-w-0 gap-5 text-ui", className)}>
			<Swatches
				label="Colour"
				values={accents}
				value={accent}
				onChange={(next) => setOptions({ accent: next })}
				themeOf={(value) => ({ accent: value, shade: shade === "auto" ? "500" : shade })}
				className="grid-cols-9 gap-1.5 [&>label]:aspect-square [&>label]:rounded-full"
			/>
			<Swatches
				label="Shade"
				values={shades}
				value={shade}
				onChange={(next) => setOptions({ shade: next })}
				themeOf={(value) => ({ accent, shade: value })}
				className="grid-cols-6 gap-1"
				showLabels
			/>
			<Swatches
				label="Greys"
				values={neutrals}
				value={neutral}
				onChange={(next) => setOptions({ neutral: next })}
				themeOf={(value) => ({ accent: value === "default" ? "neutral" : value, shade: "600" })}
				className="grid-cols-5 gap-1"
				showLabels
			/>
			<Row label="Primary buttons">
				<SegmentedControl
					size="sm"
					label="Primary buttons"
					options={primaryChoices}
					value={primary}
					onValueChange={(next) => setOptions({ primary: next })}
				/>
			</Row>
			<Row label="Corners">
				<SegmentedControl size="sm" label="Corners" options={radiusChoices} value={radius} onValueChange={(next) => setOptions({ radius: next })} />
			</Row>
			<Button size="sm" className="justify-self-start" onClick={resetOptions}>
				<RotateCcw aria-hidden="true" />
				Reset theme
			</Button>
		</div>
	);
}

/** A button that opens `ThemeControls`. */
export function ThemePicker({ label = "Customise theme" }: { label?: string }) {
	return (
		<Popover
			align="end"
			title="Theme"
			className="w-86"
			trigger={
				<IconButton label={label} size="sm">
					<Palette aria-hidden="true" />
				</IconButton>
			}
		>
			<ThemeControls />
		</Popover>
	);
}

function Row({ label, children }: { label: string; children: ReactNode }) {
	return (
		<div className="flex flex-wrap items-center justify-between gap-2">
			<span aria-hidden="true" className="font-medium">
				{label}
			</span>
			{children}
		</div>
	);
}

function Swatches<Value extends string>({
	label,
	values,
	value,
	onChange,
	themeOf,
	showLabels = false,
	className,
}: {
	label: string;
	values: readonly Value[];
	value: Value;
	onChange: (value: Value) => void;
	themeOf: (value: Value) => Pick<ThemeOptions, "accent" | "shade">;
	showLabels?: boolean;
	className: string;
}) {
	const name = useId();

	return (
		<fieldset className="min-w-0">
			<legend className="mb-2 flex w-full justify-between font-medium">
				{label}
				<span aria-hidden="true" className="font-normal text-muted-foreground">
					{titleOf(value)}
				</span>
			</legend>
			<div className={cn("grid", className)}>
				{values.map((option) => {
					const { accent, shade } = themeOf(option);
					const theme = { "data-accent": accent, "data-shade": shade } as HTMLAttributes<HTMLLabelElement>;

					return (
						<label
							key={option}
							title={titleOf(option)}
							{...theme}
							className={cn(
								"relative flex h-7 min-w-0 cursor-pointer items-center justify-center rounded-md bg-selected text-[0.6875rem] font-medium text-selected-foreground ring-1 ring-foreground/10 ring-inset",
								"outline-2 outline-offset-2 outline-transparent transition-[outline-color,scale] duration-150 hover:scale-106 pointer-coarse:h-10",
								"has-checked:outline-foreground has-focus-visible:outline-ring",
							)}
						>
							<input
								type="radio"
								name={name}
								value={option}
								checked={option === value}
								onChange={() => onChange(option)}
								className="sr-only"
							/>
							<span className={cn("truncate", !showLabels && "sr-only")}>{titleOf(option)}</span>
							{option === value && !showLabels ? <Check aria-hidden="true" strokeWidth={3} className="size-3.5" /> : null}
						</label>
					);
				})}
			</div>
		</fieldset>
	);
}
