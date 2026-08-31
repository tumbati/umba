export interface NavItem {
	slug: string;
	title: string;
}

export interface NavGroup {
	title: string;
	items: NavItem[];
}

export const navGroups: NavGroup[] = [
	{
		title: "Inputs & Forms",
		items: [
			{ slug: "input", title: "Input" },
			{ slug: "textarea", title: "Textarea" },
			{ slug: "number-input", title: "Number Input" },
			{ slug: "checkbox", title: "Checkbox" },
			{ slug: "switch", title: "Switch" },
			{ slug: "radio-group", title: "Radio Group" },
			{ slug: "select", title: "Select" },
			{ slug: "combobox", title: "Combobox" },
			{ slug: "search-select", title: "Search Select" },
			{ slug: "country-picker", title: "Country Picker" },
			{ slug: "date-picker", title: "Date Picker" },
			{ slug: "calendar", title: "Calendar" },
			{ slug: "slider", title: "Slider" },
			{ slug: "input-otp", title: "Input OTP" },
			{ slug: "input-group", title: "Input Group" },
			{ slug: "label", title: "Label" },
			{ slug: "field", title: "Field" },
		],
	},
	{
		title: "Actions",
		items: [
			{ slug: "button", title: "Button" },
			{ slug: "button-group", title: "Button Group" },
			{ slug: "toggle", title: "Toggle" },
			{ slug: "toggle-group", title: "Toggle Group" },
		],
	},
	{
		title: "Overlays & Menus",
		items: [
			{ slug: "dialog", title: "Dialog" },
			{ slug: "alert-dialog", title: "Alert Dialog" },
			{ slug: "confirm-dialog", title: "Confirm Dialog" },
			{ slug: "sheet", title: "Sheet" },
			{ slug: "drawer", title: "Drawer" },
			{ slug: "popover", title: "Popover" },
			{ slug: "dropdown-menu", title: "Dropdown Menu" },
			{ slug: "context-menu", title: "Context Menu" },
			{ slug: "menubar", title: "Menubar" },
			{ slug: "hover-card", title: "Hover Card" },
			{ slug: "tooltip", title: "Tooltip" },
			{ slug: "command", title: "Command" },
			{ slug: "action-menu", title: "Action Menu" },
		],
	},
	{
		title: "Feedback & Status",
		items: [
			{ slug: "toast", title: "Toast" },
			{ slug: "alert", title: "Alert" },
			{ slug: "skeleton", title: "Skeleton" },
			{ slug: "spinner", title: "Spinner" },
			{ slug: "progress", title: "Progress" },
			{ slug: "meter", title: "Meter" },
			{ slug: "empty-state", title: "Empty State" },
		],
	},
	{
		title: "Data Display",
		items: [
			{ slug: "table", title: "Table" },
			{ slug: "data-table", title: "Data Table" },
			{ slug: "pagination", title: "Pagination" },
			{ slug: "badge", title: "Badge" },
			{ slug: "avatar", title: "Avatar" },
			{ slug: "avatar-group", title: "Avatar Group" },
			{ slug: "card", title: "Card" },
			{ slug: "stat-card", title: "Stat Card" },
			{ slug: "timeline", title: "Timeline" },
			{ slug: "kbd", title: "Kbd" },
			{ slug: "image", title: "Image" },
			{ slug: "image-cropper", title: "Image Cropper" },
			{ slug: "attachment", title: "Attachment" },
			{ slug: "flag", title: "Flag" },
		],
	},
	{
		title: "Navigation",
		items: [
			{ slug: "breadcrumb", title: "Breadcrumb" },
			{ slug: "tabs", title: "Tabs" },
			{ slug: "navigation-menu", title: "Navigation Menu" },
			{ slug: "page-header", title: "Page Header" },
		],
	},
	{
		title: "Layout",
		items: [
			{ slug: "accordion", title: "Accordion" },
			{ slug: "collapsible", title: "Collapsible" },
			{ slug: "aspect-ratio", title: "Aspect Ratio" },
			{ slug: "resizable", title: "Resizable" },
			{ slug: "scroll-area", title: "Scroll Area" },
			{ slug: "separator", title: "Separator" },
			{ slug: "sidebar", title: "Sidebar" },
		],
	},
	{
		title: "Motion",
		items: [{ slug: "motion", title: "Motion" }],
	},
];

export const allNavItems: NavItem[] = navGroups.flatMap((group) => group.items);
