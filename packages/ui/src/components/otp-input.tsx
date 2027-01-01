"use client";

import { OTPField } from "@base-ui/react/otp-field";
import { useId } from "react";
import { cn } from "./cn";
import { fieldFrame } from "./styles";

export function OtpInput({
	length = 6,
	className,
	"aria-label": ariaLabel,
	...props
}: Omit<OTPField.Root.Props, "length" | "className" | "render" | "children"> & {
	length?: number;
	className?: string;
}) {
	const labelId = useId();
	const labelled = ariaLabel ? { "aria-labelledby": labelId } : {};

	return (
		<OTPField.Root
			length={length}
			className={cn("flex gap-2", className)}
			{...labelled}
			{...props}
		>
			{ariaLabel ? (
				<span id={labelId} hidden>
					{ariaLabel}
				</span>
			) : null}
			{Array.from({ length }, (_, index) => (
				<OTPField.Input
					key={index}
					{...(index === 0 ? labelled : { "aria-label": `Character ${index + 1} of ${length}` })}
					className={cn(fieldFrame, "h-11 w-10 text-center text-lg font-medium tabular-nums pointer-coarse:h-12")}
				/>
			))}
		</OTPField.Root>
	);
}
