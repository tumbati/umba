import { Button, PageHeader } from "@tumbati/tola-ui";
import { PlusIcon } from "lucide-react";

import { Demo, DemoSection } from "../demo";

export default function PageHeaderPage() {
	return (
		<Demo title="Page Header" description="A title, description, and right-aligned actions row.">
			<DemoSection label="Default" className="rounded-lg border border-border bg-card p-6">
				<PageHeader
					title="Team members"
					description="Manage who has access to this workspace."
					actions={
						<Button>
							<PlusIcon />
							Invite member
						</Button>
					}
					className="w-full"
				/>
			</DemoSection>
		</Demo>
	);
}
