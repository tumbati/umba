import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TreeView } from "../src";

const user = userEvent.setup();

describe("TreeView", () => {
	const items = [
		{ id: "assets", label: "Assets", items: [{ id: "cash", label: "Cash" }, { id: "stock", label: "Stock" }] },
		{ id: "income", label: "Income" },
	];
	const names = () => screen.getAllByRole("treeitem").map((row) => row.getAttribute("aria-label"));
	const focused = () => document.activeElement?.getAttribute("aria-label");

	it("is one tab stop that the arrow keys move through", async () => {
		render(<TreeView label="Accounts" items={items} />);
		await user.tab();
		expect(focused()).toBe("Assets");

		await user.keyboard("{ArrowRight}");
		expect(names()).toEqual(["Assets", "Cash", "Stock", "Income"]);

		await user.keyboard("{ArrowRight}{ArrowDown}");
		expect(focused()).toBe("Stock");

		await user.keyboard("{ArrowLeft}");
		expect(focused()).toBe("Assets");

		await user.keyboard("{ArrowLeft}{End}");
		expect(names()).toEqual(["Assets", "Income"]);
		expect(focused()).toBe("Income");
	});

	it("displays a count of zero", () => {
		render(<TreeView label="Accounts" items={[{ id: "empty", label: "Empty", detail: 0 }]} />);
		expect(screen.getByText("0")).toBeTruthy();
	});

	it("finds an item by its first letter", async () => {
		render(<TreeView label="Accounts" items={items} defaultExpanded={["assets"]} />);
		await user.tab();
		await user.keyboard("s");
		expect(focused()).toBe("Stock");
	});

	it("selects a row without expanding it, and expands it from the arrow", async () => {
		const onSelect = vi.fn();
		const onExpandedChange = vi.fn();
		render(<TreeView label="Accounts" items={items} selected={null} onSelect={onSelect} onExpandedChange={onExpandedChange} />);
		await user.click(screen.getByText("Assets"));
		expect(onSelect).toHaveBeenCalledWith(items[0]);
		expect(onExpandedChange).not.toHaveBeenCalled();

		await user.click(screen.getByRole("treeitem", { name: "Assets" }).querySelector("svg")!);
		expect(onExpandedChange).toHaveBeenCalledWith(["assets"]);
		expect(onSelect).toHaveBeenCalledTimes(1);
	});

	it("keeps a tab stop when the focused item is hidden", async () => {
		const { rerender } = render(<TreeView label="Accounts" items={items} expanded={["assets"]} />);
		screen.getByRole("treeitem", { name: "Cash" }).focus();
		rerender(<TreeView label="Accounts" items={items} expanded={[]} />);
		expect(screen.getByRole("treeitem", { name: "Assets" }).tabIndex).toBe(0);
	});
});
