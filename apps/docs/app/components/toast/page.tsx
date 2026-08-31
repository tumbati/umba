"use client";

import { Button, toast } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function ToastPage() {
	return (
		<Demo title="Toast" description="Transient notifications with spatial entrance and exit movement.">
			<DemoSection label="Types">
				<Button variant="outline" onClick={() => toast.success("Changes saved")}>
					Success
				</Button>
				<Button variant="outline" onClick={() => toast.error("Could not save changes")}>
					Error
				</Button>
				<Button variant="outline" onClick={() => toast.warning("Storage is almost full")}>
					Warning
				</Button>
				<Button variant="outline" onClick={() => toast.info("A new version is available")}>
					Info
				</Button>
				<Button
					variant="outline"
					onClick={() =>
						toast.promise(new Promise((resolve) => setTimeout(resolve, 2000)), {
							loading: "Uploading…",
							success: "Uploaded",
							error: "Upload failed",
						})
					}
				>
					Promise
				</Button>
			</DemoSection>
			<DemoSection label="With description">
				<Button
					variant="outline"
					onClick={() =>
						toast.success("Event created", {
							description: "Tuesday, March 4th at 10:00 AM",
						})
					}
				>
					Show toast
				</Button>
			</DemoSection>
		</Demo>
	);
}
