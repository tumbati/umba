import { Badge, Button, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function CardPage() {
	return (
		<Demo title="Card" description="A bordered surface with header, content, and footer regions.">
			<DemoSection label="Default">
				<Card className="w-full max-w-sm">
					<CardHeader>
						<CardTitle>Team plan</CardTitle>
						<CardDescription>For growing teams that need more seats.</CardDescription>
						<CardAction>
							<Badge variant="secondary">Popular</Badge>
						</CardAction>
					</CardHeader>
					<CardContent>
						<p className="text-2xl font-semibold tabular-nums">
							$29<span className="text-muted-foreground text-sm font-normal">/month</span>
						</p>
					</CardContent>
					<CardFooter>
						<Button className="w-full">Upgrade</Button>
					</CardFooter>
				</Card>
			</DemoSection>
		</Demo>
	);
}
