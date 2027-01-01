import {
	Button,
	Card,
	DateTimePicker,
	DescriptionList,
	EmptyState,
	Field,
	Input,
	PageHeader,
	RadioGroup,
	Steps,
} from "@tumbati/umba-ui";
import { CircleCheck } from "lucide-react";
import { type FormEvent, useState } from "react";
import { Link } from "react-router";
import { Frame } from "./frame";

const ways = [
	{ value: "home", label: "Home delivery", description: "A driver delivers the car to your address.", price: 300_000 },
	{ value: "yard", label: "Yard collection", description: "Collect the car from the Lilongwe yard.", price: 0 },
] as const;

type Way = (typeof ways)[number]["value"];

const payments = [
	{ value: "bank", label: "Bank transfer", description: "Payment details are sent by email." },
	{ value: "mobile", label: "Mobile money", description: "Confirm the payment on your phone." },
];

const balance = 6_150_000;
const money = (value: number) => value.toLocaleString("en", { style: "currency", currency: "MWK", maximumFractionDigits: 0 });

export default function Checkout() {
	const [way, setWay] = useState<Way>("home");
	const [placed, setPlaced] = useState(false);
	const delivery = ways.find(({ value }) => value === way)?.price ?? 0;

	function submit(event: FormEvent) {
		event.preventDefault();
		setPlaced(true);
	}

	return (
		<Frame>
			<PageHeader
				breadcrumbs={[{ label: "Toyota Axio", render: <Link to="/examples/car" /> }, { label: "Checkout" }]}
				title="Checkout"
				description="Choose a delivery option and pay the remaining balance."
			/>
			<Steps
				label="Purchase"
				current={placed ? 3 : 2}
				steps={[{ label: "Purchase" }, { label: "Shipping" }, { label: "Delivery" }]}
			/>
			{placed ? (
				<Card>
					<EmptyState
						icon={<CircleCheck aria-hidden="true" className="text-success" />}
						title="Order confirmed"
						description="You will receive an email with the delivery or collection details."
						action={<Button render={<Link to="/examples/car" />}>Back to car details</Button>}
					/>
				</Card>
			) : (
				<form
					onSubmit={submit}
					className="grid min-w-0 grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]"
				>
					<div className="grid min-w-0 gap-6">
						<Card title="Delivery">
							<div className="grid gap-5">
								<RadioGroup variant="cards" name="way" value={way} onValueChange={setWay} options={ways} />
								{way === "home" ? (
									<Field label="Address" required>
										<Input name="address" autoComplete="street-address" defaultValue="Area 47, Lilongwe" required />
									</Field>
								) : null}
								<Field label="Date and time" hint="Available from 08:00 to 17:00.">
									<DateTimePicker name="at" min="08:00" max="17:00" defaultValue="2027-01-18T09:30" required />
								</Field>
							</div>
						</Card>
						<Card title="Payment">
							<RadioGroup variant="cards" name="payment" defaultValue="bank" options={payments} />
						</Card>
					</div>
					<Card title="Order summary" className="lg:sticky lg:top-20">
						<img src="/samples/axio-side.svg" alt="A silver Toyota Axio" className="mb-4 aspect-video w-full rounded-lg object-cover" />
						<DescriptionList
							items={[
								{ label: "Toyota Axio", value: money(16_900_000) },
								{ label: "Amount paid", value: `−${money(16_900_000 - balance)}` },
								{ label: "Delivery charge", value: delivery === 0 ? "Free" : money(delivery) },
							]}
						/>
						<p className="mt-3 flex items-baseline justify-between border-t pt-4 text-sm font-medium">
							Amount due
							<span className="text-2xl font-semibold tracking-[-0.04em] tabular-nums">{money(balance + delivery)}</span>
						</p>
						<Button type="submit" variant="primary" className="mt-5 w-full">
							Pay {money(balance + delivery)}
						</Button>
					</Card>
				</form>
			)}
		</Frame>
	);
}
