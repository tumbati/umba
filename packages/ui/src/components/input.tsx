"use client";

import { Input as InputPrimitive } from "@base-ui/react/input";
import { Eye, EyeOff, Search } from "lucide-react";
import { type ComponentProps, type ReactNode, useState } from "react";
import { IconButton } from "./button";
import { cn } from "./cn";
import { Kbd } from "./kbd";
import { fieldFrame, fieldHeight } from "./styles";

export type InputProps = Omit<ComponentProps<"input">, "prefix" | "size" | "value" | "defaultValue"> & {
	value?: string;
	defaultValue?: string;
	onValueChange?: (value: string) => void;
	prefix?: ReactNode;
	suffix?: ReactNode;
	/** Aligns figures to the right in equal widths, for quantities read in a column. */
	numeric?: boolean;
};

export function Input({ prefix, suffix, numeric, className, onValueChange, ...rest }: InputProps) {
	const figures = numeric && "text-right tabular-nums";

	if (!prefix && !suffix) {
		return (
			<InputPrimitive
				className={cn(fieldFrame, fieldHeight, "px-3", figures, className)}
				onValueChange={onValueChange}
				{...rest}
			/>
		);
	}

	return (
		<div className={cn(fieldFrame, fieldHeight, "flex items-center gap-2 px-3", className)}>
			<Affix>{prefix}</Affix>
			<InputPrimitive
				className={cn("h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground", figures)}
				onValueChange={onValueChange}
				{...rest}
			/>
			<Affix>{suffix}</Affix>
		</div>
	);
}

function Affix({ children }: { children: ReactNode }) {
	return children ? (
		<span className="flex shrink-0 items-center text-muted-foreground select-none [&_svg:not([class*='size-'])]:size-4">
			{children}
		</span>
	) : null;
}

export function SearchInput({
	shortcut,
	placeholder = "Search",
	...props
}: Omit<InputProps, "prefix" | "suffix" | "type"> & { shortcut?: string }) {
	return (
		<Input
			type="search"
			aria-label={placeholder}
			placeholder={placeholder}
			prefix={<Search aria-hidden="true" />}
			suffix={shortcut ? <Kbd>{shortcut}</Kbd> : undefined}
			{...props}
		/>
	);
}

export function PasswordInput(props: Omit<InputProps, "suffix" | "type">) {
	const [visible, setVisible] = useState(false);

	return (
		<Input
			autoComplete="current-password"
			{...props}
			type={visible ? "text" : "password"}
			suffix={
				<IconButton
					size="sm"
					label={visible ? "Hide password" : "Show password"}
					aria-pressed={visible}
					className="-mr-1.5"
					onClick={() => setVisible((current) => !current)}
				>
					{visible ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
				</IconButton>
			}
		/>
	);
}
