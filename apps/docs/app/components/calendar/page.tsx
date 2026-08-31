import { Calendar } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function CalendarPage() {
	return (
		<Demo title="Calendar" description="A date-grid calendar, wrapping react-day-picker with Tola styling.">
			<DemoSection label="Single">
				<Calendar mode="single" defaultMonth={new Date()} className="w-fit rounded-lg border" />
			</DemoSection>
			<DemoSection label="Range">
				<Calendar mode="range" numberOfMonths={2} defaultMonth={new Date()} className="w-fit rounded-lg border" />
			</DemoSection>
		</Demo>
	);
}
