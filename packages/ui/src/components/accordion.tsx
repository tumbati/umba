"use client";

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "./cn";
import { focusRing } from "./styles";

export function Accordion({
	items,
	multiple = false,
	defaultOpen,
	className,
}: {
	items: { value: string; title: ReactNode; content: ReactNode; disabled?: boolean }[];
	multiple?: boolean;
	defaultOpen?: string[];
	className?: string;
}) {
	return (
		<AccordionPrimitive.Root multiple={multiple} defaultValue={defaultOpen} className={cn("divide-y", className)}>
			{items.map(({ value, title, content, disabled }) => (
				<AccordionPrimitive.Item key={value} value={value} disabled={disabled}>
					<AccordionPrimitive.Header>
						<AccordionPrimitive.Trigger
							className={cn(
								"group flex w-full items-center justify-between gap-4 rounded-md py-3.5 text-left text-sm font-medium data-disabled:opacity-50",
								focusRing,
							)}
						>
							{title}
							<ChevronDown
								aria-hidden="true"
								className="size-4 shrink-0 text-muted-foreground transition-transform duration-250 ease-soft group-data-panel-open:rotate-180"
							/>
						</AccordionPrimitive.Trigger>
					</AccordionPrimitive.Header>
					<AccordionPrimitive.Panel className="h-(--accordion-panel-height) overflow-hidden text-sm text-muted-foreground transition-[height] duration-250 ease-soft data-ending-style:h-0 data-starting-style:h-0">
						<div className="pb-4">{content}</div>
					</AccordionPrimitive.Panel>
				</AccordionPrimitive.Item>
			))}
		</AccordionPrimitive.Root>
	);
}
