"use client";

import { ZoomIn, ZoomOut } from "lucide-react";
import { useState } from "react";
import Cropper, { type Area, type Point } from "react-easy-crop";
import { Button } from "./button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./dialog";
import { Slider } from "./slider";
import { Spinner } from "./spinner";

/** Bytes in the largest avatar we ever upload. */
export const MAX_IMAGE_BYTES = 200 * 1024;

function loadImage(src: string): Promise<HTMLImageElement> {
	return new Promise((resolve, reject) => {
		const image = new Image();
		image.crossOrigin = "anonymous";
		image.onload = () => resolve(image);
		image.onerror = () => reject(new Error("Could not load image."));
		image.src = src;
	});
}

function toBlob(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob | null> {
	return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), type, quality));
}

/**
 * Crops the selected area to a square and encodes it as JPEG, dropping quality then dimensions until
 * the result is at or under `maxBytes` (200KB by default). Throws if it cannot get under the limit.
 */
export async function cropImageToBlob(
	imageSrc: string,
	area: Area,
	options: { size?: number; maxBytes?: number } = {},
): Promise<Blob> {
	const { size = 512, maxBytes = MAX_IMAGE_BYTES } = options;
	const image = await loadImage(imageSrc);
	let dimension = size;

	while (dimension >= 96) {
		const canvas = document.createElement("canvas");
		canvas.width = dimension;
		canvas.height = dimension;
		const ctx = canvas.getContext("2d");
		if (!ctx) throw new Error("Canvas is not available.");
		ctx.drawImage(image, area.x, area.y, area.width, area.height, 0, 0, dimension, dimension);

		for (const quality of [0.9, 0.8, 0.7, 0.6, 0.5, 0.4]) {
			const blob = await toBlob(canvas, "image/jpeg", quality);
			if (blob && blob.size <= maxBytes) return blob;
		}
		dimension = Math.round(dimension * 0.8);
	}

	throw new Error("Could not compress the image under the size limit.");
}

export interface ImageCropperDialogProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	/** Object URL or data URL of the image to crop. */
	image: string | null;
	aspect?: number;
	cropShape?: "rect" | "round";
	/** Output square size in pixels. */
	outputSize?: number;
	maxBytes?: number;
	loading?: boolean;
	onCropped: (blob: Blob) => void | Promise<void>;
}

/** A dialog that crops an image (pan + zoom) and returns a JPEG blob under the size limit. */
export function ImageCropperDialog({
	open,
	onOpenChange,
	image,
	aspect = 1,
	cropShape = "round",
	outputSize = 512,
	maxBytes = MAX_IMAGE_BYTES,
	loading = false,
	onCropped,
}: ImageCropperDialogProps) {
	const [crop, setCrop] = useState<Point>({ x: 0, y: 0 });
	const [zoom, setZoom] = useState(1);
	const [area, setArea] = useState<Area | null>(null);
	const [error, setError] = useState<string | null>(null);
	const [busy, setBusy] = useState(false);

	const save = async () => {
		if (!image || !area) return;
		setBusy(true);
		setError(null);
		try {
			const blob = await cropImageToBlob(image, area, { size: outputSize, maxBytes });
			await onCropped(blob);
			onOpenChange(false);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not crop the image.");
		} finally {
			setBusy(false);
		}
	};

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Crop photo</DialogTitle>
					<DialogDescription>Drag to reposition and zoom to frame it.</DialogDescription>
				</DialogHeader>

				<div className="relative h-64 w-full overflow-hidden rounded-md bg-muted">
					{image && (
						<Cropper
							image={image}
							crop={crop}
							zoom={zoom}
							aspect={aspect}
							cropShape={cropShape}
							showGrid={false}
							onCropChange={setCrop}
							onZoomChange={setZoom}
							onCropComplete={(_, areaPixels) => setArea(areaPixels)}
						/>
					)}
				</div>

				<div className="flex items-center gap-3">
					<ZoomOut className="size-4 text-muted-foreground" />
					<Slider
						value={[zoom]}
						min={1}
						max={3}
						step={0.01}
						onValueChange={(value) => setZoom(Array.isArray(value) ? (value[0] ?? 1) : value)}
						aria-label="Zoom"
					/>
					<ZoomIn className="size-4 text-muted-foreground" />
				</div>

				{error && <p className="text-sm text-destructive">{error}</p>}

				<DialogFooter>
					<Button variant="outline" onClick={() => onOpenChange(false)}>
						Cancel
					</Button>
					<Button onClick={save} disabled={busy || loading || !area}>
						{(busy || loading) && <Spinner className="size-4" />}
						Save photo
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
