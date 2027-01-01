export const screens = [
	{ slug: "sign-in", title: "Sign in", description: "A sign-in form with loading and error states." },
	{ slug: "cars", title: "Car list", description: "A searchable list of cars with table and board views." },
	{ slug: "car", title: "Car details", description: "A car record with photos, costs, documents, messages and editable details." },
	{ slug: "settings", title: "Settings", description: "Grouped settings that are saved or discarded together." },
	{ slug: "checkout", title: "Checkout", description: "Delivery and payment options with an order summary." },
	{ slug: "invoice", title: "Invoice", description: "An invoice editor with a preview that can be printed or saved as a PDF." },
	{ slug: "import", title: "CSV import", description: "A guided import that matches columns and lists the errors to correct." },
] as const;

export type Screen = (typeof screens)[number];
export type ScreenSlug = Screen["slug"];
