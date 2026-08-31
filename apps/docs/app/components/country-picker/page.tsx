import { CountryPicker } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function CountryPickerPage() {
	return (
		<Demo title="Country Picker" description="A searchable country select with flags, over bundled country metadata.">
			<DemoSection label="Default">
				<CountryPicker label="Country" placeholder="Select country" className="w-64" />
			</DemoSection>
		</Demo>
	);
}
