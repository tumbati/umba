import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";
import { DateRangePicker, OtpInput } from "../src";

declare global {
	interface ImportMeta {
		glob: <Module>(pattern: string, options: { eager: true }) => Record<string, Module>;
	}
}

type Group = Record<string, ComponentType>;

const files = import.meta.glob<Record<string, Group>>("../../../apps/docs/app/examples/*.tsx", { eager: true });
const examples = Object.values(files).flatMap((groups) =>
	Object.entries(groups)
		.filter(([, group]) => Object.values(group).every((value) => typeof value === "function"))
		.flatMap(([group, parts]) => Object.entries(parts).map(([name, Example]) => ({ name: `${group}.${name}`, Example }))),
);

async function problemsIn(element: Element): Promise<string[]> {
	const { violations } = await axe.run(element, {
		runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
		rules: { "color-contrast": { enabled: false } },
		iframes: false,
		resultTypes: ["violations"],
	});

	return violations.flatMap(({ id, nodes }) => nodes.map(({ html }) => `${id}: ${html.slice(0, 160)}`));
}

describe("the examples", () => {
	it("are found", () => {
		expect(examples.length).toBeGreaterThan(100);
	});

	it.each(examples)("$name follows the accessibility rules", async ({ Example }) => {
		const { container } = render(<Example />);
		expect(await problemsIn(container)).toEqual([]);
	});
});

describe("accessible names", () => {
	it("names every box of a code", () => {
		render(<OtpInput length={2} aria-label="Verification code" />);
		expect(screen.getByRole("textbox", { name: "Verification code" })).toBeTruthy();
		expect(screen.getByRole("textbox", { name: "Character 2 of 2" })).toBeTruthy();
	});

	it("reads the selected range and names its calendar", async () => {
		render(<DateRangePicker aria-label="Period" value={{ from: "2027-01-04", to: "2027-01-08" }} onValueChange={() => {}} />);
		await userEvent.click(screen.getByRole("button", { name: "Period, 4 Jan 2027 to 8 Jan 2027" }));
		expect(screen.getByRole("dialog", { name: "Period" })).toBeTruthy();
		expect(screen.getByRole("button", { name: /Monday 4 January 2027, selected/ })).toBeTruthy();
	});
});
