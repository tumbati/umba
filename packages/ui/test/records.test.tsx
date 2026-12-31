import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { type Column, DataTable } from "../src";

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
