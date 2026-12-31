import { encode } from "uqr";
import { cn } from "./cn";

const margin = 4;

function pathOf(modules: boolean[][]): string {
	return modules
		.flatMap((row, y) => row.map((dark, x) => (dark && !row[x - 1] ? `M${x} ${y}h${runFrom(row, x)}v1H${x}z` : "")))
		.join("");
}

function runFrom(row: boolean[], start: number): number {
	const end = row.indexOf(false, start);
	return (end === -1 ? row.length : end) - start;
}

/** The code stays dark on a light background in every theme, so that cameras can read it. */
export function QrCode({
	value,
	label,
	size = 176,
	recovery = "M",
	className,
}: {
	/** The text or address stored in the code. */
	value: string;
	/** The accessible name, such as "QR code for TMB-2041". */
	label: string;
	/** The width in pixels. */
	size?: number;
	/** How much of the code can be damaged and still be read, from L for the least to H for the most. */
	recovery?: "L" | "M" | "Q" | "H";
	className?: string;
}) {
	const { data, size: modules } = encode(value, { ecc: recovery, border: margin });

	return (
		<svg
			role="img"
			aria-label={label}
			data-theme="light"
			viewBox={`0 0 ${modules} ${modules}`}
			width={size}
			height={size}
			shapeRendering="crispEdges"
			className={cn("h-auto max-w-full rounded-lg bg-card text-foreground shadow-raised", className)}
		>
			<path d={pathOf(data)} fill="currentColor" />
		</svg>
	);
}
