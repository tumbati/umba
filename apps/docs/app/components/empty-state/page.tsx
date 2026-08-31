import { Button, EmptyState, EmptyStateActions, EmptyStateDescription, EmptyStateIcon, EmptyStateTitle } from "@tumbati/tola-ui";
import { InboxIcon } from "lucide-react";

import { Demo, DemoSection } from "../demo";

export default function EmptyStatePage() {
	return (
		<Demo title="Empty State" description="A useful placeholder for when there's nothing to show yet.">
			<DemoSection label="Default">
				<EmptyState className="w-full">
					<EmptyStateIcon icon={InboxIcon} />
					<EmptyStateTitle>No messages yet</EmptyStateTitle>
					<EmptyStateDescription>
						When someone sends you a message, it will show up here.
					</EmptyStateDescription>
					<EmptyStateActions>
						<Button variant="outline">Invite teammates</Button>
						<Button>Compose message</Button>
					</EmptyStateActions>
				</EmptyState>
			</DemoSection>
		</Demo>
	);
}
