"use client";

import { Eraser, Undo2 } from "lucide-react";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import { Button } from "./button";
import { cn } from "./cn";
import { Input } from "./input";
import { panelClass } from "./styles";

type Point = [x: number, y: number];
type Stroke = Point[];

const width = 600;
const height = 220;
const lineWidth = 3;

function pathOf([first, ...rest]: Stroke): string {
	if (!first) {
		return "";
	}

	if (rest.length === 0) {
		return `M${first} l0.1 0`;
	}

	const curves = rest.map(([x, y], index) => {
		const [nextX, nextY] = rest[index + 1] ?? [x, y];
		return `Q${x} ${y} ${(x + nextX) / 2} ${(y + nextY) / 2}`;
	});
	return `M${first} ${curves.join(" ")}`;
}

function imageOf(strokes: readonly Stroke[], typed: string): string | null {
	const canvas = document.createElement("canvas");
	canvas.width = width * 2;
	canvas.height = height * 2;
	const context = canvas.getContext("2d");

	if (!context) {
		return null;
	}

	context.scale(2, 2);
	context.lineWidth = lineWidth;
	context.lineCap = "round";
	context.lineJoin = "round";

	for (const stroke of strokes) {
		context.stroke(new Path2D(pathOf(stroke)));
	}

	if (typed) {
		context.font = "italic 56px serif";
		context.textAlign = "center";
		context.textBaseline = "middle";
		context.fillText(typed, width / 2, height / 2, width - 40);
	}

	return canvas.toDataURL("image/png");
}

/** The form receives the signature as a PNG data URL under `name`. */
export function SignaturePad({
	label = "Signature",
	name,
	required = false,
	disabled = false,
	onValueChange,
	className,
}: {
	label?: string;
	name?: string;
	required?: boolean;
	disabled?: boolean;
	/** Receives a PNG data URL, or null when the signature is cleared. */
	onValueChange?: (image: string | null) => void;
	className?: string;
}) {
	const pad = useRef<SVGSVGElement>(null);
	const field = useRef<HTMLInputElement>(null);
	const drawing = useRef(false);
	const [strokes, setStrokes] = useState<Stroke[]>([]);
	const [mode, setMode] = useState<"draw" | "type">("draw");
	const [typed, setTyped] = useState("");
	const [image, setImage] = useState("");
	const signed = strokes.length > 0 || typed.trim() !== "";

	function keep(nextStrokes: Stroke[], nextTyped: string) {
		const text = nextTyped.trim();
		const next = nextStrokes.length > 0 || text ? imageOf(nextStrokes, text) : null;

		setStrokes(nextStrokes);
		setTyped(nextTyped);
		setImage(next ?? "");
		onValueChange?.(next);
	}

	useEffect(() => {
		const form = field.current?.form;
		const reset = () => keep([], "");

		form?.addEventListener("reset", reset);
		return () => form?.removeEventListener("reset", reset);
	}, []);

	function pointAt(event: PointerEvent): Point {
		const box = pad.current?.getBoundingClientRect() ?? new DOMRect(0, 0, width, height);
		const scale = (value: number) => Math.round(value * 10) / 10;
		return [scale(((event.clientX - box.left) / box.width) * width), scale(((event.clientY - box.top) / box.height) * height)];
	}

	function start(event: PointerEvent<SVGSVGElement>) {
		if (disabled || !event.isPrimary || event.button !== 0) {
			return;
		}

		event.currentTarget.setPointerCapture?.(event.pointerId);
		drawing.current = true;
		const point = pointAt(event);
		setStrokes((current) => [...current, [point]]);
	}

	function draw(event: PointerEvent) {
		if (drawing.current && event.isPrimary) {
			const point = pointAt(event);
			setStrokes((current) => [...current.slice(0, -1), [...(current.at(-1) ?? []), point]]);
		}
	}

	function finish() {
		if (drawing.current) {
			drawing.current = false;
			keep(strokes, "");
		}
	}

	function changeMode() {
		setMode(mode === "draw" ? "type" : "draw");
		keep([], "");
	}

	return (
		<div role="group" aria-label={label} className={cn("relative grid min-w-0 gap-2", className)}>
			<div className={cn(panelClass, "relative overflow-hidden rounded-xl", disabled && "opacity-55")}>
				{mode === "draw" ? (
					<>
						<svg
							ref={pad}
							role="img"
							aria-label={strokes.length > 0 ? "Signature drawn" : "No signature drawn"}
							viewBox={`0 0 ${width} ${height}`}
							onPointerDown={start}
							onPointerMove={draw}
							onPointerUp={finish}
							onPointerCancel={finish}
							className={cn("block w-full touch-none", disabled ? "cursor-not-allowed" : "cursor-crosshair")}
						>
							{strokes.map((stroke, index) => (
								<path
									key={index}
									d={pathOf(stroke)}
									fill="none"
									stroke="currentColor"
									strokeWidth={lineWidth}
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
							))}
						</svg>
						{signed ? null : (
							<p aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center text-ui text-muted-foreground">
								Draw your signature here
							</p>
						)}
					</>
				) : (
					<div className="grid content-center gap-4 p-5" style={{ aspectRatio: `${width} / ${height}` }}>
						<p aria-hidden="true" className="min-h-12 truncate text-center font-serif text-4xl italic">
							{typed}
						</p>
						<Input
							aria-label="Full name"
							autoComplete="name"
							placeholder="Enter your full name"
							value={typed}
							disabled={disabled}
							onValueChange={(next) => keep([], next)}
						/>
					</div>
				)}
				<div aria-hidden="true" className={cn("pointer-events-none absolute inset-x-8 bottom-[20%] border-b", mode === "type" && "hidden")} />
			</div>
			<input
				ref={field}
				name={name}
				value={image}
				required={required}
				disabled={disabled}
				tabIndex={-1}
				aria-hidden="true"
				className="sr-only"
				onChange={() => {}}
			/>
			<div className="flex flex-wrap items-center gap-1">
				<Button size="sm" variant="ghost" className="mr-auto" disabled={disabled} onClick={changeMode}>
					{mode === "draw" ? "Type signature" : "Draw signature"}
				</Button>
				{mode === "draw" ? (
					<Button size="sm" variant="ghost" disabled={disabled || !signed} onClick={() => keep(strokes.slice(0, -1), "")}>
						<Undo2 aria-hidden="true" />
						Undo
					</Button>
				) : null}
				<Button size="sm" variant="ghost" disabled={disabled || !signed} onClick={() => keep([], "")}>
					<Eraser aria-hidden="true" />
					Clear signature
				</Button>
			</div>
		</div>
	);
}
