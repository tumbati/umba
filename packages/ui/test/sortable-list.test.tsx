import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { SortableList } from "../src";

const user = userEvent.setup();
const start = ["Dar", "Mbeya", "Lilongwe"].map((name) => ({ id: name.toLowerCase(), name }));

function Stops({ onChange = () => {} }: { onChange?: (ids: string[]) => void }) {
	const [items, setItems] = useState(start);

	return (
		<form>
			<SortableList
				name="stops"
				label="Stops"
				items={items}
				onItemsChange={(next) => {
					setItems(next);
					onChange(next.map(({ id }) => id));
				}}
			/>
		</form>
	);
}

describe("SortableList", () => {
	const handle = (name: string) => screen.getByRole("button", { name: `Move ${name}` });
	const order = () => new FormData(document.querySelector("form")!).getAll("stops");

	it("moves an item with the arrow keys, keeps the focus on it and announces its place", async () => {
		render(<Stops />);
		handle("Dar").focus();
		await user.keyboard("{ArrowDown}{ArrowDown}");
		expect(order()).toEqual(["mbeya", "lilongwe", "dar"]);
		expect(document.activeElement).toBe(handle("Dar"));
		expect(screen.getByRole("status").textContent).toBe("Dar moved to position 3 of 3.");

		await user.keyboard("{ArrowDown}");
		expect(order()).toEqual(["mbeya", "lilongwe", "dar"]);

		await user.keyboard("{Home}");
		expect(order()).toEqual(["dar", "mbeya", "lilongwe"]);
	});

	it("moves an item by dragging, and Escape leaves the order as it was", () => {
		const onChange = vi.fn();
		render(<Stops onChange={onChange} />);
		vi.stubGlobal("scrollBy", () => {});
		screen.getAllByRole("listitem").forEach((row, index) => {
			row.getBoundingClientRect = () => new DOMRect(0, 200 + index * 50, 300, 42);
		});

		fireEvent.pointerDown(handle("Dar"), { clientY: 220, button: 0, isPrimary: true });
		fireEvent.pointerMove(handle("Dar"), { clientY: 285, isPrimary: true });
		fireEvent.keyDown(window, { key: "Escape" });
		fireEvent.pointerUp(handle("Dar"));
		expect(onChange).not.toHaveBeenCalled();

		fireEvent.pointerDown(handle("Dar"), { clientY: 220, button: 0, isPrimary: true });
		fireEvent.pointerMove(handle("Dar"), { clientY: 285, isPrimary: true });
		fireEvent.pointerUp(handle("Dar"));
		expect(onChange).toHaveBeenCalledExactlyOnceWith(["mbeya", "dar", "lilongwe"]);
		vi.unstubAllGlobals();
	});
});
