import { AppShell, Avatar, Notifications, ThemePicker, ThemeSwitch } from "@tumbati/umba-ui";
import { Car, CreditCard, FileText, LogIn, Settings } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Link, useLocation } from "react-router";
import { sampleNotifications } from "../examples/feedback";

const links = [
	{ label: "Cars", href: "/examples/cars", icon: <Car aria-hidden="true" /> },
	{ label: "Checkout", href: "/examples/checkout", icon: <CreditCard aria-hidden="true" /> },
	{ label: "Invoice", href: "/examples/invoice", icon: <FileText aria-hidden="true" /> },
	{ label: "Settings", href: "/examples/settings", icon: <Settings aria-hidden="true" /> },
	{ label: "Sign out", href: "/examples/sign-in", icon: <LogIn aria-hidden="true" /> },
];

export function Frame({ children }: { children: ReactNode }) {
	const { pathname } = useLocation();
	const [items, setItems] = useState(sampleNotifications);

	return (
		<AppShell
			brand={<span className="font-semibold tracking-tight">Car Imports</span>}
			nav={[
				{
					items: links.map(({ label, href, icon }) => ({
						label,
						icon,
						active: pathname.replace(/\/$/, "") === href,
						render: <Link to={href} />,
					})),
				},
			]}
			sidebarFooter={
				<div className="flex items-center gap-2.5 px-2 text-ui">
					<Avatar size="sm" name="Amara Chen" />
					<span className="truncate font-medium">Amara Chen</span>
				</div>
			}
			header={
				<div className="ml-auto flex items-center gap-3">
					<Notifications items={items} onReadAll={() => setItems(items.map((item) => ({ ...item, unread: false })))} />
					<ThemePicker />
					<ThemeSwitch />
				</div>
			}
		>
			<div className="mx-auto grid max-w-6xl min-w-0 grid-cols-1 gap-6">{children}</div>
		</AppShell>
	);
}
