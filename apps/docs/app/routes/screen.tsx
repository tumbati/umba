import type { ComponentType } from "react";
import { data } from "react-router";
import { hiddenMeta } from "~/lib/site";
import { type ScreenSlug, screens } from "~/lib/screens";
import CarScreen from "~/screens/car";
import CarsScreen from "~/screens/cars";
import CheckoutScreen from "~/screens/checkout";
import ImportScreen from "~/screens/import";
import InvoiceScreen from "~/screens/invoice";
import SettingsScreen from "~/screens/settings";
import SignInScreen from "~/screens/sign-in";
import type { Route } from "./+types/screen";

const views: Record<ScreenSlug, ComponentType> = {
	"sign-in": SignInScreen,
	cars: CarsScreen,
	car: CarScreen,
	settings: SettingsScreen,
	checkout: CheckoutScreen,
	invoice: InvoiceScreen,
	import: ImportScreen,
};

function findScreen(slug: string) {
	const screen = screens.find((candidate) => candidate.slug === slug);

	if (!screen) {
		throw data(null, { status: 404 });
	}

	return screen;
}

export const loader = ({ params }: Route.LoaderArgs) => findScreen(params.slug);

export async function clientLoader({ params, serverLoader }: Route.ClientLoaderArgs) {
	findScreen(params.slug);
	return serverLoader();
}

export const meta = ({ loaderData }: Route.MetaArgs) => (loaderData ? hiddenMeta(loaderData.title) : []);

export default function Screen({ loaderData }: Route.ComponentProps) {
	const View = views[loaderData.slug];
	return <View />;
}
