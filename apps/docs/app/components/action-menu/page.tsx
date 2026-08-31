"use client";

import { ActionMenu, Button } from "@tumbati/tola-ui";
import { CopyIcon, PencilIcon, TrashIcon } from "lucide-react";

import { Demo, DemoSection } from "../demo";

export default function ActionMenuPage() {
	return (
		<Demo title="Action Menu" description="A dropdown menu built from a declarative list of entries.">
			<DemoSection label="Default">
				<ActionMenu
					trigger={<Button variant="outline">Actions</Button>}
					label="Row actions"
					items={[
						{ label: "Edit", icon: PencilIcon, shortcut: "⌘E" },
						{ label: "Duplicate", icon: CopyIcon },
						{ separator: true },
						{ label: "Delete", icon: TrashIcon, variant: "destructive" },
					]}
				/>
			</DemoSection>
		</Demo>
	);
}
