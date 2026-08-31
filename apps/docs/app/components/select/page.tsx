import { Select } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

const fruits = [
	{ value: "apple", display: "Apple" },
	{ value: "banana", display: "Banana" },
	{ value: "grape", display: "Grape", disabled: true },
	{ value: "mango", display: "Mango" },
];

export default function SelectPage() {
	return (
		<Demo title="Select" description="A declarative dropdown select built from an options list.">
			<DemoSection label="Default">
				<Select options={fruits} placeholder="Choose a fruit" className="w-56" />
			</DemoSection>
			<DemoSection label="With label">
				<Select options={fruits} label="Favorite fruit" placeholder="Choose a fruit" className="w-56" />
			</DemoSection>
			<DemoSection label="Small">
				<Select options={fruits} size="sm" placeholder="Small select" className="w-56" />
			</DemoSection>
			<DemoSection label="Disabled">
				<Select options={fruits} placeholder="Disabled" disabled className="w-56" />
			</DemoSection>
		</Demo>
	);
}
