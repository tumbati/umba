"use client";

import { ArrowRight, Download, Trash2 } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Alert } from "./alert";
import { Button, IconButton } from "./button";
import { cn } from "./cn";
import { readCsv, writeCsv } from "./csv";
import { EmptyState } from "./empty-state";
import { RequiredMark } from "./field";
import { FileUpload } from "./file-upload";
import { Input } from "./input";
import { Pagination } from "./pagination";
import { Select } from "./select";
import { Steps } from "./steps";
import { Switch } from "./switch";
import { trayClass, trayPanelClass } from "./styles";

export interface ImportField {
	key: string;
	label: string;
	required?: boolean;
	hint?: string;
	/** Other headings that match this field, such as "Client" for "Buyer". */
	aliases?: readonly string[];
	/** An example value for the template file. */
	example?: string;
	/** Returns an error message, or nothing when the value is valid. */
	validate?: (value: string) => string | null | undefined;
}

type Row = { number: number; values: Record<string, string> };
type Matches = Record<string, string>;

const pageSize = 20;
const notImported = "none";
const steps = [{ label: "Upload file" }, { label: "Match columns" }, { label: "Review records" }];

const plain = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

function matchColumns(fields: readonly ImportField[], headings: readonly string[]): Matches {
	const taken = new Set<number>();
	const entries = fields.map(({ key, label, aliases = [] }) => {
		const names = [key, label, ...aliases].map(plain);
		const index = headings.findIndex((heading, at) => !taken.has(at) && names.includes(plain(heading)));
		taken.add(index);
		return [key, index === -1 ? notImported : String(index)];
	});

	return Object.fromEntries(entries);
}

function problemWith(field: ImportField, value: string): string | null {
	if (!value.trim()) {
		return field.required ? `Enter a value for ${field.label.toLowerCase()}.` : null;
	}

	return field.validate?.(value) ?? null;
}

function download(name: string, content: string) {
	const link = document.createElement("a");
	link.href = URL.createObjectURL(new Blob([content], { type: "text/csv;charset=utf-8" }));
	link.download = name;
	link.click();
	setTimeout(() => URL.revokeObjectURL(link.href));
}

export function ImportWizard({
	fields,
	onImport,
	templateName,
	maxRows = 5000,
	doneAction,
	className,
}: {
	fields: readonly ImportField[];
	/** Receives one object per record, with a value for each field key. A rejected promise keeps the records for another attempt. */
	onImport: (records: Record<string, string>[]) => unknown;
	/** Adds a button that downloads a template with this file name, such as "cars.csv". */
	templateName?: string;
	maxRows?: number;
	/** Displayed after the import, such as a link to the new records. */
	doneAction?: ReactNode;
	className?: string;
}) {
	const [step, setStep] = useState(0);
	const [problem, setProblem] = useState<string | null>(null);
	const [headings, setHeadings] = useState<string[]>([]);
	const [cells, setCells] = useState<string[][]>([]);
	const [matches, setMatches] = useState<Matches>({});
	const [rows, setRows] = useState<Row[]>([]);
	const [saving, setSaving] = useState(false);
	const [imported, setImported] = useState<number | null>(null);

	const unmatched = fields.filter(({ key, required }) => required && matches[key] === notImported);

	async function open([file]: File[]) {
		setProblem(null);

		if (!file) {
			return;
		}

		try {
			const [first = [], ...rest] = await readCsv(file);

			if (rest.length === 0) {
				setProblem("The file has no records. It needs a row of headings followed by at least one record.");
			} else if (rest.length > maxRows) {
				setProblem(`The file has ${rest.length.toLocaleString()} records. The limit is ${maxRows.toLocaleString()}.`);
			} else {
				setHeadings(first);
				setCells(rest);
				setMatches(matchColumns(fields, first));
				setStep(1);
			}
		} catch {
			setProblem("Unable to read the file. Save it as a CSV file and try again.");
		}
	}

	function review() {
		setRows(
			cells.map((row, index) => ({
				number: index + 2,
				values: Object.fromEntries(fields.map(({ key }) => [key, row[Number(matches[key])] ?? ""])),
			})),
		);
		setProblem(null);
		setStep(2);
	}

	async function save() {
		setSaving(true);
		setProblem(null);

		try {
			await onImport(rows.map(({ values }) => values));
			setImported(rows.length);
		} catch {
			setProblem("Unable to import the records. Try again.");
		} finally {
			setSaving(false);
		}
	}

	function restart() {
		setStep(0);
		setImported(null);
		setProblem(null);
	}

	if (imported !== null) {
		return (
			<div role="status" className={cn(trayPanelClass, "rounded-xl", className)}>
				<EmptyState
					title={`${imported.toLocaleString()} ${imported === 1 ? "record" : "records"} imported`}
					action={
						<div className="flex flex-wrap justify-center gap-2">
							<Button onClick={restart}>Import another file</Button>
							{doneAction}
						</div>
					}
				/>
			</div>
		);
	}

	return (
		<div className={cn("grid min-w-0 grid-cols-1 gap-6", className)}>
			<Steps label="Import progress" steps={steps} current={step} />
			{problem ? <Alert tone="danger">{problem}</Alert> : null}
			{step === 0 ? (
				<div className="grid gap-3">
					<FileUpload accept={[".csv", ".tsv", ".txt"]} hint="CSV file with headings in the first row" onFilesChange={(files) => void open(files)} />
					{templateName ? (
						<Button
							size="sm"
							variant="ghost"
							className="justify-self-start"
							onClick={() => download(templateName, writeCsv([fields.map(({ label }) => label), fields.map(({ example = "" }) => example)]))}
						>
							<Download aria-hidden="true" />
							Download template
						</Button>
					) : null}
				</div>
			) : null}
			{step === 1 ? (
				<ColumnStep
					fields={fields}
					headings={headings}
					sample={cells[0] ?? []}
					matches={matches}
					onMatchesChange={setMatches}
					footer={
						<>
							<p className="mr-auto text-ui text-muted-foreground">
								{unmatched.length > 0 ? `Choose a column for ${unmatched.map(({ label }) => label.toLowerCase()).join(", ")}.` : null}
							</p>
							<Button variant="ghost" onClick={restart}>
								Choose another file
							</Button>
							<Button variant="primary" disabled={unmatched.length > 0} onClick={review}>
								Review records
							</Button>
						</>
					}
				/>
			) : null}
			{step === 2 ? (
				<ReviewStep
					fields={fields.filter(({ key }) => matches[key] !== notImported)}
					rows={rows}
					saving={saving}
					onRowsChange={setRows}
					onBack={() => setStep(1)}
					onSave={() => void save()}
				/>
			) : null}
		</div>
	);
}

function ColumnStep({
	fields,
	headings,
	sample,
	matches,
	onMatchesChange,
	footer,
}: {
	fields: readonly ImportField[];
	headings: readonly string[];
	sample: readonly string[];
	matches: Matches;
	onMatchesChange: (matches: Matches) => void;
	footer: ReactNode;
}) {
	const options = [
		{ value: notImported, label: "Do not import" },
		...headings.map((heading, index) => ({ value: String(index), label: heading || `Column ${index + 1}` })),
	];

	return (
		<div className={cn(trayClass, "min-w-0 rounded-xl")}>
			<ul className={cn(trayPanelClass, "divide-y")}>
				{fields.map(({ key, label, hint, required }) => (
					<li key={key} className="grid items-center gap-x-6 gap-y-2 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,16rem)_minmax(0,1fr)]">
						<div className="text-ui">
							<p className="font-medium">
								{label}
								{required ? <RequiredMark /> : null}
							</p>
							{hint ? <p className="text-muted-foreground">{hint}</p> : null}
						</div>
						<Select
							aria-label={`Column for ${label.toLowerCase()}`}
							options={options}
							value={matches[key] ?? notImported}
							onValueChange={(value) => onMatchesChange({ ...matches, [key]: value })}
						/>
						<p className="truncate text-ui text-muted-foreground">
							{matches[key] === notImported ? null : `Example ${sample[Number(matches[key])] || "is empty"}`}
						</p>
					</li>
				))}
			</ul>
			<div className="flex flex-wrap items-center justify-end gap-2 px-4 py-3">{footer}</div>
		</div>
	);
}

function ReviewStep({
	fields,
	rows,
	saving,
	onRowsChange,
	onBack,
	onSave,
}: {
	fields: readonly ImportField[];
	rows: readonly Row[];
	saving: boolean;
	onRowsChange: (rows: Row[]) => void;
	onBack: () => void;
	onSave: () => void;
}) {
	const failing = rows.filter(({ values }) => fields.some((field) => problemWith(field, values[field.key] ?? "")));
	const [listed, setListed] = useState(() => new Set(failing.map(({ number }) => number)));
	const [onlyErrors, setOnlyErrors] = useState(failing.length > 0);
	const [page, setPage] = useState(1);

	const filtered = onlyErrors ? rows.filter(({ number }) => listed.has(number)) : rows;
	const current = Math.min(page, Math.max(1, Math.ceil(filtered.length / pageSize)));
	const shown = filtered.slice((current - 1) * pageSize, current * pageSize);

	function update(number: number, key: string, value: string) {
		onRowsChange(rows.map((row) => (row.number === number ? { ...row, values: { ...row.values, [key]: value } } : row)));
	}

	function removeFailing() {
		const removed = new Set(failing.map(({ number }) => number));
		onRowsChange(rows.filter(({ number }) => !removed.has(number)));
		setOnlyErrors(false);
	}

	return (
		<div className={cn(trayClass, "min-w-0 rounded-xl")}>
			<div className="flex min-h-12 flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2.5 text-ui">
				<p role="status" className={cn("font-medium", failing.length > 0 && "text-destructive")}>
					{failing.length > 0
						? `${failing.length.toLocaleString()} of ${rows.length.toLocaleString()} records have errors`
						: `${rows.length.toLocaleString()} ${rows.length === 1 ? "record is" : "records are"} ready to import`}
				</p>
				{failing.length > 0 ? (
					<div className="flex flex-wrap items-center gap-4">
						<Switch
							label="Show errors only"
							checked={onlyErrors}
							onCheckedChange={(on) => {
								setListed(new Set(failing.map(({ number }) => number)));
								setOnlyErrors(on);
								setPage(1);
							}}
						/>
						<Button size="sm" variant="danger" onClick={removeFailing}>
							Remove records with errors
						</Button>
					</div>
				) : null}
			</div>
			<div className={cn(trayPanelClass, "relative overflow-x-auto")}>
				<table aria-label="Records to import" className="w-full text-left text-ui">
					<thead className="border-b text-muted-foreground">
						<tr className="*:px-3 *:py-2.5 *:font-medium *:whitespace-nowrap">
							<th scope="col">Row</th>
							{fields.map(({ key, label }) => (
								<th key={key} scope="col">
									{label}
								</th>
							))}
							<th scope="col">
								<span className="sr-only">Actions</span>
							</th>
						</tr>
					</thead>
					<tbody className="divide-y *:*:px-3 *:*:py-2 *:*:align-top">
						{shown.map(({ number, values }) => (
							<tr key={number}>
								<td className="pt-3.5! text-muted-foreground tabular-nums">{number}</td>
								{fields.map((field) => {
									const value = values[field.key] ?? "";
									const problem = problemWith(field, value);
									const problemId = `import-${field.key}-${number}`;

									return (
										<td key={field.key} className="min-w-44">
											<Input
												aria-label={`${field.label}, row ${number}`}
												aria-invalid={problem ? true : undefined}
												aria-describedby={problem ? problemId : undefined}
												value={value}
												disabled={saving}
												onValueChange={(next) => update(number, field.key, next)}
											/>
											{problem ? (
												<p id={problemId} className="mt-1 text-xs text-destructive">
													{problem}
												</p>
											) : null}
										</td>
									);
								})}
								<td className="w-px">
									<IconButton
										label={`Remove row ${number}`}
										disabled={saving}
										onClick={() => onRowsChange(rows.filter((row) => row.number !== number))}
									>
										<Trash2 aria-hidden="true" />
									</IconButton>
								</td>
							</tr>
						))}
						{shown.length === 0 ? (
							<tr>
								<td colSpan={fields.length + 2} className="py-8! text-center text-muted-foreground">
									No records to display
								</td>
							</tr>
						) : null}
					</tbody>
				</table>
			</div>
			{filtered.length > pageSize ? (
				<Pagination page={current} pageSize={pageSize} total={filtered.length} onPageChange={setPage} className="border-b px-4 py-2" />
			) : null}
			<div className="flex flex-wrap items-center justify-end gap-2 px-4 py-3">
				<Button variant="ghost" disabled={saving} onClick={onBack}>
					Back to columns
				</Button>
				<Button variant="primary" loading={saving} disabled={failing.length > 0 || rows.length === 0} onClick={onSave}>
					Import {rows.length.toLocaleString()} {rows.length === 1 ? "record" : "records"}
					<ArrowRight aria-hidden="true" />
				</Button>
			</div>
		</div>
	);
}
