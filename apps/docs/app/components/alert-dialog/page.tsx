import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
	Button,
} from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function AlertDialogPage() {
	return (
		<Demo title="Alert Dialog" description="An interruptive dialog for actions that need explicit confirmation.">
			<DemoSection label="Default">
				<AlertDialog>
					<AlertDialogTrigger render={<Button variant="destructive" />}>Delete account</AlertDialogTrigger>
					<AlertDialogContent>
						<AlertDialogHeader>
							<AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
							<AlertDialogDescription>
								This action cannot be undone. This will permanently delete your account and remove
								your data from our servers.
							</AlertDialogDescription>
						</AlertDialogHeader>
						<AlertDialogFooter>
							<AlertDialogCancel>Cancel</AlertDialogCancel>
							<AlertDialogAction variant="destructive">Delete account</AlertDialogAction>
						</AlertDialogFooter>
					</AlertDialogContent>
				</AlertDialog>
			</DemoSection>
		</Demo>
	);
}
