import { Skeleton } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function SkeletonPage() {
	return (
		<Demo title="Skeleton" description="A pulsing placeholder that preserves layout while content loads.">
			<DemoSection label="Text lines" className="flex flex-col gap-2 rounded-lg border border-border bg-card p-6">
				<Skeleton className="h-4 w-48" />
				<Skeleton className="h-4 w-40" />
				<Skeleton className="h-4 w-56" />
			</DemoSection>
			<DemoSection label="Card">
				<div className="flex items-center gap-3">
					<Skeleton className="size-10 rounded-full" />
					<div className="flex flex-col gap-2">
						<Skeleton className="h-3 w-32" />
						<Skeleton className="h-3 w-24" />
					</div>
				</div>
			</DemoSection>
		</Demo>
	);
}
