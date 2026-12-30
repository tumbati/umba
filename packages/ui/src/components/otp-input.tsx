"use client";

import { OTPField } from "@base-ui/react/otp-field";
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
	return (
		<OTPField.Root length={length} className={cn("flex gap-2", className)} {...props}>
			{Array.from({ length }, (_, index) => (
				<OTPField.Input
					key={index}
					aria-label={index === 0 ? ariaLabel : `Character ${index + 1} of ${length}`}
					className={cn(fieldFrame, "h-11 w-10 text-center text-lg font-medium tabular-nums pointer-coarse:h-12")}
				/>
			))}
		</OTPField.Root>
	);
}
