import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { PermissionTable } from "../src";

const user = userEvent.setup();

describe("PermissionTable", () => {
	const props = {
		roles: [
			{ id: "editor", label: "Editor" },
			{ id: "owner", label: "Owner", locked: true },
		],
		actions: [
			{ id: "view", label: "View" },
			{ id: "edit", label: "Edit", requires: ["view"] },
			{ id: "delete", label: "Delete", requires: ["edit"] },
		],
		resources: [
			{ id: "cars", label: "Cars" },
			{ id: "reports", label: "Reports", actions: ["view"] },
		],
	};
	const box = (name: string) => screen.getByRole("checkbox", { name });

	it("turns on what an action depends on, and turns off what depends on it", async () => {
		const onValueChange = vi.fn();
		render(<PermissionTable {...props} onValueChange={onValueChange} />);

		await user.click(box("Delete, Cars"));
		expect(new Set(onValueChange.mock.lastCall?.[0].editor)).toEqual(new Set(["cars:view", "cars:edit", "cars:delete"]));

		await user.click(box("Edit, Cars"));
		expect(onValueChange.mock.lastCall?.[0].editor).toEqual(["cars:view"]);
	});

	it("changes a whole row, using only the actions it offers", async () => {
		const onValueChange = vi.fn();
		render(<PermissionTable {...props} onValueChange={onValueChange} />);
		await user.click(box("All permissions for Reports"));
		expect(onValueChange).toHaveBeenLastCalledWith({ editor: ["reports:view"] });
		expect(screen.queryByRole("checkbox", { name: "Edit, Reports" })).toBeNull();
		expect(screen.getByRole("status").textContent).toBe("1 of 4 permissions");
	});

	it("does not change a locked role, and still posts its permissions", async () => {
		const onValueChange = vi.fn();
		const { container } = render(
			<form>
				<PermissionTable {...props} name="allowed" defaultValue={{ owner: ["cars:view"] }} onValueChange={onValueChange} />
			</form>,
		);
		await user.click(screen.getByRole("radio", { name: "Owner" }));
		await user.click(box("Edit, Cars"));
		expect(onValueChange).not.toHaveBeenCalled();
		expect(new FormData(container.querySelector("form")!).getAll("allowed")).toEqual(["owner:cars:view"]);
	});
});
