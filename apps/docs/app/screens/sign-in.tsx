import { Alert, Button, Checkbox, Field, Input, PasswordInput, TextLink, ThemeSwitch } from "@tumbati/umba-ui";
import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router";

export default function SignIn() {
	const navigate = useNavigate();
	const [busy, setBusy] = useState(false);
	const [refused, setRefused] = useState(false);

	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const password = String(new FormData(event.currentTarget).get("password"));
		setBusy(true);
		await new Promise((resolve) => setTimeout(resolve, 700));
		setBusy(false);

		if (password.length < 8) {
			setRefused(true);
		} else {
			navigate("/examples/cars");
		}
	}

	return (
		<div className="grid min-h-dvh lg:grid-cols-2">
			<main className="flex flex-col p-6 sm:p-10">
				<div className="flex items-center justify-between">
					<span className="font-semibold tracking-tight">Car Imports</span>
					<ThemeSwitch />
				</div>
				<form onSubmit={submit} className="m-auto grid w-full max-w-sm gap-5 py-12">
					<div className="grid gap-1.5">
						<h1 className="text-2xl font-semibold tracking-[-0.04em]">Sign in</h1>
						<p className="text-sm text-muted-foreground">Enter your email address and password.</p>
					</div>
					{refused ? <Alert tone="danger">The email address or password is incorrect.</Alert> : null}
					<Field label="Email address">
						<Input name="email" type="email" autoComplete="email" placeholder="name@example.com" required />
					</Field>
					<Field
						label="Password"
						hint="In this example, any password with at least eight characters is accepted."
						aside={<TextLink render={<Link to="/examples/sign-in" />}>Forgotten password</TextLink>}
					>
						<PasswordInput name="password" required />
					</Field>
					<Checkbox name="remember" label="Keep me signed in" defaultChecked />
					<Button type="submit" variant="primary" loading={busy}>
						Sign in
					</Button>
				</form>
			</main>
			<div className="relative border-l max-lg:hidden">
				<img src="/samples/axio-dusk.svg" alt="" className="absolute inset-0 size-full object-cover" />
			</div>
		</div>
	);
}
