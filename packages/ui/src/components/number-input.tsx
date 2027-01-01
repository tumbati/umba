"use client";

import { NumberField } from "@base-ui/react/number-field";
import { Minus, Plus } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "./cn";
import { fieldFrame, fieldHeight } from "./styles";

const stepClass =
	"flex h-full w-9 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:pointer-events-none disabled:opacity-40 pointer-coarse:w-11";

export function NumberInput({
	prefix,
	suffix,
	steppers = false,
	decimals,
	currency,
	format,
	placeholder,
	className,
	"aria-label": ariaLabel,
	...root
}: Omit<NumberField.Root.Props, "className" | "render" | "prefix"> & {
	prefix?: ReactNode;
	suffix?: ReactNode;
	steppers?: boolean;
	/** The most decimal places kept. */
	decimals?: number;
	/** An ISO 4217 code, such as MWK. */
	currency?: string;
	placeholder?: string;
	className?: string;
}) {
	const options: Intl.NumberFormatOptions = {
		...(currency ? { style: "currency", currency, currencyDisplay: "code" } : {}),
		...(decimals === undefined ? {} : { minimumFractionDigits: 0, maximumFractionDigits: decimals }),
		...format,
	};

	return (
		<NumberField.Root format={options} className="min-w-0" {...root}>
			<NumberField.Group
				className={cn(fieldFrame, fieldHeight, "flex items-center overflow-hidden", className)}
			>
				{steppers ? (
					<NumberField.Decrement aria-label="Decrease" className={cn(stepClass, "border-r")}>
						<Minus aria-hidden="true" className="size-3.5" />
					</NumberField.Decrement>
				) : null}
				{prefix ? <span className="pl-3 text-muted-foreground select-none">{prefix}</span> : null}
				<NumberField.Input
					aria-label={ariaLabel}
					placeholder={placeholder}
					className={cn(
						"h-full min-w-0 flex-1 bg-transparent px-3 tabular-nums outline-none placeholder:text-muted-foreground",
						steppers && "text-center",
						prefix && "pl-2",
						suffix && "pr-2",
					)}
				/>
				{suffix ? <span className="pr-3 text-muted-foreground select-none">{suffix}</span> : null}
				{steppers ? (
					<NumberField.Increment aria-label="Increase" className={cn(stepClass, "border-l")}>
						<Plus aria-hidden="true" className="size-3.5" />
					</NumberField.Increment>
				) : null}
			</NumberField.Group>
		</NumberField.Root>
	);
}
