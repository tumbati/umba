import { Label, Switch } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function SwitchPage() {
	return (
		<Demo title="Switch" description="A toggle switch, in default and small sizes.">
			<DemoSection label="Default">
				<div className="flex items-center gap-2">
					<Switch id="switch-airplane" defaultChecked />
					<Label htmlFor="switch-airplane">Airplane mode</Label>
				</div>
			</DemoSection>
			<DemoSection label="Small">
				<div className="flex items-center gap-2">
					<Switch id="switch-sm" size="sm" />
					<Label htmlFor="switch-sm">Compact rows</Label>
				</div>
			</DemoSection>
			<DemoSection label="Disabled">
				<div className="flex items-center gap-2">
					<Switch id="switch-disabled" disabled />
					<Label htmlFor="switch-disabled">Disabled</Label>
				</div>
				<div className="flex items-center gap-2">
					<Switch id="switch-disabled-checked" disabled defaultChecked />
					<Label htmlFor="switch-disabled-checked">Disabled, on</Label>
				</div>
			</DemoSection>
		</Demo>
	);
}
