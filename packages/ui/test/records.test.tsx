import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { type Column, DataTable, type LineItem, LineItems, lineTotals, PrintLayout } from "../src";

const user = userEvent.setup();

describe("DataTable columns, details and totals", () => {
	interface Car {
		id: string;
		name: string;
		buyer: string;
		cost: number;
	}

	const cars: Car[] = [
		{ id: "1", name: "Axio", buyer: "Grace", cost: 100 },
		{ id: "2", name: "Demio", buyer: "Thoko", cost: 250 },
		{ id: "3", name: "Fit", buyer: "Amara", cost: 50 },
	];
	const columns: Column<Car>[] = [
		{ key: "name", header: "Car", alwaysShown: true, sort: true },
		{ key: "buyer", header: "Buyer" },
		{ key: "cost", header: "Cost", total: (rows) => rows.reduce((sum, { cost }) => sum + cost, 0) },
	];
	const props = { label: "Cars", columns, rows: cars, rowKey: ({ id }: Car) => id, rowName: ({ name }: Car) => name };

	it("hides and shows columns from a menu that stays open", async () => {
		const onHiddenColumnsChange = vi.fn();
		render(<DataTable columnMenu {...props} onHiddenColumnsChange={onHiddenColumnsChange} />);

		await user.click(screen.getByRole("button", { name: "Columns" }));
		expect((await screen.findByRole("menuitemcheckbox", { name: "Car" })).getAttribute("aria-disabled")).toBe("true");

		await user.click(screen.getByRole("menuitemcheckbox", { name: "Buyer" }));
		expect(onHiddenColumnsChange).toHaveBeenLastCalledWith(["buyer"]);
		expect(screen.queryByText("Grace")).toBeNull();

		await user.click(screen.getByRole("menuitemcheckbox", { name: "Buyer" }));
		expect(onHiddenColumnsChange).toHaveBeenLastCalledWith([]);
		expect(screen.getByText("Grace")).toBeTruthy();
	});

	it("follows the hidden columns it is given", () => {
		render(<DataTable {...props} hiddenColumns={["cost", "name"]} />);
		expect(screen.getAllByRole("columnheader").map(({ textContent }) => textContent)).toEqual(["Car", "Buyer"]);
	});

	it("expands one row without affecting the others", async () => {
		render(<DataTable {...props} rowDetails={({ buyer }) => <p>Sold to {buyer}</p>} />);
		await user.click(screen.getByRole("button", { name: "Show details for Demio" }));

		expect(screen.getByText("Sold to Thoko")).toBeTruthy();
		expect(screen.queryByText("Sold to Grace")).toBeNull();

		const close = screen.getByRole("button", { name: "Hide details for Demio" });
		expect(document.getElementById(close.getAttribute("aria-controls") ?? "")?.textContent).toBe("Sold to Thoko");
		await user.click(close);
		expect(screen.queryByText("Sold to Thoko")).toBeNull();
	});

	it("totals every row, including those on other pages", () => {
		render(<DataTable {...props} pageSize={1} />);
		const total = screen.getByRole("row", { name: /^Total/ });
		expect(within(total).getByText("400")).toBeTruthy();
	});

	it("leaves out the totals row when there are no records", () => {
		render(<DataTable {...props} rows={[]} />);
		expect(screen.queryByText("Total")).toBeNull();
	});

	it("can be scrolled from the keyboard when its height is limited", () => {
		render(<DataTable {...props} maxHeight="10rem" />);
		expect(screen.getByRole("region", { name: "Cars" }).tabIndex).toBe(0);
	});
});

describe("LineItems", () => {
	const items: LineItem[] = [
		{ id: "a", description: "Car", quantity: 1, price: 100 },
		{ id: "b", description: "Storage", quantity: 3, price: 1.1 },
	];

	it("rounds each amount before adding it, so the total matches the lines", () => {
		expect(lineTotals(items, { taxRate: 0.165 })).toEqual({ subtotal: 103.3, tax: 17.04, total: 120.34 });
		expect(lineTotals([{ id: "a", description: "", quantity: 1, price: 1.005 }]).total).toBe(1.01);
		expect(lineTotals([{ id: "a", description: "", quantity: null, price: null }]).total).toBe(0);
	});

	it("updates the total and the form value as a quantity changes", async () => {
		const onValueChange = vi.fn();
		const { container } = render(
			<form>
				<LineItems name="items" currency="USD" defaultValue={items} onValueChange={onValueChange} />
			</form>,
		);
		const quantity = screen.getByRole("textbox", { name: "Quantity, item 1" });
		await user.clear(quantity);
		await user.type(quantity, "2");

		expect(onValueChange.mock.lastCall?.[1].total).toBe(203.3);
		const sent = JSON.parse(String(new FormData(container.querySelector("form")!).get("items")));
		expect(sent[0]).toEqual({ id: "a", description: "Car", quantity: 2, price: 100 });
	});

	it("moves the focus to a new row, and somewhere sensible after a removal", async () => {
		render(<LineItems currency="USD" />);
		await user.click(screen.getByRole("button", { name: "Add item" }));
		expect(document.activeElement).toBe(screen.getByRole("textbox", { name: "Description, item 1" }));

		await user.click(screen.getAllByRole("button", { name: "Remove item 1" })[0]!);
		expect(screen.getByText("No items added")).toBeTruthy();
		expect(document.activeElement).toBe(screen.getByRole("button", { name: "Add item" }));
	});
});

describe("PrintLayout", () => {
	it("prints with its title as the document name, then restores the page title", async () => {
		const titles: string[] = [];
		vi.stubGlobal("print", () => titles.push(document.title));
		document.title = "Cars";
		render(
			<PrintLayout title="Invoice 12" header="Car Imports">
				<p>Paid</p>
			</PrintLayout>,
		);

		await user.click(screen.getByRole("button", { name: "Print or save as PDF" }));
		expect(titles).toEqual(["Invoice 12"]);

		window.dispatchEvent(new Event("afterprint"));
		expect(document.title).toBe("Cars");
		vi.unstubAllGlobals();
	});
});
