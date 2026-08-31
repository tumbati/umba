import { SearchSelect } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

const users = [
	{ value: "u1", display: "Amara Chen" },
	{ value: "u2", display: "Blessing Okafor" },
	{ value: "u3", display: "Chidi Nwosu" },
	{ value: "u4", display: "Dara Musa" },
];

export default function SearchSelectPage() {
	return (
		<Demo title="Search Select" description="A select whose options are typed into, for lists too long to scroll.">
			<DemoSection label="Default">
				<SearchSelect options={users} label="Assignee" placeholder="Search people…" className="w-56" />
			</DemoSection>
			<DemoSection label="Loading">
				<SearchSelect options={[]} loading placeholder="Searching…" className="w-56" />
			</DemoSection>
		</Demo>
	);
}
