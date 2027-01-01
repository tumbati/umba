"use client";

import { Download, ExternalLink, FileText, RotateCw, ZoomIn, ZoomOut } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { Button, IconButton } from "./button";
import { cn } from "./cn";
import { EmptyState } from "./empty-state";
import { focusRing, trayClass, trayPanelClass } from "./styles";

export type DocumentKind = "pdf" | "image" | "other";

const zooms = [1, 1.5, 2, 3];

function kindOf(name: string): DocumentKind {
	const extension = name.split(/[?#]/)[0]?.split(".").at(-1)?.toLowerCase() ?? "";

	if (extension === "pdf") {
		return "pdf";
	}

	return ["png", "jpg", "jpeg", "gif", "webp", "avif", "svg"].includes(extension) ? "image" : "other";
}

export function DocumentViewer({
	src,
	name,
	kind = kindOf(name),
	details,
	actions,
	className,
}: {
	src: string;
	/** The file's name, such as "invoice.pdf". */
	name: string;
	/** Determined from the file extension when omitted. */
	kind?: DocumentKind;
	/** Displayed beside the preview, or below it on narrow screens. */
	details?: ReactNode;
	/** Additional toolbar buttons. */
	actions?: ReactNode;
	className?: string;
}) {
	const [zoom, setZoom] = useState(0);
	const [turns, setTurns] = useState(0);
	const [fit, setFit] = useState(1);
	const [failed, setFailed] = useState(false);
	const [readsPdf, setReadsPdf] = useState(true);
	const shown = failed || (kind === "pdf" && !readsPdf) ? "other" : kind;

	useEffect(() => setReadsPdf(navigator.pdfViewerEnabled !== false), []);

	useEffect(() => {
		setZoom(0);
		setTurns(0);
		setFailed(false);
	}, [src]);

	return (
		<section aria-label={name} className={cn(trayClass, "flex min-h-112 w-full min-w-0 flex-col rounded-xl", className)}>
			<div className="flex flex-wrap items-center gap-x-2 gap-y-1 py-1.5 pr-2 pl-4">
				<h3 className="mr-auto min-w-0 truncate text-ui font-medium max-sm:basis-full max-sm:pt-1.5">{name}</h3>
				{shown === "image" ? (
					<>
						<IconButton size="sm" label="Zoom out" disabled={zoom === 0} onClick={() => setZoom(zoom - 1)}>
							<ZoomOut aria-hidden="true" />
						</IconButton>
						<span role="status" className="w-10 text-center text-xs text-muted-foreground tabular-nums">
							{(zooms[zoom] ?? 1) * 100}%
						</span>
						<IconButton size="sm" label="Zoom in" disabled={zoom === zooms.length - 1} onClick={() => setZoom(zoom + 1)}>
							<ZoomIn aria-hidden="true" />
						</IconButton>
						<IconButton size="sm" label="Rotate" onClick={() => setTurns(turns + 1)}>
							<RotateCw aria-hidden="true" />
						</IconButton>
					</>
				) : null}
				<IconButton size="sm" label="Open in a new tab" render={<a href={src} target="_blank" rel="noreferrer" />}>
					<ExternalLink aria-hidden="true" />
				</IconButton>
				<IconButton size="sm" label="Download" render={<a href={src} download={name} />}>
					<Download aria-hidden="true" />
				</IconButton>
				{actions}
			</div>
			<div className={cn(trayPanelClass, "flex min-h-0 flex-1 flex-col overflow-hidden", details && "lg:flex-row")}>
				<div className="flex min-h-96 min-w-0 flex-1 flex-col bg-muted">
					{shown === "pdf" ? (
						<iframe src={src} title={name} className="w-full flex-1 border-0" />
					) : shown === "image" ? (
						<div tabIndex={0} role="group" aria-label="Preview" className={cn("min-h-0 flex-1 overflow-auto", focusRing, "focus-visible:-outline-offset-2")}>
							<div className="flex min-h-full p-4" style={{ width: `${(zooms[zoom] ?? 1) * 100}%` }}>
								<img
									src={src}
									alt={name}
									onLoad={({ currentTarget: { naturalWidth, naturalHeight } }) => {
										const ratio = naturalWidth / naturalHeight || 1;
										setFit(Math.min(ratio, 1 / ratio));
									}}
									onError={() => setFailed(true)}
									className="m-auto w-full max-w-full object-contain transition-transform duration-250 ease-soft"
									style={{ transform: `rotate(${turns * 90}deg) scale(${turns % 2 === 0 ? 1 : fit})` }}
								/>
							</div>
						</div>
					) : (
						<EmptyState
							className="m-auto"
							icon={<FileText aria-hidden="true" />}
							title="Preview unavailable"
							description="Download the file to open it in another application."
							action={
								<Button render={<a href={src} download={name} />}>
									<Download aria-hidden="true" />
									Download
								</Button>
							}
						/>
					)}
				</div>
				{details ? <div className="min-w-0 border-t p-5 lg:w-72 lg:shrink-0 lg:overflow-y-auto lg:border-t-0 lg:border-l">{details}</div> : null}
			</div>
		</section>
	);
}
