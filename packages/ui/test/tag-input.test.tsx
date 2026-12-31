import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Field, TagInput } from "../src";

const user = userEvent.setup();

describe("TagInput", () => {
	const field = () => screen.getByRole("textbox", { name: "Emails" });
	const email = (value: string) => (value.includes("@") ? null : `${value} is not valid.`);

	function setup(props: Partial<Parameters<typeof TagInput>[0]> = {}) {
		const onValueChange = vi.fn();
		const { container } = render(
			<form>
				<Field label="Emails">
					<TagInput name="emails" onValueChange={onValueChange} {...props} />
				</Field>
			</form>,
		);
		const form = container.querySelector("form")!;
		return { onValueChange, form, sent: () => new FormData(form).getAll("emails") };
	}

	it("adds with Enter, a comma or on leaving the field, and posts each value", async () => {
		const { sent } = setup();
		await user.type(field(), "a@b.c{Enter}d@e.f,g@h.i");
		await user.tab();
		expect(sent()).toEqual(["a@b.c", "d@e.f", "g@h.i"]);
	});

	it("divides a pasted list and keeps what is not valid for correction", () => {
		const { sent, form } = setup({ validate: email });
		fireEvent.change(field(), { target: { value: "a@b.c; wrong; d@e.f" } });
		expect(sent()).toEqual(["a@b.c", "d@e.f"]);
		expect(field()).toHaveProperty("value", "wrong");
		expect(screen.getByRole("alert").textContent).toBe("wrong is not valid.");
		expect(form.checkValidity()).toBe(false);
	});

	it("refuses a repeated value, and one over the limit", async () => {
		const { sent } = setup({ max: 2, defaultValue: ["a@b.c"] });
		await user.type(field(), "A@B.C{Enter}");
		expect(screen.getByRole("alert").textContent).toBe("A@B.C has already been added.");

		await user.clear(field());
		await user.type(field(), "x{Enter}y{Enter}");
		expect(screen.getByRole("alert").textContent).toBe("The limit is 2 values.");
		expect(sent()).toEqual(["a@b.c", "x"]);
	});

	it("removes with Backspace or its button, and is required only while empty", async () => {
		const { form, sent } = setup({ required: true, defaultValue: ["a", "b"] });
		expect(form.checkValidity()).toBe(true);
		await user.click(screen.getByRole("button", { name: "Remove a" }));
		expect(document.activeElement).toBe(field());
		await user.keyboard("{Backspace}");
		expect(sent()).toEqual([]);
		expect(form.checkValidity()).toBe(false);
	});
});
