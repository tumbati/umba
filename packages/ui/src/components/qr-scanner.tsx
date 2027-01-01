"use client";

import jsQR from "jsqr";
import { Camera, ImageUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Alert } from "./alert";
import { Button } from "./button";
import { cn } from "./cn";
import { trayClass, trayPanelClass } from "./styles";

const interval = 150;
const longestSide = 800;

type Status = "idle" | "starting" | "scanning";

function readCode(source: CanvasImageSource, width: number, height: number): string | null {
	const scale = Math.min(1, longestSide / Math.max(width, height));
	const canvas = document.createElement("canvas");
	canvas.width = Math.round(width * scale);
	canvas.height = Math.round(height * scale);
	const context = canvas.getContext("2d", { willReadFrequently: true });

	if (!context || canvas.width === 0 || canvas.height === 0) {
		return null;
	}

	context.drawImage(source, 0, 0, canvas.width, canvas.height);
	const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
	return jsQR(data, canvas.width, canvas.height)?.data || null;
}

function cameraProblem(error: unknown): string {
	const name = error instanceof DOMException ? error.name : "";

	if (name === "NotAllowedError") {
		return "Camera access is blocked. Allow it in the browser settings, or choose a photo of the code.";
	}

	return name === "NotFoundError"
		? "No camera found. Choose a photo of the code instead."
		: "Unable to start the camera. Choose a photo of the code instead.";
}

/** The camera needs a secure connection. */
export function QrScanner({
	label = "QR code scanner",
	onScan,
	className,
}: {
	label?: string;
	/** Receives the text stored in the code. The camera stops after each scan. */
	onScan: (value: string) => void;
	className?: string;
}) {
	const video = useRef<HTMLVideoElement>(null);
	const photo = useRef<HTMLInputElement>(null);
	const stream = useRef<MediaStream | null>(null);
	const attempt = useRef(0);
	const [status, setStatus] = useState<Status>("idle");
	const [problem, setProblem] = useState<string | null>(null);
	const [scanned, setScanned] = useState(false);

	function stop() {
		attempt.current += 1;
		stream.current?.getTracks().forEach((track) => track.stop());
		stream.current = null;
		setStatus("idle");
	}

	function finish(value: string) {
		stop();
		setProblem(null);
		setScanned(true);
		onScan(value);
	}

	useEffect(() => stop, []);

	useEffect(() => {
		if (status !== "scanning") {
			return;
		}

		const timer = setInterval(() => {
			const view = video.current;
			const value = view && view.readyState >= view.HAVE_CURRENT_DATA ? readCode(view, view.videoWidth, view.videoHeight) : null;

			if (value) {
				finish(value);
			}
		}, interval);
		return () => clearInterval(timer);
	}, [status, onScan]);

	async function start() {
		setProblem(null);
		setScanned(false);
		setStatus("starting");
		attempt.current += 1;
		const current = attempt.current;

		try {
			const opened = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });

			if (current !== attempt.current || !video.current) {
				opened.getTracks().forEach((track) => track.stop());
				return;
			}

			stream.current = opened;
			video.current.srcObject = opened;
			await video.current.play();
			setStatus("scanning");
		} catch (error) {
			if (current === attempt.current) {
				stop();
				setProblem(cameraProblem(error));
			}
		}
	}

	async function readPhoto(file: File | undefined) {
		if (!file) {
			return;
		}

		stop();
		setScanned(false);

		try {
			const image = await createImageBitmap(file);
			const value = readCode(image, image.width, image.height);
			image.close();

			if (value) {
				finish(value);
			} else {
				setProblem("No QR code found in the photo. Try a closer or sharper photo.");
			}
		} catch {
			setProblem("Unable to open the photo. Choose a JPG or PNG file.");
		}
	}

	const active = status !== "idle";

	return (
		<section aria-label={label} className={cn(trayClass, "w-full max-w-sm min-w-0 rounded-xl", className)}>
			<div className={cn(trayPanelClass, "relative aspect-square overflow-hidden")}>
				<video
					ref={video}
					muted
					playsInline
					aria-hidden="true"
					className={cn("size-full object-cover", !active && "invisible")}
				/>
				{active ? (
					<span aria-hidden="true" className="absolute inset-[18%] rounded-2xl border-2 border-selected" />
				) : (
					<div className="absolute inset-0 grid content-center justify-items-center gap-4 p-6 text-center">
						{problem ? (
							<Alert tone="danger" className="text-left">
								{problem}
							</Alert>
						) : (
							<p className="text-ui text-muted-foreground">
								{scanned ? "The code has been scanned." : "Point the camera at a QR code."}
							</p>
						)}
						<Button variant="primary" onClick={() => void start()}>
							<Camera aria-hidden="true" />
							{scanned ? "Scan another code" : "Start camera"}
						</Button>
					</div>
				)}
			</div>
			<div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5">
				<p role="status" className="px-1 text-ui text-muted-foreground">
					{status === "starting" ? "Starting camera" : status === "scanning" ? "Looking for a code" : scanned ? "Code scanned" : null}
				</p>
				<div className="ml-auto flex gap-1">
					{active ? (
						<Button size="sm" variant="ghost" onClick={stop}>
							Stop camera
						</Button>
					) : null}
					<Button size="sm" variant="ghost" onClick={() => photo.current?.click()}>
						<ImageUp aria-hidden="true" />
						Choose photo
					</Button>
				</div>
				<input
					ref={photo}
					type="file"
					accept="image/*"
					tabIndex={-1}
					aria-hidden="true"
					className="hidden"
					onChange={(event) => {
						void readPhoto(event.target.files?.[0]);
						event.target.value = "";
					}}
				/>
			</div>
		</section>
	);
}
