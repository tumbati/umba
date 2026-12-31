type ExampleFile = "actions" | "forms" | "overlays" | "data" | "feedback";

export interface Entry {
	slug: string;
	title: string;
	description: string;
	file: ExampleFile;
	name: string;
	sources: string[];
}

const entry = (file: ExampleFile, name: string, title: string, description: string, ...sources: string[]): Entry => {
	const slug = name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	return { slug, title, description, file, name, sources: sources.length > 0 ? sources : [slug] };
};

export const catalog: { label: string; entries: Entry[] }[] = [
	{
		label: "Actions",
		entries: [
			entry("actions", "button", "Button", "Starts an action. One primary button per view is enough."),
			entry("actions", "textLink", "Text link", "Takes the person to another page from within a sentence."),
			entry("actions", "menu", "Menu", "Offers a list of actions from a button, a table row or a right-click."),
			entry("actions", "segmentedControl", "Segmented control", "Switches between a few views of the same thing."),
			entry("actions", "copy", "Copy", "Copies a value and says when it is done."),
		],
	},
	{
		label: "Forms",
		entries: [
			entry("forms", "field", "Field", "Ties a label, a hint and an error to any control placed inside it."),
			entry("forms", "input", "Input", "Takes a line of text, a search, a password or a longer note.", "input", "textarea"),
			entry("forms", "numberInput", "Number input", "Takes a quantity or an amount and formats it for the reader."),
			entry("forms", "select", "Select", "Chooses from a short list."),
			entry("forms", "combobox", "Combobox", "Chooses from a long list by typing. The list can come from a server.", "combobox", "country-select"),
			entry("forms", "datePicker", "Date picker", "Takes a day or a range, typed or picked from a calendar."),
			entry("forms", "choices", "Checkbox, radio and switch", "Turns options on, or chooses one of a few.", "checkbox", "radio-group", "switch"),
			entry("forms", "slider", "Slider", "Sets an approximate value within a range."),
			entry("forms", "specialInputs", "Phone and one-time code", "Takes phone numbers and verification codes.", "phone-input", "otp-input"),
			entry("forms", "fileUpload", "File upload", "Takes files by dropping or browsing, and checks them at once."),
		],
	},
	{
		label: "Overlays",
		entries: [
			entry("overlays", "dialog", "Dialog", "Holds a short task over the page. One component takes the trigger, the title and the buttons."),
			entry("overlays", "confirmDialog", "Confirm dialog", "Asks before something that is hard to undo, and shows progress."),
			entry("overlays", "sheet", "Sheet", "Slides in from an edge and keeps the page in view."),
			entry("overlays", "popover", "Popover", "Shows a small panel beside the control that opened it."),
			entry("overlays", "tooltip", "Tooltip", "Names a control or adds a short detail."),
			entry("overlays", "toasts", "Toast", "Says what just happened without stopping the work.", "toast"),
			entry("overlays", "commandPalette", "Command palette", "Finds any page or action from the keyboard."),
		],
	},
	{
		label: "Data",
		entries: [
			entry("data", "dataTable", "Data table", "Sorts, pages, selects and acts on rows held by the page or by a server.", "data-table", "filter-menu"),
			entry("data", "charts", "Charts", "Draws trends, comparisons and shares in colours checked for colour blindness.", "chart"),
			entry("data", "stat", "Stat", "Shows headline figures and how they changed."),
			entry("data", "card", "Card", "Groups related content. A title or footer sets the panel in a tray."),
			entry("data", "badge", "Badge", "Shows a state in one word."),
			entry("data", "avatar", "Avatar", "Shows a person by picture or initials."),
			entry("data", "descriptionList", "Description list", "Lists the details of one record."),
			entry("data", "timeline", "Timeline", "Lists events in the order they happened."),
		],
	},
	{
		label: "Navigation",
		entries: [
			entry("feedback", "appShell", "App shell", "Frames an application with its navigation and header."),
			entry("feedback", "pageHeader", "Page header", "Names the page and holds its main actions."),
			entry("feedback", "tabs", "Tabs", "Splits a page into parts, shown one at a time."),
			entry("feedback", "breadcrumbs", "Breadcrumbs", "Shows where the page sits and the way back up."),
			entry("feedback", "steps", "Steps", "Shows progress through a task with several parts."),
			entry("feedback", "pagination", "Pagination", "Moves through a long list."),
			entry("feedback", "accordion", "Accordion", "Hides detail until it is asked for."),
		],
	},
	{
		label: "Feedback",
		entries: [
			entry("feedback", "alert", "Alert", "Tells the person something they need before they carry on."),
			entry("feedback", "emptyState", "Empty state", "Explains an empty list and offers the next step."),
			entry("feedback", "progress", "Progress and loading", "Shows that work is under way and how far it has gone.", "progress", "spinner", "skeleton"),
			entry("feedback", "typography", "Keys, code and separators", "Sets small pieces of text apart.", "kbd", "copy", "separator"),
			entry("feedback", "typeset", "Typeset", "Styles rendered markdown and other plain HTML."),
			entry("feedback", "theme", "Theme", "Switches between light, dark and the device's own setting."),
		],
	},
];

export const entries = catalog.flatMap((group) => group.entries);
