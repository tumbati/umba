import { DatePicker, DateRangePicker } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function DatePickerPage() {
	return (
		<Demo title="Date Picker" description="A typed date input paired with a calendar popover.">
			<DemoSection label="Single date">
				<DatePicker label="Start date" defaultValue={new Date()} className="w-64" />
			</DemoSection>
			<DemoSection label="With presets">
				<DatePicker
					label="Due date"
					presets={[
						{ label: "Today", value: new Date() },
						{ label: "In 7 days", value: new Date(Date.now() + 7 * 86400000) },
					]}
					className="w-64"
				/>
			</DemoSection>
			<DemoSection label="Range, with standard presets">
				<DateRangePicker label="Report period" className="w-72" />
			</DemoSection>
		</Demo>
	);
}
