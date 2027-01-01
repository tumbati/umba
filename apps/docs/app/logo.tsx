function Mark() {
	return (
		<>
			<path d="M0 0h6.5v9a2.5 2.5 0 0 0 5 0H18a9 9 0 0 1-18 0z" fill="currentColor" />
			<path d="M11.5 0H18v6.5h-6.5z" className="fill-brand" />
		</>
	);
}

export function Logo() {
	return (
		<span className="flex items-center gap-2 text-base font-semibold tracking-[-0.04em]">
			<svg viewBox="0 0 18 18" aria-hidden="true" className="size-4.5">
				<Mark />
			</svg>
			Umba
		</span>
	);
}

const columns = [0, 6.5, 11.5, 18];
const rows = [0, 6.5, 9, 18];

export function LogoDrawing({ className }: { className?: string }) {
	return (
		<svg viewBox="-15 -10 48 38" aria-hidden="true" className={className}>
			<defs>
				<radialGradient id="drawing-fade">
					<stop offset="45%" stopColor="white" />
					<stop offset="100%" stopColor="black" />
				</radialGradient>
				<mask id="drawing-mask">
					<rect x="-15" y="-10" width="48" height="38" fill="url(#drawing-fade)" />
				</mask>
			</defs>
			<g mask="url(#drawing-mask)" fill="none" strokeWidth="0.1" strokeDasharray="0.5 0.4" className="stroke-border-strong">
				<path d={columns.map((x) => `M${x} -10v38`).join("") + rows.map((y) => `M-15 ${y}h48`).join("")} />
				<circle cx="9" cy="9" r="9" />
				<circle cx="9" cy="9" r="12.73" />
			</g>
			<Mark />
		</svg>
	);
}
