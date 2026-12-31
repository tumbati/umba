import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { MapView } from "../src/components/map-view";

const user = userEvent.setup();

describe("MapView", () => {
	const tiles = { url: "https://tiles.example.com/{z}/{x}/{y}.png", attribution: "Example Maps" };
	const places = [
		{ id: "dar", label: "Dar es Salaam", position: [-6.8, 39.3] as [number, number], detail: "<b>Collected</b>" },
		{ id: "lilongwe", label: "Lilongwe", position: [-13.9, 33.8] as [number, number] },
	];

	it("names each place, credits the map provider and shows details as text", async () => {
		const onPlaceSelect = vi.fn();
		render(<MapView label="Route" places={places} tiles={tiles} onPlaceSelect={onPlaceSelect} />);
		await user.click(await screen.findByRole("button", { name: "Dar es Salaam" }));

		expect(screen.getByText("<b>Collected</b>")).toBeTruthy();
		expect(onPlaceSelect).toHaveBeenCalledWith(places[0]);
		expect(screen.getByText("Example Maps")).toBeTruthy();
	});

	it("follows changes to its places and clears up when it is removed", async () => {
		const { rerender, unmount } = render(<MapView label="Route" places={places} tiles={tiles} />);
		await screen.findByRole("button", { name: "Lilongwe" });
		rerender(<MapView label="Route" places={places.slice(0, 1)} tiles={tiles} />);
		await waitFor(() => expect(screen.queryByRole("button", { name: "Lilongwe" })).toBeNull());
		expect(() => unmount()).not.toThrow();
	});
});
