import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import {
	ActionMenu,
	Breadcrumbs,
	Button,
	CheckboxGroup,
	Combobox,
	CommandPalette,
	ConfirmDialog,
	type Column,
	DataTable,
	DatePicker,
	Dialog,
	DialogClose,
	Field,
	Input,
	MultiCombobox,
	NumberInput,
	RadioGroup,
	SegmentedControl,
	Select,
	Switch,
	Tabs,
	Textarea,
	Typeset,
	cn,
	readDate,
} from "../src";
import { PhoneInput } from "../src/components/phone-input";

const user = userEvent.setup();

function posted(form: HTMLElement): Record<string, FormDataEntryValue[]> {
	const data = new FormData(form as HTMLFormElement);
	return Object.fromEntries([...new Set(data.keys())].map((key) => [key, data.getAll(key)]));
}

describe("Button", () => {
	it("cannot be pressed while it is loading", async () => {
		const press = vi.fn();
		render(
			<Button loading onClick={press}>
				Save
			</Button>,
		);

		await user.click(screen.getByRole("button", { name: "Save" }));
		expect(press).not.toHaveBeenCalled();
	});

	it("stays a link when it renders one", () => {
		render(<Button render={<a href="/cars" />}>Cars</Button>);
		expect(screen.getByRole("link", { name: "Cars" }).getAttribute("href")).toBe("/cars");
		expect(screen.queryByRole("button")).toBeNull();
	});
});

describe("Field", () => {
	it.each([
		["Input", <Input key="a" />],
		["Input with a prefix", <Input key="b" prefix="MWK" />],
		["Textarea", <Textarea key="c" />],
		["NumberInput", <NumberInput key="d" />],
		["DatePicker", <DatePicker key="e" />],
		["Select", <Select key="f" options={[{ value: "a", label: "A" }]} />],
		["Combobox", <Combobox key="g" options={[]} />],
	])("names %s, describes its error and marks it invalid", (_, control) => {
		render(
			<Field label="Amount" error="Enter an amount.">
				{control}
			</Field>,
		);

		const input = screen.getByLabelText("Amount");
		const described = (input.getAttribute("aria-describedby") ?? "").split(" ").map((id) => document.getElementById(id));

		expect(input.getAttribute("aria-invalid")).toBe("true");
		expect(described.some((node) => node?.textContent === "Enter an amount.")).toBe(true);
	});

	it("labels a switch and shows its state", async () => {
		render(<Switch label="Email alerts" />);
		const control = screen.getByRole("switch", { name: "Email alerts" });
		await user.click(screen.getByText("Email alerts"));
		expect(control.getAttribute("aria-checked")).toBe("true");
	});
});

describe("Breadcrumbs", () => {
	it("marks only the last crumb as the current page", () => {
		render(<Breadcrumbs items={[{ label: "Components" }, { label: "Dialog" }]} />);

		expect(screen.getByText("Dialog").getAttribute("aria-current")).toBe("page");
		expect(screen.getByText("Components").getAttribute("aria-current")).toBeNull();
	});
});

describe("groups of choices", () => {
	it("names the group and each radio, and posts the chosen value", async () => {
		render(
			<form aria-label="Fuel">
				<Field label="Fuel" hint="Shown on the invoice.">
					<RadioGroup name="fuel" options={[{ value: "petrol", label: "Petrol" }, { value: "diesel", label: "Diesel" }]} />
				</Field>
			</form>,
		);

		expect(screen.getByRole("radiogroup", { name: "Fuel" })).toBeTruthy();
		await user.click(screen.getByText("Diesel"));
		expect(screen.getByRole("radio", { name: "Diesel" }).getAttribute("aria-checked")).toBe("true");
		expect(posted(screen.getByRole("form"))).toEqual({ fuel: ["diesel"] });
	});

	it("names the group and each checkbox, and reports what is ticked", async () => {
		const change = vi.fn();
		render(
			<Field label="Extras">
				<CheckboxGroup onValueChange={change} options={[{ value: "tow", label: "Tow bar" }, { value: "rack", label: "Roof rack" }]} />
			</Field>,
		);

		expect(screen.getByRole("group", { name: "Extras" })).toBeTruthy();
		await user.click(screen.getByRole("checkbox", { name: "Roof rack" }));
		expect(change.mock.calls[0]?.[0]).toEqual(["rack"]);
	});
});

describe("Dialog", () => {
	it("opens from its trigger, names itself, wraps the form and closes", async () => {
		const submit = vi.fn((event: React.FormEvent) => event.preventDefault());
		render(
			<Dialog
				trigger={<Button>Edit</Button>}
				title="Edit profile"
				description="Changes are saved at once."
				form={<form aria-label="Profile" onSubmit={submit} />}
				footer={
					<>
						<DialogClose />
						<Button type="submit">Save</Button>
					</>
				}
			>
				<Field label="Name">
					<Input name="name" defaultValue="Amara" />
				</Field>
			</Dialog>,
		);

		await user.click(screen.getByRole("button", { name: "Edit" }));
		expect(await screen.findByRole("dialog", { name: "Edit profile" })).toBeTruthy();
		await user.click(screen.getByRole("button", { name: "Save" }));
		expect(submit).toHaveBeenCalledOnce();
		expect(posted(screen.getByRole("form"))).toEqual({ name: ["Amara"] });
		await user.click(screen.getByRole("button", { name: "Cancel" }));
		await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
	});
});

describe("ConfirmDialog", () => {
	it("waits for the typed text, then for the work to finish", async () => {
		let finish = () => {};
		const work = vi.fn(() => new Promise<void>((resolve) => { finish = resolve; }));
		render(
			<ConfirmDialog
				danger
				title="Delete the project?"
				confirmLabel="Delete"
				typeToConfirm="cars"
				trigger={<Button>Remove</Button>}
				onConfirm={work}
			/>,
		);

		await user.click(screen.getByRole("button", { name: "Remove" }));
		const confirm = await screen.findByRole("button", { name: "Delete" });
		expect(confirm.hasAttribute("disabled")).toBe(true);

		await user.type(screen.getByRole("textbox"), "cars");
		await user.click(confirm);
		expect(work).toHaveBeenCalledOnce();
		expect(confirm.getAttribute("aria-busy")).toBe("true");

		finish();
		await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
	});
});

describe("Menu", () => {
	it("asks before an action that needs confirming", async () => {
		const remove = vi.fn();
		render(
			<ActionMenu
				label="Actions"
				items={[false, { label: "Delete", danger: true, confirm: { title: "Delete this car?" }, onSelect: remove }]}
			/>,
		);

		await user.click(screen.getByRole("button", { name: "Actions" }));
		await user.click(await screen.findByRole("menuitem", { name: "Delete" }));
		const dialog = await screen.findByRole("alertdialog", { name: "Delete this car?" });
		expect(remove).not.toHaveBeenCalled();
		await user.click(within(dialog).getByRole("button", { name: "Delete" }));
		expect(remove).toHaveBeenCalledOnce();
	});

	it("draws nothing when there is nothing to offer", () => {
		const { container } = render(<ActionMenu label="Actions" items={[false, null]} />);
		expect(container.innerHTML).toBe("");
	});
});

const towns = ["Lilongwe", "Blantyre", "Mzuzu"].map((label) => ({ value: label.toLowerCase(), label }));

describe("choosing", () => {
	it("posts the value of a select", async () => {
		render(
			<form aria-label="Town">
				<Select aria-label="Town" name="town" options={towns} />
			</form>,
		);

		await user.click(screen.getByRole("combobox"));
		await user.click(await screen.findByRole("option", { name: "Mzuzu" }));
		expect(posted(screen.getByRole("form"))).toEqual({ town: ["mzuzu"] });
	});

	it("narrows a combobox and posts the value", async () => {
		render(
			<form aria-label="Town">
				<Combobox aria-label="Town" name="town" options={towns} />
			</form>,
		);

		await user.type(screen.getByRole("combobox"), "blan");
		await waitFor(() => expect(screen.getAllByRole("option")).toHaveLength(1));
		await user.click(screen.getByRole("option", { name: "Blantyre" }));
		await waitFor(() => expect(posted(screen.getByRole("form"))).toEqual({ town: ["blantyre"] }));
		expect(screen.getByRole<HTMLInputElement>("combobox").value).toBe("Blantyre");
	});

	it("searches a server and adds what is missing", async () => {
		const search = vi.fn(async (query: string) => towns.filter((town) => town.value.includes(query.toLowerCase())));
		const create = vi.fn(async (label: string) => ({ value: "new", label }));
		const change = vi.fn();
		render(<Combobox aria-label="Town" search={search} onCreate={create} onValueChange={change} />);

		await user.type(screen.getByRole("combobox"), "Zomba");
		await user.click(await screen.findByRole("option", { name: /Add “Zomba”/ }));
		await waitFor(() => expect(change).toHaveBeenCalledWith({ value: "new", label: "Zomba" }));
		expect(create).toHaveBeenCalledWith("Zomba");
	});

	it("posts every value of a multiple combobox and removes one", async () => {
		render(
			<form aria-label="Towns">
				<MultiCombobox aria-label="Towns" name="town" options={towns} defaultValue={towns.slice(0, 2)} />
			</form>,
		);

		expect(posted(screen.getByRole("form"))).toEqual({ town: ["lilongwe", "blantyre"] });
		await user.click(screen.getByRole("button", { name: "Remove Lilongwe" }));
		await waitFor(() => expect(posted(screen.getByRole("form"))).toEqual({ town: ["blantyre"] }));
	});

	it("changes a segmented control", async () => {
		const change = vi.fn();
		render(<SegmentedControl label="Town" options={towns} value="lilongwe" onValueChange={change} />);
		await user.click(screen.getByRole("radio", { name: "Mzuzu" }));
		expect(change).toHaveBeenCalledWith("mzuzu");
	});
});

describe("DatePicker", () => {
	it("posts a typed date in one format", async () => {
		render(
			<form aria-label="Day">
				<DatePicker aria-label="Day" name="day" />
			</form>,
		);

		await user.type(screen.getByRole("textbox"), "3/2/2026");
		await user.tab();
		expect(posted(screen.getByRole("form"))).toEqual({ day: ["2026-02-03"] });
		expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("3 Feb 2026");
	});

	it("does not accept a day that does not exist", () => {
		expect(readDate("31/2/2026")).toBeUndefined();
	});
});

describe("PhoneInput", () => {
	it("posts the international number", async () => {
		render(
			<form aria-label="Phone">
				<PhoneInput aria-label="Phone" name="phone" defaultCountry="MW" />
			</form>,
		);

		await user.type(screen.getByRole("textbox"), "0991234567");
		expect(posted(screen.getByRole("form"))).toEqual({ phone: ["+265991234567"] });
	});
});

describe("Tabs", () => {
	it("shows the chosen panel", async () => {
		render(
			<Tabs
				tabs={[
					{ value: "a", label: "Overview", content: "First" },
					{ value: "b", label: "Activity", count: 3, content: "Second" },
				]}
			/>,
		);

		await user.click(screen.getByRole("tab", { name: /Activity/ }));
		expect((await screen.findByRole("tabpanel")).textContent).toBe("Second");
	});
});

describe("CommandPalette", () => {
	it("opens with the keyboard, finds by keyword and runs the command", async () => {
		const run = vi.fn();
		render(
			<CommandPalette
				groups={[
					{
						label: "Actions",
						items: [
							{ id: "a", label: "New car", onSelect: vi.fn() },
							{ id: "b", label: "Settings", keywords: ["preferences"], onSelect: run },
						],
					},
				]}
			/>,
		);

		await user.keyboard("{Control>}k{/Control}");
		await user.type(await screen.findByRole("combobox"), "prefer");
		await waitFor(() => expect(screen.getAllByRole("option")).toHaveLength(1));
		await user.keyboard("{Enter}");
		await waitFor(() => expect(run).toHaveBeenCalledOnce());
	});
});

interface Car {
	id: string;
	name: string;
	price: number | null;
}

const cars: Car[] = Array.from({ length: 12 }, (_, index) => ({
	id: String(index),
	name: `Car ${index}`,
	price: index === 3 ? null : 100 - index,
}));
const columns: Column<Car>[] = [
	{ key: "name", header: "Name", sort: true },
	{ key: "price", header: "Price", sort: true, align: "right" },
];
const names = () => screen.getAllByRole("row").slice(1).map((row) => within(row).getAllByRole("cell").map((cell) => cell.textContent).find((text) => text?.startsWith("Car")));

describe("DataTable", () => {
	it("sorts every row, puts missing values last and pages the result", async () => {
		render(<DataTable label="Cars" columns={columns} rows={cars} rowKey={(car) => car.id} pageSize={5} />);
		await user.click(screen.getByRole("button", { name: "Price" }));

		expect(names()[0]).toBe("Car 11");
		expect(screen.getByRole("columnheader", { name: "Price" }).getAttribute("aria-sort")).toBe("ascending");

		await user.click(screen.getByRole("button", { name: "Next page" }));
		await user.click(screen.getByRole("button", { name: "Next page" }));
		expect(names()).toEqual(["Car 0", "Car 3"]);
	});

	it("selects the page and keeps rows chosen on other pages", async () => {
		function Selectable() {
			const [selected, setSelected] = useState<ReadonlySet<string>>(new Set(["9"]));
			return (
				<DataTable
					label="Cars"
					columns={columns}
					rows={cars}
					rowKey={(car) => car.id}
					pageSize={5}
					selected={selected}
					onSelectedChange={setSelected}
				/>
			);
		}

		render(<Selectable />);
		await user.click(screen.getByRole("checkbox", { name: "Select every row on this page" }));
		expect(screen.getByRole("status").textContent).toBe("6 selected");
	});

	it("asks the server for its order and leaves the rows alone", async () => {
		const sort = vi.fn();
		render(
			<DataTable
				label="Cars"
				columns={columns}
				rows={cars}
				rowKey={(car) => car.id}
				server={{ page: 1, pageSize: 12, total: 40, onPageChange: vi.fn(), onSortChange: sort }}
			/>,
		);

		await user.click(screen.getByRole("button", { name: "Price" }));
		expect(sort).toHaveBeenCalledWith({ key: "price", direction: "asc" });
		expect(names()).toHaveLength(12);
		expect(names()[0]).toBe("Car 0");
	});
});

describe("Typeset", () => {
	it("marks its content for styling and keeps the caller's own classes", () => {
		render(
			<Typeset size="lg" className="max-w-prose" data-testid="article">
				<h2>Clearing a car</h2>
			</Typeset>,
		);

		const article = screen.getByTestId("article");
		expect(article.className).toBe("typeset max-w-prose");
		expect(article.dataset.size).toBe("lg");
	});
});

describe("cn", () => {
	it("lets a later shadow replace the one on solid buttons", () => {
		expect(cn("shadow-solid", "shadow-none")).toBe("shadow-none");
	});
});
