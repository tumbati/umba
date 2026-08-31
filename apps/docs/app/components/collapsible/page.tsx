import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from "@tumbati/tola-ui";
import { ChevronsUpDownIcon } from "lucide-react";

import { Demo, DemoSection } from "../demo";

export default function CollapsiblePage() {
	return (
		<Demo title="Collapsible" description="A single collapsible section — the primitive behind Accordion.">
			<DemoSection label="Default" className="rounded-lg border border-border bg-card p-4">
				<Collapsible className="w-full max-w-sm">
					<div className="flex items-center justify-between">
						<p className="font-medium text-sm">3 teammates online</p>
						<CollapsibleTrigger render={<Button variant="ghost" size="icon-sm" />}>
							<ChevronsUpDownIcon />
						</CollapsibleTrigger>
					</div>
					<CollapsibleContent className="mt-2 flex flex-col gap-1 text-muted-foreground text-sm">
						<p>Amara Chen</p>
						<p>Blessing Okafor</p>
						<p>Chidi Nwosu</p>
					</CollapsibleContent>
				</Collapsible>
			</DemoSection>
		</Demo>
	);
}
