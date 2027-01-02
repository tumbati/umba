type ExampleFile = "actions" | "forms" | "overlays" | "data" | "feedback" | "records" | "capture" | "work";

export interface Entry {
	slug: string;
	title: string;
	description: string;
	file: ExampleFile;
	name: string;
	sources: string[];
}

const entry = (file: ExampleFile, name: string, title: string, description: string, ...sources: string[]): Entry => {
	const slug = name.replace(/Example$/, "").replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	return { slug, title, description, file, name, sources: sources.length > 0 ? sources : [slug] };
};

export const catalog: { label: string; entries: Entry[] }[] = [
	{
		label: "Actions",
		entries: [
			entry("actions", "button", "Button", "Starts an action. Use one primary button per view."),
			entry("actions", "textLink", "Text link", "Links to another page from within text."),
			entry("actions", "menu", "Menu", "Lists actions from a button, a table row or a right-click."),
			entry("actions", "segmentedControl", "Segmented control", "Switches between views of the same content."),
			entry("actions", "copy", "Copy", "Copies a value to the clipboard and confirms the result."),
		],
	},
	{
		label: "Forms",
		entries: [
			entry("forms", "field", "Field", "Connects a label, a hint and an error message to a form control."),
			entry("forms", "input", "Input", "Accepts text, search terms, passwords and longer notes.", "input", "textarea"),
			entry("forms", "numberInput", "Number input", "Accepts a quantity or a currency amount and formats it."),
			entry("forms", "select", "Select", "Selects one or more options from a short list."),
			entry("forms", "combobox", "Combobox", "Searches a long list of options, which can be loaded from a server.", "combobox", "country-select"),
			entry("forms", "datePicker", "Date picker", "Accepts a date or a date range, typed or selected from a calendar."),
			entry("forms", "timePicker", "Time picker", "Accepts a time, or a date and time together."),
			entry("forms", "checkbox", "Checkbox", "Turns an option on or off, or selects several options from a list."),
			entry("forms", "radioGroup", "Radio group", "Selects one option from a small set, as a list or as cards."),
			entry("forms", "switchExample", "Switch", "Turns a setting on or off immediately."),
			entry("forms", "slider", "Slider", "Selects an approximate value or range."),
			entry("forms", "phoneInput", "Phone input", "Accepts an international phone number and checks it."),
			entry("forms", "otpInput", "OTP input", "Accepts a one-time code or a PIN, with a box for each character."),
			entry("forms", "fileUpload", "File upload", "Accepts dropped or selected files and checks their type and size."),
			entry("forms", "inlineEdit", "Inline edit", "Edits a single value in place, without opening a dialog."),
			entry("forms", "saveBar", "Save bar", "Appears when a form has unsaved changes."),
			entry("records", "lineItems", "Line items", "Edits rows of items, quantities and prices with a running total."),
			entry("capture", "formWizard", "Form wizard", "Divides a long form into steps and checks each step before continuing."),
			entry("capture", "signaturePad", "Signature pad", "Collects a drawn or typed signature."),
			entry("capture", "sortableList", "Sortable list", "Reorders items by dragging or with the arrow keys."),
			entry("capture", "tagInput", "Tag input", "Accepts several free-text values, such as email addresses."),
		],
	},
	{
		label: "Overlays",
		entries: [
			entry("overlays", "dialog", "Dialog", "Opens a short task over the page."),
			entry("overlays", "confirmDialog", "Confirm dialog", "Asks for confirmation before an action and shows its progress."),
			entry("overlays", "sheet", "Sheet", "Opens a panel from the edge of the screen."),
			entry("overlays", "popover", "Popover", "Opens a small panel beside its trigger."),
			entry("overlays", "hoverCard", "Hover card", "Shows a summary of a person or a record beside its link."),
			entry("overlays", "tooltip", "Tooltip", "Describes a control on hover or focus."),
			entry("overlays", "toasts", "Toast", "Reports the result of an action in a temporary message.", "toast"),
			entry("overlays", "commandPalette", "Command palette", "Searches pages and actions from the keyboard."),
		],
	},
	{
		label: "Data",
		entries: [
			entry("data", "dataTable", "Data table", "Sorts, paginates, selects and expands rows held in the browser or on a server.", "data-table", "filter-menu"),
			entry("data", "charts", "Charts", "Displays trends, comparisons and proportions.", "chart"),
			entry("data", "stat", "Stat", "Displays key figures and how they have changed."),
			entry("data", "card", "Card", "Groups related content, with an optional title, actions and footer."),
			entry("data", "badge", "Badge", "Displays a short status label."),
			entry("data", "avatar", "Avatar", "Represents a person with a picture or initials."),
			entry("data", "descriptionList", "Description list", "Displays the details of a single record."),
			entry("data", "timeline", "Timeline", "Lists events with their dates and details."),
			entry("records", "treeView", "Tree view", "Displays nested items that can be expanded and selected."),
		],
	},
	{
		label: "Records and workflows",
		entries: [
			entry("work", "gallery", "Gallery", "Displays photos with thumbnails and a full-screen view."),
			entry("work", "documentViewer", "Document viewer", "Previews a PDF or an image beside its details."),
			entry("work", "scheduler", "Scheduler", "Displays events by week or month."),
			entry("work", "board", "Board", "Displays items by stage and moves them between stages."),
			entry("work", "conversation", "Conversation", "Displays messages between people and accepts replies."),
			entry("records", "printLayout", "Print layout", "Lays out invoices, receipts and reports for paper or PDF."),
			entry("capture", "importWizard", "Import wizard", "Imports records from a CSV file after matching columns and correcting errors."),
			entry("capture", "qrCodes", "QR code and scanner", "Displays a QR code for a record and scans codes with the camera.", "qr-code", "qr-scanner"),
			entry("records", "permissionTable", "Permission table", "Sets what each role can view, edit or delete."),
			entry("records", "changeHistory", "Change history", "Shows who changed a record, with the previous and new values."),
			entry("capture", "mapView", "Map view", "Displays places and a route on a map."),
		],
	},
	{
		label: "Navigation",
		entries: [
			entry("feedback", "appShell", "App shell", "Provides the navigation, header and content area of an application."),
			entry("feedback", "pageHeader", "Page header", "Displays the page title, description and main actions."),
			entry("feedback", "tabs", "Tabs", "Divides content into panels or links between related pages."),
			entry("feedback", "breadcrumbs", "Breadcrumbs", "Shows the location of the current page and links to its parent pages."),
			entry("feedback", "steps", "Steps", "Shows progress through a task with several stages."),
			entry("feedback", "pagination", "Pagination", "Navigates between pages of records."),
			entry("feedback", "accordion", "Accordion", "Expands and collapses sections of content."),
		],
	},
	{
		label: "Feedback",
		entries: [
			entry("feedback", "alert", "Alert", "Displays an important message within a page."),
			entry("feedback", "banner", "Banner", "Displays a message across the top of an application."),
			entry("feedback", "notifications", "Notifications", "Displays the unread count and lists recent notifications."),
			entry("feedback", "emptyState", "Empty state", "Explains why there is no content and offers an action."),
			entry("feedback", "progress", "Progress", "Shows how much of a task is complete, or how much of a limit is used."),
			entry("feedback", "spinner", "Spinner", "Shows that a short task is running."),
			entry("feedback", "skeleton", "Skeleton", "Holds the place of content while it loads."),
			entry("feedback", "kbd", "Kbd", "Displays a keyboard key or a shortcut."),
			entry("feedback", "code", "Code", "Displays code within text, or in a block with a copy button."),
			entry("feedback", "separator", "Separator", "Divides content with a horizontal or vertical line."),
			entry("feedback", "typeset", "Typeset", "Styles rendered Markdown and other plain HTML."),
			entry("feedback", "theme", "Theme", "Switches between light and dark, and changes the colours, greys and corners.", "theme", "theme-picker"),
		],
	},
];

export const entries = catalog.flatMap((group) => group.entries);
