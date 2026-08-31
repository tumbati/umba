import {
	Button,
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
	Input,
	Label,
} from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function DialogPage() {
	return (
		<Demo title="Dialog" description="A modal dialog, entering with a fade and scale-95 spring.">
			<DemoSection label="Default">
				<Dialog>
					<DialogTrigger render={<Button variant="outline" />}>Edit profile</DialogTrigger>
					<DialogContent>
						<DialogHeader>
							<DialogTitle>Edit profile</DialogTitle>
							<DialogDescription>Make changes to your profile here.</DialogDescription>
						</DialogHeader>
						<div className="flex flex-col gap-3">
							<div className="flex flex-col gap-1.5">
								<Label htmlFor="dialog-demo-name">Name</Label>
								<Input id="dialog-demo-name" defaultValue="Amara Chen" />
							</div>
						</div>
						<DialogFooter showCloseButton>
							<Button>Save changes</Button>
						</DialogFooter>
					</DialogContent>
				</Dialog>
			</DemoSection>
			<DemoSection label="Sizes">
				{(["sm", "md", "lg", "xl"] as const).map((size) => (
					<Dialog key={size}>
						<DialogTrigger render={<Button variant="outline" />}>{size}</DialogTrigger>
						<DialogContent size={size}>
							<DialogHeader>
								<DialogTitle>Size: {size}</DialogTitle>
								<DialogDescription>This dialog uses the {size} width preset.</DialogDescription>
							</DialogHeader>
						</DialogContent>
					</Dialog>
				))}
			</DemoSection>
		</Demo>
	);
}
