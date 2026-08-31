import { Timeline, TimelineContent, TimelineDescription, TimelineItem, TimelineMarker, TimelineTime, TimelineTitle } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

const events = [
	{ title: "Order placed", time: "9:00 AM", description: "Order #4921 was created." },
	{ title: "Payment confirmed", time: "9:02 AM", description: "Charged via card ending 4242." },
	{ title: "Shipped", time: "2:15 PM", description: "Handed off to carrier." },
];

export default function TimelinePage() {
	return (
		<Demo title="Timeline" description="A vertical sequence of events with connecting markers.">
			<DemoSection label="Default" className="rounded-lg border border-border bg-card p-6">
				<Timeline className="w-full max-w-sm">
					{events.map((event) => (
						<TimelineItem key={event.title}>
							<TimelineMarker />
							<TimelineContent>
								<TimelineTitle>{event.title}</TimelineTitle>
								<TimelineDescription>{event.description}</TimelineDescription>
								<TimelineTime>{event.time}</TimelineTime>
							</TimelineContent>
						</TimelineItem>
					))}
				</Timeline>
			</DemoSection>
		</Demo>
	);
}
