import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import jsQR from "jsqr";
import { describe, expect, it, vi } from "vitest";
import { QrCode } from "../src/components/qr-code";
import { QrScanner } from "../src/components/qr-scanner";

const user = userEvent.setup();

function pixelsOf(svg: Element, scale: number) {
	const modules = Number(svg.getAttribute("viewBox")?.split(" ")[2]);
	const side = modules * scale;
	const pixels = new Uint8ClampedArray(side * side * 4).fill(255);

	for (const [, x, y, run] of (svg.querySelector("path")?.getAttribute("d") ?? "").matchAll(/M(\d+) (\d+)h(\d+)/g)) {
		for (let row = 0; row < scale; row += 1) {
			for (let column = 0; column < Number(run) * scale; column += 1) {
				const at = ((Number(y) * scale + row) * side + Number(x) * scale + column) * 4;
				pixels.fill(0, at, at + 3);
			}
		}
	}

	return { pixels, side };
}

describe("QrCode", () => {
	it.each(["TMB-2041", "https://example.com/cars/TMB-2041?from=label", "Mtengo wa galimoto ndi K12,000"])("draws a code that reads back as %s", (value) => {
		render(<QrCode value={value} label="Code" />);
		const { pixels, side } = pixelsOf(screen.getByRole("img", { name: "Code" }), 4);
		expect(jsQR(pixels, side, side)?.data).toBe(value);
	});
});

describe("QrScanner", () => {
	const withCamera = (getUserMedia: () => Promise<unknown>) =>
		vi.stubGlobal("navigator", Object.assign(Object.create(navigator), { mediaDevices: { getUserMedia } }));

	it("explains that camera access is blocked", async () => {
		withCamera(() => Promise.reject(new DOMException("", "NotAllowedError")));
		render(<QrScanner onScan={vi.fn()} />);
		await user.click(screen.getByRole("button", { name: "Start camera" }));
		expect((await screen.findByRole("alert")).textContent).toMatch(/Camera access is blocked/);
	});

	it("turns the camera off when it is removed from the page", async () => {
		const stop = vi.fn();
		withCamera(() => Promise.resolve({ getTracks: () => [{ stop }] }));
		vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
		const { unmount } = render(<QrScanner onScan={vi.fn()} />);
		await user.click(screen.getByRole("button", { name: "Start camera" }));
		await waitFor(() => expect(screen.getByRole("status").textContent).toBe("Looking for a code"));
		unmount();
		expect(stop).toHaveBeenCalled();
	});

	it("does not start when it is stopped before the camera is ready", async () => {
		const stop = vi.fn();
		let ready: (stream: unknown) => void = () => {};
		withCamera(() => new Promise((resolve) => (ready = resolve)));
		render(<QrScanner onScan={vi.fn()} />);
		await user.click(screen.getByRole("button", { name: "Start camera" }));
		await user.click(screen.getByRole("button", { name: "Stop camera" }));
		ready({ getTracks: () => [{ stop }] });
		await waitFor(() => expect(stop).toHaveBeenCalled());
		expect(screen.getByRole("button", { name: "Start camera" })).toBeTruthy();
	});
});
