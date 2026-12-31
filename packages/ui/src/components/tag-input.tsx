"use client";

import { Input as InputPrimitive } from "@base-ui/react/input";
import { X } from "lucide-react";
import { type KeyboardEvent, useEffect, useId, useRef, useState } from "react";
import { cn } from "./cn";
import { fieldFrame, focusRing } from "./styles";

const separators = /[,;\n\t]/;

/** Enter or a comma adds the typed text. Pasted lists are divided into separate values. */
export function TagInput({
	name,
	value,
	defaultValue = [],
	onValueChange,
	validate,
	max,
	placeholder,
	required = false,
	disabled = false,
	className,
	"aria-label": ariaLabel,
}: {
	/** The form receives one entry for each value under this name. */
	name?: string;
	value?: readonly string[];
	defaultValue?: readonly string[];
	onValueChange?: (values: string[]) => void;
	/** Returns an error message, or nothing when the value can be added. */
	validate?: (value: string) => string | null | undefined;
	/** The most values that can be added. */
	max?: number;
	placeholder?: string;
	required?: boolean;
	disabled?: boolean;
	className?: string;
	"aria-label"?: string;
}) {
	const field = useRef<HTMLInputElement>(null);
	const problemId = useId();
	const [local, setLocal] = useState(defaultValue);
	const [text, setText] = useState("");
	const [problem, setProblem] = useState<string | null>(null);
	const values = value ?? local;

	useEffect(() => field.current?.setCustomValidity(problem ?? ""), [problem]);

	function change(next: string[]) {
		setLocal(next);
		onValueChange?.(next);
	}

	function problemWith(entry: string, existing: readonly string[]): string | null {
		if (max !== undefined && existing.length >= max) {
			return `The limit is ${max} ${max === 1 ? "value" : "values"}.`;
		}

		return existing.some((other) => other.toLowerCase() === entry.toLowerCase())
			? `${entry} has already been added.`
			: (validate?.(entry) ?? null);
	}

	function add(source: string) {
		const next = [...values];
		const refused: string[] = [];
		let first: string | null = null;

		for (const entry of source.split(separators).map((part) => part.trim()).filter(Boolean)) {
			const found = problemWith(entry, next);

			if (found) {
				first ??= found;
				refused.push(entry);
			} else {
				next.push(entry);
			}
		}

		setText(refused.join(" "));
		setProblem(first);

		if (next.length > values.length) {
			change(next);
		}
	}

	function remove(index: number) {
		setProblem(null);
		change(values.filter((_, at) => at !== index));
		field.current?.focus();
	}

	function press(event: KeyboardEvent) {
		if (event.nativeEvent.isComposing) {
			return;
		}

		if (event.key === "Enter" && text.trim()) {
			event.preventDefault();
			add(text);
		} else if (event.key === "Backspace" && text === "" && values.length > 0) {
			remove(values.length - 1);
		}
	}

	return (
		<div className={cn("grid min-w-0 gap-1.5", className)}>
			<div
				onClick={(event) => event.target === event.currentTarget && field.current?.focus()}
				className={cn(
					fieldFrame,
					"flex min-h-9 cursor-text flex-wrap items-center gap-1 p-1 pointer-coarse:min-h-11",
					disabled && "cursor-not-allowed opacity-55",
				)}
			>
				{values.map((entry, index) => (
					<span key={entry} className="flex h-6.5 max-w-full items-center gap-0.5 rounded-md bg-muted pr-0.5 pl-2 text-ui pointer-coarse:h-9">
						<span className="truncate">{entry}</span>
						<button
							type="button"
							disabled={disabled}
							aria-label={`Remove ${entry}`}
							onClick={() => remove(index)}
							className={cn("flex size-5.5 shrink-0 items-center justify-center rounded-sm text-muted-foreground hover:text-foreground pointer-coarse:size-8", focusRing)}
						>
							<X aria-hidden="true" className="size-3" />
						</button>
						{name ? <input type="hidden" name={name} value={entry} disabled={disabled} /> : null}
					</span>
				))}
				<InputPrimitive
					ref={field}
					aria-label={ariaLabel}
					aria-invalid={problem ? true : undefined}
					aria-describedby={problem ? problemId : undefined}
					placeholder={values.length === 0 ? placeholder : undefined}
					required={required && values.length === 0}
					disabled={disabled}
					value={text}
					onValueChange={(next) => {
						setProblem(null);

						if (separators.test(next)) {
							add(next);
						} else {
							setText(next);
						}
					}}
					onKeyDown={press}
					onBlur={() => add(text)}
					className="h-6.5 min-w-32 flex-1 bg-transparent px-2 outline-none placeholder:text-muted-foreground"
				/>
			</div>
			{problem ? (
				<p id={problemId} role="alert" className="text-ui text-destructive">
					{problem}
				</p>
			) : null}
		</div>
	);
}
