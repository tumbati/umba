import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { type ImportField, ImportWizard, parseCsv, readCsv, writeCsv } from "../src";

const user = userEvent.setup();

beforeEach(() => {
	vi.stubGlobal(
		"DataTransfer",
		class {
			items = { add: () => {} };
			files = null;
		},
	);
});

describe("CSV files", () => {
	it("reads quoted cells that hold separators, quotes and line breaks", () => {
		expect(parseCsv('\uFEFFName,Note\r\n"Axio, 2019","He said ""yes"""\r\nDemio,"two\nlines"\r\n\r\n')).toEqual([
			["Name", "Note"],
			["Axio, 2019", 'He said "yes"'],
			["Demio", "two\nlines"],
		]);
	});

	it("finds the separator from the headings", () => {
		expect(parseCsv('"Name, full";Price\nAxio;5,2')).toEqual([
			["Name, full", "Price"],
			["Axio", "5,2"],
		]);
		expect(parseCsv("Name\tPrice\nAxio\t5")).toEqual([
			["Name", "Price"],
			["Axio", "5"],
		]);
	});

	it("writes cells that read back the same, and stops spreadsheets from running formulas", () => {
		const rows = [
			["Axio, 2019", 'a "b"'],
			["-5", "two\nlines"],
		];
		expect(parseCsv(writeCsv(rows))).toEqual(rows);
		expect(writeCsv([["=SUM(A1)"]])).toBe("'=SUM(A1)");
	});

	it("reads files saved in an older encoding", async () => {
		expect(await readCsv(new Blob([new Uint8Array([0x43, 0x61, 0x66, 0xe9])]))).toEqual([["Café"]]);
	});
});

describe("ImportWizard", () => {
	const fields: ImportField[] = [
		{ key: "name", label: "Car", required: true },
		{ key: "price", label: "Price", aliases: ["Cost"], validate: (value) => (Number(value) > 0 ? null : "Enter a number.") },
	];

	function upload(content: string) {
		const files = [new File([content], "cars.csv", { type: "text/csv" })];
		fireEvent.drop(screen.getByRole("button", { name: /Drop a file here/ }), { dataTransfer: { files } });
	}

	it("matches headings, asks for corrections and imports the corrected records", async () => {
		const onImport = vi.fn();
		render(<ImportWizard fields={fields} onImport={onImport} />);
		upload("car,Cost\nAxio,100\nDemio,cheap\n");

		await user.click(await screen.findByRole("button", { name: "Review records" }));
		expect(screen.getByRole("status").textContent).toBe("1 of 2 records have errors");
		expect(screen.queryByRole("textbox", { name: "Car, row 2" })).toBeNull();

		const price = screen.getByRole("textbox", { name: "Price, row 3" });
		await user.clear(price);
		await user.type(price, "250");
		expect(screen.getByRole("status").textContent).toBe("2 records are ready to import");

		await user.click(screen.getByRole("button", { name: "Import 2 records" }));
		expect(await screen.findByText("2 records imported")).toBeTruthy();
		expect(onImport).toHaveBeenCalledWith([
			{ name: "Axio", price: "100" },
			{ name: "Demio", price: "250" },
		]);
	});

	it("does not continue until every required field has a column", async () => {
		render(<ImportWizard fields={fields} onImport={vi.fn()} />);
		upload("Vehicle,Cost\nAxio,100\n");
		expect(await screen.findByText("Choose a column for car.")).toBeTruthy();
		expect(screen.getByRole("button", { name: "Review records" })).toHaveProperty("disabled", true);
	});

	it("explains a file with no records, and one that is too long", async () => {
		const { unmount } = render(<ImportWizard fields={fields} onImport={vi.fn()} />);
		upload("Car,Cost\n");
		expect((await screen.findByRole("alert")).textContent).toMatch(/no records/);
		unmount();

		render(<ImportWizard fields={fields} maxRows={1} onImport={vi.fn()} />);
		upload("Car\nAxio\nDemio\n");
		expect((await screen.findByRole("alert")).textContent).toMatch(/2 records. The limit is 1/);
	});

	it("keeps the records when the import fails", async () => {
		render(<ImportWizard fields={fields} onImport={() => Promise.reject(new Error())} />);
		upload("Car\nAxio\n");
		await user.click(await screen.findByRole("button", { name: "Review records" }));
		await user.click(screen.getByRole("button", { name: "Import 1 record" }));
		await waitFor(() => expect(screen.getByRole("alert").textContent).toBe("Unable to import the records. Try again."));
		expect(screen.getByRole("textbox", { name: "Car, row 2" })).toHaveProperty("value", "Axio");
	});
});
