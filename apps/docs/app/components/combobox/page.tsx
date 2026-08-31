"use client";

import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

const frameworks = ["Next.js", "Remix", "React Router", "Astro", "SvelteKit", "Nuxt"];

export default function ComboboxPage() {
	return (
		<Demo title="Combobox" description="A searchable, filterable select built on Base UI's combobox primitive.">
			<DemoSection label="Default">
				<Combobox items={frameworks}>
					<ComboboxInput placeholder="Search frameworks…" className="w-56" />
					<ComboboxContent>
						<ComboboxEmpty>No framework found.</ComboboxEmpty>
						<ComboboxList>{(item: string) => <ComboboxItem key={item} value={item}>{item}</ComboboxItem>}</ComboboxList>
					</ComboboxContent>
				</Combobox>
			</DemoSection>
		</Demo>
	);
}
