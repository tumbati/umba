import {
	ActionMenu,
	Badge,
	Button,
	ButtonGroup,
	ContextMenu,
	CopyButton,
	CopyField,
	IconButton,
	Menu,
	SegmentedControl,
	TextLink,
	toast,
} from "@tumbati/umba-ui";
import { Archive, ChevronDown, Copy, LayoutGrid, List, Pencil, Plus, Settings, Share2, Trash2, UserPlus } from "lucide-react";
import { useState } from "react";

export const button = {
	Variants() {
		return (
			<>
				<Button variant="primary">Save changes</Button>
				<Button>Preview</Button>
				<Button variant="ghost">Cancel</Button>
				<Button variant="danger">Remove member</Button>
				<Button variant="danger-solid">Delete project</Button>
			</>
		);
	},
	Sizes() {
		return (
			<>
				<Button size="sm">Small</Button>
				<Button size="md">Medium</Button>
				<Button size="lg">Large</Button>
			</>
		);
	},
	Icons() {
		return (
			<>
				<Button variant="primary">
					<Plus aria-hidden="true" />
					Add a car
				</Button>
				<IconButton label="Settings">
					<Settings aria-hidden="true" />
				</IconButton>
				<IconButton label="Share" variant="secondary">
					<Share2 aria-hidden="true" />
				</IconButton>
			</>
		);
	},
	Loading() {
		const [loading, setLoading] = useState(false);

		return (
			<Button
				variant="primary"
				loading={loading}
				onClick={() => {
					setLoading(true);
					setTimeout(() => setLoading(false), 1500);
				}}
			>
				Send invoice
			</Button>
		);
	},
	Link() {
		return <Button render={<a href="/components/text-link" />}>View text link</Button>;
	},
	Group() {
		return (
			<ButtonGroup aria-label="Share">
				<Button>Copy link</Button>
				<IconButton label="More sharing options" variant="secondary">
					<ChevronDown aria-hidden="true" />
				</IconButton>
			</ButtonGroup>
		);
	},
};

export const textLink = {
	Default() {
		return (
			<p className="text-sm">
				Read the <TextLink href="/">introduction</TextLink> or visit{" "}
				<TextLink external href="https://base-ui.com">
					Base UI
				</TextLink>
				.
			</p>
		);
	},
};

export const menu = {
	Default() {
		return (
			<Menu
				trigger={
					<Button>
						Project
						<ChevronDown aria-hidden="true" />
					</Button>
				}
				items={[
					{ label: "Edit", icon: <Pencil aria-hidden="true" />, shortcut: "E", onSelect: () => toast("Editing project") },
					{ label: "Duplicate", icon: <Copy aria-hidden="true" />, shortcut: "D" },
					{
						label: "Share with",
						icon: <UserPlus aria-hidden="true" />,
						items: [{ label: "Finance" }, { label: "Operations" }],
					},
					"separator",
					{
						label: "Delete",
						icon: <Trash2 aria-hidden="true" />,
						danger: true,
						confirm: { title: "Delete this project?", description: "The project and its files will be deleted for all members." },
						onSelect: () => toast.success("Project deleted"),
					},
				]}
			/>
		);
	},
	Sections() {
		const [sort, setSort] = useState("Newest");

		return (
			<Menu
				trigger={<Button>Sort by {sort.toLowerCase()}</Button>}
				items={[
					{
						group: "Order",
						items: ["Newest", "Oldest", "Price"].map((label) => ({
							label,
							checked: sort === label,
							onSelect: () => setSort(label),
						})),
					},
				]}
			/>
		);
	},
	RowActions() {
		return <ActionMenu label="Actions for Toyota Axio" items={[{ label: "Edit" }, { label: "Archive" }]} />;
	},
	ContextMenu() {
		return (
			<ContextMenu items={[{ label: "Edit" }, { label: "Archive", icon: <Archive aria-hidden="true" /> }]}>
				<div className="grid h-28 w-full max-w-sm place-items-center rounded-xl border border-dashed text-ui text-muted-foreground">
					Right-click here
				</div>
			</ContextMenu>
		);
	},
};

export const segmentedControl = {
	Labels() {
		const [period, setPeriod] = useState("month");

		return (
			<SegmentedControl
				label="Period"
				value={period}
				onValueChange={setPeriod}
				options={[
					{ value: "week", label: "Week" },
					{ value: "month", label: "Month" },
					{ value: "year", label: "Year" },
				]}
			/>
		);
	},
	Icons() {
		const [view, setView] = useState("list");

		return (
			<SegmentedControl
				iconOnly
				size="sm"
				label="View"
				value={view}
				onValueChange={setView}
				options={[
					{ value: "list", label: "List", icon: <List aria-hidden="true" /> },
					{ value: "grid", label: "Grid", icon: <LayoutGrid aria-hidden="true" /> },
				]}
			/>
		);
	},
};

export const copy = {
	Button() {
		return (
			<>
				<Badge>TMB-2041</Badge>
				<CopyButton value="TMB-2041" label="Copy reference" />
			</>
		);
	},
	Field() {
		return <CopyField label="the invitation link" value="https://example.com/invite/8f2c1a" className="w-full max-w-sm" />;
	},
};
