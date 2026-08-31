import {
	Field,
	FieldContent,
	FieldDescription,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSeparator,
	FieldSet,
	Input,
} from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function FieldPage() {
	return (
		<Demo title="Field" description="Low-level layout primitives for building consistent form fields.">
			<DemoSection>
				<FieldSet className="w-full max-w-sm">
					<FieldLegend>Profile</FieldLegend>
					<FieldGroup>
						<Field>
							<FieldContent>
								<FieldLabel htmlFor="field-demo-name">Full name</FieldLabel>
								<Input id="field-demo-name" placeholder="Amara Chen" />
								<FieldDescription>This is shown on your public profile.</FieldDescription>
							</FieldContent>
						</Field>
						<FieldSeparator />
						<Field>
							<FieldContent>
								<FieldLabel htmlFor="field-demo-email">Email</FieldLabel>
								<Input id="field-demo-email" type="email" placeholder="you@example.com" />
							</FieldContent>
						</Field>
					</FieldGroup>
				</FieldSet>
			</DemoSection>
		</Demo>
	);
}
