"use client";

import { DataTable, type ColumnDef } from "@tumbati/tola-ui";
import * as React from "react";

import { Demo, DemoSection } from "../demo";

interface Person {
	name: string;
	role: string;
	email: string;
}

const columns: ColumnDef<Person>[] = [
	{ accessorKey: "name", header: "Name" },
	{ accessorKey: "role", header: "Role" },
	{ accessorKey: "email", header: "Email" },
];

const people: Person[] = [
	{ name: "Amara Chen", role: "Engineer", email: "amara@tumbati.com" },
	{ name: "Blessing Okafor", role: "Designer", email: "blessing@tumbati.com" },
	{ name: "Chidi Nwosu", role: "Product", email: "chidi@tumbati.com" },
	{ name: "Dara Musa", role: "Engineer", email: "dara@tumbati.com" },
	{ name: "Efe Adeyemi", role: "Support", email: "efe@tumbati.com" },
];

const PAGE_SIZE = 3;

export default function DataTablePage() {
	const [page, setPage] = React.useState(1);
	const start = (page - 1) * PAGE_SIZE;
	const rows = people.slice(start, start + PAGE_SIZE);

	return (
		<Demo title="Data Table" description="A headless-table-backed table with columns, rows, and pagination.">
			<DemoSection label="Default" className="rounded-lg border border-border bg-card p-4">
				<DataTable
					columns={columns}
					data={rows}
					pagination={{ page, total: people.length, pageSize: PAGE_SIZE, onPageChange: setPage }}
				/>
			</DemoSection>
			<DemoSection label="Empty" className="rounded-lg border border-border bg-card p-4">
				<DataTable columns={columns} data={[]} empty="No teammates yet." />
			</DemoSection>
		</Demo>
	);
}
