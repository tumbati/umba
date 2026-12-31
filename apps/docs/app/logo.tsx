function Mark() {
	return (
		<>
			<rect width="20" height="20" rx="6" className="fill-brand" />
			<path d="M6 6v4a4 4 0 0 0 8 0V6" fill="none" strokeWidth="2.25" strokeLinecap="round" className="stroke-brand-foreground" />
		</>
	);
}

export function Logo() {
	return (
		<span className="flex items-center gap-2 text-sm font-semibold tracking-tight">
			<svg viewBox="0 0 20 20" aria-hidden="true" className="size-5">
				<Mark />
			</svg>
			Umba
		</span>
	);
}

const guides = [0, 6, 10, 14, 20];

export function LogoDrawing({ className }: { className?: string }) {
	return (
		<svg viewBox="-14 -9 48 38" aria-hidden="true" className={className}>
			<defs>
				<radialGradient id="drawing-fade">
					<stop offset="45%" stopColor="white" />
					<stop offset="100%" stopColor="black" />
				</radialGradient>
				<mask id="drawing-mask">
					<rect x="-14" y="-9" width="48" height="38" fill="url(#drawing-fade)" />
				</mask>
			</defs>
			<g mask="url(#drawing-mask)" fill="none" strokeWidth="0.1" strokeDasharray="0.5 0.4" className="stroke-border-strong">
				{guides.map((at) => (
					<path key={at} d={`M${at} -9v38M-14 ${at}h48`} />
				))}
				<path d="M-9 -9l38 38M29 -9l-38 38" />
				<circle cx="10" cy="10" r="10" />
				<circle cx="10" cy="10" r="14.14" />
			</g>
			<Mark />
		</svg>
	);
}
