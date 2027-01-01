"use client";

import { Printer } from "lucide-react";
import { type ReactNode, useEffect } from "react";
import { Button } from "./button";
import { cn } from "./cn";
import { trayClass } from "./styles";

const sizes = {
	A4: { portrait: "210mm", landscape: "297mm" },
	A5: { portrait: "148mm", landscape: "210mm" },
	letter: { portrait: "216mm", landscape: "279mm" },
};

function printAs(title: string) {
	const previous = document.title;
	window.addEventListener(
		"afterprint",
		() => {
			document.title = previous;
		},
		{ once: true },
	);
	document.title = title;
	window.print();
}

/** The rest of the page is hidden when it is printed, so place one on each page. */
export function PrintLayout({
	title,
	header,
	footer,
	actions,
	size = "A4",
	orientation = "portrait",
	printLabel = "Print or save as PDF",
	className,
	children,
}: {
	/** Displayed in the toolbar and suggested as the PDF file name. */
	title: string;
	/** Repeated at the top of every printed page. */
	header?: ReactNode;
	/** Repeated at the bottom of every printed page. */
	footer?: ReactNode;
	/** Additional toolbar buttons. */
	actions?: ReactNode;
	size?: keyof typeof sizes;
	orientation?: "portrait" | "landscape";
	printLabel?: string;
	className?: string;
	children: ReactNode;
}) {
	useEffect(() => {
		const rule = document.createElement("style");
		rule.textContent = `@page { size: ${size} ${orientation}; margin: 0; }`;
		document.head.append(rule);
		return () => rule.remove();
	}, [size, orientation]);

	return (
		<section aria-label={title} className={cn(trayClass, "min-w-0 rounded-xl", className)}>
			<div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
				<h2 className="text-sm font-semibold tracking-tight">{title}</h2>
				<div className="flex flex-wrap items-center gap-2">
					{actions}
					<Button size="sm" onClick={() => printAs(title)}>
						<Printer aria-hidden="true" />
						{printLabel}
					</Button>
				</div>
			</div>
			<div className="border-t bg-muted p-3 sm:p-8 rounded-b-[inherit]">
				<div
					data-print-sheet=""
					data-theme="light"
					className="mx-auto w-full bg-card text-sm text-foreground shadow-raised"
					style={{ maxWidth: sizes[size][orientation] }}
				>
					<table role="presentation" className="w-full table-fixed border-collapse">
						<thead role="presentation">
							<tr role="presentation">
								<td role="presentation" className="px-5 pt-5 pb-4 sm:px-[14mm] sm:pt-[12mm]">
									{header}
								</td>
							</tr>
						</thead>
						<tbody role="presentation">
							<tr role="presentation">
								<td role="presentation" className="px-5 sm:px-[14mm]">
									{children}
								</td>
							</tr>
						</tbody>
						<tfoot role="presentation">
							<tr role="presentation">
								<td role="presentation" className="px-5 pt-4 pb-5 sm:px-[14mm] sm:pb-[10mm]">
									{footer}
								</td>
							</tr>
						</tfoot>
					</table>
				</div>
			</div>
		</section>
	);
}

/** Keeps its content together on one printed page. */
export function PrintGroup({ className, children }: { className?: string; children: ReactNode }) {
	return <div className={cn("break-inside-avoid", className)}>{children}</div>;
}

/** Starts a new printed page. It is a dashed line on screen. */
export function PrintBreak() {
	return <hr className="my-6 border-dashed print:invisible print:my-0 print:break-after-page" />;
}
