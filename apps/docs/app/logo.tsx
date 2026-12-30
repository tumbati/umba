export function Logo() {
	return (
		<span className="flex items-center gap-2 text-sm font-semibold tracking-tight">
			<svg viewBox="0 0 20 20" aria-hidden="true" className="size-5">
				<rect width="20" height="20" rx="6" className="fill-brand" />
				<path d="M5.5 6.75h9M10 6.75v7" fill="none" strokeWidth="2.25" strokeLinecap="round" className="stroke-brand-foreground" />
			</svg>
			Tola
		</span>
	);
}
