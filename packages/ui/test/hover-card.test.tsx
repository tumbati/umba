import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { HoverCard } from "../src";

const link = <a href="#grace">Grace</a>;

describe("HoverCard", () => {
	it("opens from the keyboard, keeps the link and closes with Escape", async () => {
		render(
			<HoverCard trigger={link} delay={0}>
				Dealer in Lilongwe
			</HoverCard>,
		);
		expect(screen.queryByText("Dealer in Lilongwe")).toBeNull();

		await userEvent.tab();
		expect(screen.getByRole("link", { name: "Grace" }).getAttribute("href")).toBe("#grace");
		expect(await screen.findByText("Dealer in Lilongwe")).toBeTruthy();

		await userEvent.keyboard("{Escape}");
		await waitFor(() => expect(screen.queryByText("Dealer in Lilongwe")).toBeNull());
	});

	it("loads its content once, when it first opens", async () => {
		const load = vi.fn(async () => "Three cars");
		const card = (open: boolean) => <HoverCard trigger={link} open={open} load={load} />;
		const { rerender } = render(card(false));
		expect(load).not.toHaveBeenCalled();

		rerender(card(true));
		expect(await screen.findByText("Three cars")).toBeTruthy();

		rerender(card(false));
		rerender(card(true));
		expect(await screen.findByText("Three cars")).toBeTruthy();
		expect(load).toHaveBeenCalledTimes(1);
	});

	it("reports a failure and tries again the next time it opens", async () => {
		const load = vi.fn<() => Promise<string>>().mockRejectedValueOnce(new Error()).mockResolvedValue("Three cars");
		const card = (open: boolean) => <HoverCard trigger={link} open={open} load={load} />;
		const { rerender } = render(card(true));
		expect((await screen.findByRole("alert")).textContent).toBe("Unable to load the details.");

		rerender(card(false));
		await waitFor(() => expect(screen.queryByRole("alert")).toBeNull());
		rerender(card(true));
		expect(await screen.findByText("Three cars")).toBeTruthy();
	});
});
