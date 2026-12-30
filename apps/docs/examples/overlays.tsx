"use client";

import {
	Button,
	CommandPalette,
	ConfirmDialog,
	Dialog,
	DialogClose,
	Field,
	IconButton,
	Input,
	Kbd,
	NumberInput,
	Popover,
	Select,
	Sheet,
	Textarea,
	toast,
	Tooltip,
} from "@tumbati/tola-ui";
import { Bell, Car, FileText, Plus, Search, Settings } from "lucide-react";

const pause = () => new Promise<void>((resolve) => setTimeout(resolve, 1200));

export const dialog = {
	Default() {
		return (
			<Dialog
				trigger={<Button variant="primary">Add a car</Button>}
				title="Add a car"
				description="Copy the details from the dealer's page."
				form={<form onSubmit={(event) => event.preventDefault()} />}
				footer={
					<>
						<DialogClose />
						<Button type="submit" variant="primary">
							Add car
						</Button>
					</>
				}
			>
				<div className="grid gap-4">
					<Field label="Name" required>
						<Input placeholder="Toyota Axio" required />
					</Field>
					<div className="grid gap-4 sm:grid-cols-2">
						<Field label="Price">
							<NumberInput currency="USD" decimals={0} />
						</Field>
						<Field label="Fuel">
							<Select
								defaultValue="petrol"
								options={[
									{ value: "petrol", label: "Petrol" },
									{ value: "diesel", label: "Diesel" },
									{ value: "hybrid", label: "Hybrid" },
								]}
							/>
						</Field>
					</div>
					<Field label="Notes">
						<Textarea />
					</Field>
				</div>
			</Dialog>
		);
	},
	Sizes() {
		return (["sm", "md", "lg", "xl"] as const).map((size) => (
			<Dialog key={size} size={size} trigger={<Button>{size}</Button>} title={`The ${size} dialog`}>
				<p className="text-sm text-muted-foreground">The width changes and everything else stays the same.</p>
			</Dialog>
		));
	},
};

export const confirmDialog = {
	Default() {
		return (
			<ConfirmDialog
				trigger={<Button>Publish</Button>}
				title="Publish this price list?"
				description="Dealers see the new prices at once."
				confirmLabel="Publish"
				onConfirm={async () => {
					await pause();
					toast.success("Price list published");
				}}
			/>
		);
	},
	TypeToConfirm() {
		return (
			<ConfirmDialog
				danger
				trigger={<Button variant="danger">Delete project</Button>}
				title="Delete this project?"
				description="Every record and file in it is removed. This cannot be undone."
				typeToConfirm="car-imports"
				confirmLabel="Delete project"
				onConfirm={pause}
			/>
		);
	},
};

export const sheet = {
	Sides() {
		return (["right", "left", "bottom"] as const).map((side) => (
			<Sheet
				key={side}
				side={side}
				trigger={<Button>Open from the {side}</Button>}
				title="Shipment details"
				description="Swipe or press Escape to close."
				footer={<Button variant="primary">Save</Button>}
			>
				<Field label="Vessel">
					<Input defaultValue="Morning Lily" />
				</Field>
			</Sheet>
		));
	},
};

export const popover = {
	Default() {
		return (
			<Popover trigger={<Button>Exchange rate</Button>} title="Exchange rate" description="Used for every estimate.">
				<Field label="Kwacha for one dollar">
					<NumberInput defaultValue={1734} />
				</Field>
			</Popover>
		);
	},
};

export const tooltip = {
	Default() {
		return (
			<>
				<Tooltip label="Notifications" shortcut="N">
					<IconButton label="Notifications" title={undefined} variant="secondary">
						<Bell aria-hidden="true" />
					</IconButton>
				</Tooltip>
				<Tooltip side="right" label="The rate was last checked this morning.">
					<Button>Hover or focus</Button>
				</Tooltip>
			</>
		);
	},
};

export const toasts = {
	Kinds() {
		return (
			<>
				<Button onClick={() => toast("Draft saved")}>Neutral</Button>
				<Button onClick={() => toast.success("Car added", { description: "Toyota Axio is in your list." })}>Success</Button>
				<Button onClick={() => toast.error("The rate could not be loaded", { description: "Check your connection." })}>
					Error
				</Button>
			</>
		);
	},
	Action() {
		return (
			<Button
				onClick={() =>
					toast("Car archived", { action: { label: "Undo", onClick: () => toast.success("Car restored") } })
				}
			>
				Archive
			</Button>
		);
	},
	Promise() {
		return (
			<Button
				onClick={() =>
					void toast.promise(pause(), {
						loading: "Exporting",
						success: "Export ready",
						error: "The export failed",
					})
				}
			>
				Export
			</Button>
		);
	},
};

export const commandPalette = {
	Default() {
		return (
			<CommandPalette
				trigger={
					<Button className="w-full max-w-72 justify-start font-normal text-muted-foreground">
						<Search aria-hidden="true" />
						Search
						<Kbd className="ml-auto">Ctrl K</Kbd>
					</Button>
				}
				groups={[
					{
						label: "Actions",
						items: [
							{ id: "new", label: "Add a car", icon: <Plus aria-hidden="true" />, shortcut: "C", onSelect: () => toast("Add a car") },
							{
								id: "report",
								label: "Export a report",
								icon: <FileText aria-hidden="true" />,
								keywords: ["download", "pdf"],
								onSelect: () => toast("Export a report"),
							},
						],
					},
					{
						label: "Go to",
						items: [
							{ id: "cars", label: "Cars", icon: <Car aria-hidden="true" />, onSelect: () => toast("Cars") },
							{ id: "settings", label: "Settings", icon: <Settings aria-hidden="true" />, onSelect: () => toast("Settings") },
						],
					},
				]}
			/>
		);
	},
};
