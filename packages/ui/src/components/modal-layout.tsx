"use client";

import { X } from "lucide-react";
import { cloneElement, type ComponentType, type ReactElement, type ReactNode } from "react";
import { IconButton } from "./button";
import { cn } from "./cn";
import { panelClass } from "./styles";

export interface ModalContent {
	title: ReactNode;
	description?: ReactNode;
	/** Buttons that end the task, laid out at the bottom right. */
	footer?: ReactNode;
	/** A form element that wraps the content and footer, such as a router's own form. */
	form?: ReactElement<{ className?: string; children?: ReactNode }>;
	/** Removes the padding, for a table or list that reaches the edges. */
	flush?: boolean;
	children?: ReactNode;
}

interface ModalParts {
	Title: ComponentType<{ className?: string; children?: ReactNode }>;
	Description: ComponentType<{ className?: string; children?: ReactNode }>;
	Close: ComponentType<{ render?: ReactElement }>;
}

const columnClass = "flex min-h-0 flex-1 flex-col";

export function ModalLayout({
	parts: { Title, Description, Close },
	title,
	description,
	footer,
	form,
	flush = false,
	children,
}: ModalContent & { parts: ModalParts }) {
	const content = (
		<>
			<div
				className={cn(
					panelClass,
					"mx-1.5 min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-xl",
					!footer && "mb-1.5",
					!flush && "p-4",
				)}
			>
				{children}
			</div>
			{footer ? (
				<div className="flex flex-wrap items-center justify-end gap-2 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
					{footer}
				</div>
			) : null}
		</>
	);

	return (
		<>
			<div className="flex items-start justify-between gap-4 px-5 pt-4 pb-3">
				<div className="grid min-w-0 gap-0.5">
					<Title className="text-sm font-semibold tracking-tight">{title}</Title>
					{description ? (
						<Description className="text-ui text-muted-foreground">{description}</Description>
					) : null}
				</div>
				<Close
					render={
						<IconButton size="sm" label="Close" className="-mt-1 -mr-2">
							<X aria-hidden="true" />
						</IconButton>
					}
				/>
			</div>
			{form ? (
				cloneElement(form, { className: cn(columnClass, form.props.className) }, content)
			) : (
				<div className={columnClass}>{content}</div>
			)}
		</>
	);
}
