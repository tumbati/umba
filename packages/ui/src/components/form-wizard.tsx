"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { cloneElement, type FormEvent, type ReactElement, type ReactNode, useEffect, useRef, useState } from "react";
import { Alert } from "./alert";
import { Button } from "./button";
import { cn } from "./cn";
import { Steps } from "./steps";
import { trayClass, trayPanelClass } from "./styles";

export interface FormStep {
	label: string;
	description?: string;
	content: ReactNode;
	/** Runs after the fields are checked. Returns an error message, or nothing when the step is complete. */
	validate?: () => string | null | undefined | Promise<string | null | undefined>;
}

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

function invalidField(panel: Element | null | undefined): Field | undefined {
	return Array.from(panel?.querySelectorAll<Field>("input, select, textarea") ?? []).find((field) => !field.checkValidity());
}

/** One form holds every step, so all fields are submitted together. */
export function FormWizard({
	label,
	steps,
	onSubmit,
	form = <form />,
	submitLabel = "Submit",
	onStepChange,
	className,
}: {
	/** The accessible name of the form. */
	label: string;
	steps: readonly FormStep[];
	/** Called when every step is complete. The submit button shows progress while a returned promise runs. */
	onSubmit?: (event: FormEvent<HTMLFormElement>) => unknown;
	/** The form element to render, such as a router's own form. */
	form?: ReactElement<Record<string, unknown>>;
	submitLabel?: string;
	onStepChange?: (index: number) => void;
	className?: string;
}) {
	const panels = useRef<(HTMLElement | null)[]>([]);
	const moved = useRef(false);
	const approved = useRef(false);
	const report = useRef<Field | null>(null);
	const [current, setCurrent] = useState(0);
	const [reached, setReached] = useState(0);
	const [problem, setProblem] = useState<string | null>(null);
	const [busy, setBusy] = useState(false);
	const last = current === steps.length - 1;

	useEffect(() => {
		if (report.current) {
			report.current.reportValidity();
			report.current = null;
		} else if (moved.current) {
			panels.current[current]?.focus();
		}

		moved.current = false;
	}, [current]);

	function show(index: number, field: Field | null = null) {
		if (index === current) {
			field?.reportValidity();
			return;
		}

		moved.current = true;
		report.current = field;
		setCurrent(index);
		setReached((furthest) => Math.max(furthest, index));
		onStepChange?.(index);
	}

	async function complete(from: number, to: number): Promise<boolean> {
		setProblem(null);

		for (let index = from; index < to; index += 1) {
			const field = invalidField(panels.current[index]);
			const message = field ? null : ((await steps[index]?.validate?.()) ?? null);

			if (field || message) {
				show(index, field);
				setProblem(message);
				return false;
			}
		}

		return true;
	}

	async function run(task: () => unknown) {
		setBusy(true);

		try {
			await task();
		} finally {
			setBusy(false);
		}
	}

	const go = (index: number) =>
		run(async () => {
			if (index <= current || (await complete(current, index))) {
				setProblem(null);
				show(index);
			}
		});

	async function submit(event: FormEvent<HTMLFormElement>) {
		const element = event.currentTarget;

		if (approved.current) {
			approved.current = false;
			await run(() => onSubmit?.(event));
			return;
		}

		event.preventDefault();

		if (busy) {
			return;
		}

		if (!last) {
			await go(current + 1);
			return;
		}

		await run(async () => {
			approved.current = await complete(0, steps.length);
		});

		if (approved.current) {
			setTimeout(() => element.requestSubmit());
		}
	}

	return cloneElement(
		form,
		{
			"aria-label": label,
			noValidate: true,
			onSubmit: submit,
			className: cn("grid min-w-0 grid-cols-1 gap-6", form.props.className as string | undefined, className),
		},
		<Steps
			label={`${label} steps`}
			current={current}
			onSelect={(index) => {
				if (!busy && index <= reached) {
					void go(index);
				}
			}}
			steps={steps.map((step) => ({ label: step.label, description: step.description }))}
		/>,
		<div className={cn(trayClass, "min-w-0 rounded-xl")}>
			<div className={cn(trayPanelClass, "p-4 sm:p-5")}>
				{problem ? (
					<Alert tone="danger" className="mb-4">
						{problem}
					</Alert>
				) : null}
				{steps.map((step, index) => (
					<section
						key={step.label}
						ref={(panel) => {
							panels.current[index] = panel;
						}}
						tabIndex={-1}
						aria-label={`${step.label}, step ${index + 1} of ${steps.length}`}
						hidden={index !== current}
						className="outline-none"
					>
						{step.content}
					</section>
				))}
			</div>
			<div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
				<Button variant="ghost" disabled={busy || current === 0} onClick={() => void go(current - 1)}>
					<ArrowLeft aria-hidden="true" />
					Previous step
				</Button>
				<Button type="submit" variant="primary" loading={busy}>
					{last ? submitLabel : "Next step"}
					{last ? null : <ArrowRight aria-hidden="true" />}
				</Button>
			</div>
		</div>,
	);
}
