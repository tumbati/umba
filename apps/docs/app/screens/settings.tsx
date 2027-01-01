import { Card, Field, Input, PageHeader, SaveBar, Select, Switch, Textarea, TimePicker, toast } from "@tumbati/umba-ui";
import { type FormEvent, type ReactNode, useState } from "react";
import { Frame } from "./frame";

const firstSettings = {
	name: "Lilongwe yard",
	currency: "MWK",
	about: "Open every day except Sunday.",
	opens: "08:00",
	closes: "17:00",
	arrivals: true,
	payments: true,
	summary: false,
};

const alerts = [
	{ name: "arrivals", label: "Arrivals", description: "Sent when a car reaches the port." },
	{ name: "payments", label: "Payments", description: "Sent when duty or freight is paid." },
	{ name: "summary", label: "Weekly summary", description: "Sent every Monday morning." },
] as const;

export default function Settings() {
	const [saved, setSaved] = useState(firstSettings);
	const [settings, setSettings] = useState(saved);
	const [saving, setSaving] = useState(false);
	const changed = JSON.stringify(settings) !== JSON.stringify(saved);
	const set =
		<Name extends keyof typeof settings>(name: Name) =>
		(value: (typeof settings)[Name]) =>
			setSettings((current) => ({ ...current, [name]: value }));

	async function save(event: FormEvent) {
		event.preventDefault();
		setSaving(true);
		await new Promise((resolve) => setTimeout(resolve, 700));
		setSaved(settings);
		setSaving(false);
		toast.success("Settings saved");
	}

	return (
		<Frame>
			<PageHeader title="Settings" description="Manage the yard details, opening hours and notifications." />
			<form onSubmit={save} className="grid min-w-0 gap-8">
				<Group title="Yard details" text="Displayed to buyers on estimates.">
					<div className="grid gap-4 sm:grid-cols-2">
						<Field label="Yard name" required>
							<Input required value={settings.name} onValueChange={set("name")} />
						</Field>
						<Field label="Currency">
							<Select
								value={settings.currency}
								onValueChange={set("currency")}
								options={[
									{ value: "MWK", label: "Malawian kwacha" },
									{ value: "USD", label: "US dollar" },
									{ value: "ZAR", label: "South African rand" },
								]}
							/>
						</Field>
						<Field label="Description" className="sm:col-span-2">
							<Textarea value={settings.about} onValueChange={set("about")} />
						</Field>
					</div>
				</Group>
				<Group title="Opening hours" text="Cars can be collected during these hours.">
					<div className="grid gap-4 sm:grid-cols-2">
						<Field label="Opening time">
							<TimePicker value={settings.opens} onValueChange={set("opens")} />
						</Field>
						<Field label="Closing time">
							<TimePicker value={settings.closes} onValueChange={set("closes")} />
						</Field>
					</div>
				</Group>
				<Group title="Notifications" text="Sent by email to all yard staff.">
					<div className="divide-y *:py-4 *:first:pt-0 *:last:pb-0">
						{alerts.map(({ name, ...alert }) => (
							<Switch key={name} checked={settings[name]} onCheckedChange={set(name)} {...alert} />
						))}
					</div>
				</Group>
				<SaveBar open={changed} saving={saving} onDiscard={() => setSettings(saved)} />
			</form>
		</Frame>
	);
}

function Group({ title, text, children }: { title: string; text: string; children: ReactNode }) {
	return (
		<section className="grid gap-4 border-t pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-10">
			<div className="grid content-start gap-1">
				<h2 className="text-sm font-semibold tracking-tight">{title}</h2>
				<p className="text-ui text-pretty text-muted-foreground">{text}</p>
			</div>
			<Card>{children}</Card>
		</section>
	);
}
