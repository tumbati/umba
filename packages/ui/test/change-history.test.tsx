import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ChangeHistory, type HistoryEntry } from "../src";

const user = userEvent.setup();

describe("ChangeHistory", () => {
	const entry: HistoryEntry = { id: "1", person: { name: "Grace" }, action: "updated the car", time: "09:00", day: "Today" };

	it("labels the previous and new values, including those that were empty", () => {
		render(<ChangeHistory entries={[{ ...entry, changes: [{ field: "Port", to: "Beira" }] }]} />);
		expect(screen.getByRole("deletion").textContent).toBe("Previous value Not provided");
		expect(screen.getByRole("insertion").textContent).toBe("New value Beira");
	});

	it("keeps a value of zero", () => {
		render(<ChangeHistory entries={[{ ...entry, changes: [{ field: "Price", from: 5, to: 0 }] }]} />);
		expect(screen.getByRole("insertion").textContent).toBe("New value 0");
	});

	it("shows a long list of changes on request", async () => {
		const changes = ["A", "B", "C", "D", "E", "F"].map((field) => ({ field, from: "1", to: "2" }));
		render(<ChangeHistory entries={[{ ...entry, changes }]} />);
		expect(screen.queryByText("F")).toBeNull();

		await user.click(screen.getByRole("button", { name: "Show 2 more changes" }));
		expect(screen.getByText("F")).toBeTruthy();
	});

	it("displays each day once", () => {
		render(<ChangeHistory entries={[entry, { ...entry, id: "2" }, { ...entry, id: "3", day: "Yesterday" }]} />);
		const list = within(screen.getByRole("list", { name: "Change history" }));
		expect(list.getAllByText("Today")).toHaveLength(1);
		expect(list.getAllByText("Yesterday")).toHaveLength(1);
	});
});
