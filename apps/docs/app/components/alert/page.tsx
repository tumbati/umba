import { Alert, AlertDescription, AlertTitle } from "@tumbati/tola-ui";
import { CircleCheckIcon, InfoIcon, OctagonXIcon, TriangleAlertIcon } from "lucide-react";

import { Demo, DemoSection } from "../demo";

export default function AlertPage() {
	return (
		<Demo title="Alert" description="An inline banner for status messages, in five semantic variants.">
			<DemoSection label="Variants" className="flex flex-col gap-3 rounded-lg border border-border bg-card p-6">
				<Alert>
					<AlertTitle>Heads up</AlertTitle>
					<AlertDescription>This is a default alert with neutral styling.</AlertDescription>
				</Alert>
				<Alert variant="success">
					<CircleCheckIcon />
					<AlertTitle>Deployment succeeded</AlertTitle>
					<AlertDescription>Your changes are now live.</AlertDescription>
				</Alert>
				<Alert variant="warning">
					<TriangleAlertIcon />
					<AlertTitle>Storage almost full</AlertTitle>
					<AlertDescription>You're using 92% of your allotted storage.</AlertDescription>
				</Alert>
				<Alert variant="destructive">
					<OctagonXIcon />
					<AlertTitle>Something went wrong</AlertTitle>
					<AlertDescription>Your changes could not be saved. Try again.</AlertDescription>
				</Alert>
				<Alert variant="info">
					<InfoIcon />
					<AlertTitle>New version available</AlertTitle>
					<AlertDescription>Version 2.4 introduces a redesigned dashboard.</AlertDescription>
				</Alert>
			</DemoSection>
		</Demo>
	);
}
