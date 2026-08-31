"use client";

import { Button, ConfirmDialog, toast } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function ConfirmDialogPage() {
	return (
		<Demo title="Confirm Dialog" description="A one-declaration confirm/deny dialog built on Alert Dialog.">
			<DemoSection label="Default">
				<ConfirmDialog
					title="Discard draft?"
					description="Your changes have not been saved."
					confirmLabel="Discard"
					confirmVariant="destructive"
					onConfirm={() => toast.success("Draft discarded")}
					trigger={<Button variant="outline">Discard draft</Button>}
				/>
			</DemoSection>
		</Demo>
	);
}
