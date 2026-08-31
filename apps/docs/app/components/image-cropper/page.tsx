"use client";

import { Button, ImageCropperDialog } from "@tumbati/tola-ui";
import * as React from "react";

import { Demo, DemoSection } from "../demo";

const SAMPLE = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=600&fit=crop";

export default function ImageCropperPage() {
	const [open, setOpen] = React.useState(false);

	return (
		<Demo title="Image Cropper" description="A pan-and-zoom dialog that crops and compresses an image on save.">
			<DemoSection label="Default">
				<Button variant="outline" onClick={() => setOpen(true)}>
					Crop avatar
				</Button>
				<ImageCropperDialog
					open={open}
					onOpenChange={setOpen}
					image={SAMPLE}
					onCropped={() => setOpen(false)}
				/>
			</DemoSection>
		</Demo>
	);
}
