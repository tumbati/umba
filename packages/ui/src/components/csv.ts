const separators = [",", ";", "\t"];
const quote = '"';

function separatorOf(text: string): string {
	const firstLine = text.split(/\r?\n/, 1)[0]?.replace(/"[^"]*"/g, "") ?? "";
	const count = (separator: string) => firstLine.split(separator).length;
	return separators.reduce((best, separator) => (count(separator) > count(best) ? separator : best));
}

/** Returns the rows of a CSV file. The separator can be a comma, a semicolon or a tab. */
export function parseCsv(source: string): string[][] {
	const text = source.replace(/^\uFEFF/, "");
	const separator = separatorOf(text);
	const rows: string[][] = [];
	let row: string[] = [];
	let cell = "";
	let quoted = false;

	const endCell = () => {
		row.push(cell.trim());
		cell = "";
	};
	const endRow = () => {
		endCell();
		rows.push(row);
		row = [];
	};

	for (let at = 0; at < text.length; at += 1) {
		const letter = text[at] ?? "";

		if (quoted) {
			if (letter !== quote) {
				cell += letter;
			} else if (text[at + 1] === quote) {
				cell += quote;
				at += 1;
			} else {
				quoted = false;
			}
		} else if (letter === quote && cell.trim() === "") {
			cell = "";
			quoted = true;
		} else if (letter === separator) {
			endCell();
		} else if (letter === "\n" || letter === "\r") {
			at += letter === "\r" && text[at + 1] === "\n" ? 1 : 0;
			endRow();
		} else {
			cell += letter;
		}
	}

	endRow();
	return rows.filter((cells) => cells.some(Boolean));
}

const startsFormula = /^[=+\-@\t\r](?!\d+(\.\d+)?$)/;

export function writeCsv(rows: readonly (readonly string[])[]): string {
	const write = (cell: string) => {
		const safe = startsFormula.test(cell) ? `'${cell}` : cell;
		return /[",;\t\r\n]/.test(safe) ? `"${safe.replaceAll(quote, quote + quote)}"` : safe;
	};

	return rows.map((cells) => cells.map(write).join(",")).join("\r\n");
}

/** Reads UTF-8, and falls back to the encoding that older spreadsheet applications use. */
export async function readCsv(file: Blob): Promise<string[][]> {
	const bytes = await file.arrayBuffer();

	try {
		return parseCsv(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
	} catch {
		return parseCsv(new TextDecoder("windows-1252").decode(bytes));
	}
}
