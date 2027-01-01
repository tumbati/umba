"use client";

import type { LatLngBoundsExpression, Map as LeafletMap } from "leaflet";
import { useEffect, useRef, useState } from "react";
import { Alert } from "./alert";
import { cn } from "./cn";
import { Skeleton } from "./skeleton";
import { panelClass, type Tone, toneFill } from "./styles";

export type Coordinates = [latitude: number, longitude: number];

export interface MapPlace {
	id: string;
	label: string;
	position: Coordinates;
	/** Displayed below the label when the place is opened. */
	detail?: string;
	tone?: Tone;
}

type Leaflet = typeof import("leaflet");

const markerSize = 28;

const leafletTheme = cn(
	"[&_:focus-visible]:outline-2! [&_:focus-visible]:-outline-offset-2! [&_:focus-visible]:outline-ring!",
	"[&_.leaflet-container]:bg-muted! [&_.leaflet-container]:font-sans!",
	"[&_.leaflet-bar]:border-border! [&_.leaflet-bar_a]:border-border! [&_.leaflet-bar_a]:bg-card! [&_.leaflet-bar_a]:text-foreground!",
	"[&_.leaflet-popup-content-wrapper]:rounded-lg! [&_.leaflet-popup-content-wrapper]:bg-popover! [&_.leaflet-popup-content-wrapper]:text-popover-foreground! [&_.leaflet-popup-content-wrapper]:shadow-floating!",
	"[&_.leaflet-popup-tip]:bg-popover! [&_.leaflet-popup-close-button]:text-muted-foreground!",
	"[&_.leaflet-control-attribution]:bg-card! [&_.leaflet-control-attribution]:text-muted-foreground! [&_.leaflet-control-attribution_a]:text-foreground! [&_.leaflet-control-attribution_a]:underline!",
);

async function loadLeaflet(): Promise<Leaflet> {
	const module = await import("leaflet");
	return "default" in module ? (module.default as Leaflet) : module;
}

function popupOf({ label, detail }: MapPlace): HTMLElement {
	const content = document.createElement("div");
	const title = document.createElement("strong");
	title.textContent = label;
	content.append(title);

	if (detail) {
		const text = document.createElement("div");
		text.textContent = detail;
		content.append(text);
	}

	return content;
}

/** Import `leaflet/dist/leaflet.css` once in the application. */
export function MapView({
	label,
	places = [],
	route,
	tiles,
	zoom = 12,
	onPlaceSelect,
	className,
}: {
	/** The accessible name, such as "Delivery route". */
	label: string;
	places?: readonly MapPlace[];
	/** The points of a line, in order. */
	route?: readonly Coordinates[];
	/** The map images and the credit that their provider requires. */
	tiles: { url: string; attribution: string };
	/** Used when the map shows a single point. Otherwise the map fits every point. */
	zoom?: number;
	onPlaceSelect?: (place: MapPlace) => void;
	className?: string;
}) {
	const frame = useRef<HTMLDivElement>(null);
	const select = useRef(onPlaceSelect);
	const [map, setMap] = useState<{ leaflet: Leaflet; view: LeafletMap } | null>(null);
	const [failed, setFailed] = useState(false);
	const points = JSON.stringify([places, route]);

	useEffect(() => {
		select.current = onPlaceSelect;
	});

	useEffect(() => {
		let removed = false;
		let view: LeafletMap | undefined;

		loadLeaflet()
			.then((leaflet) => {
				if (removed || !frame.current) {
					return;
				}

				view = leaflet.map(frame.current, {
					scrollWheelZoom: false,
					dragging: window.matchMedia?.("(pointer: fine)").matches ?? true,
				});
				view.attributionControl.setPrefix(false);
				setMap({ leaflet, view });
			})
			.catch(() => setFailed(true));

		return () => {
			removed = true;
			view?.remove();
			setMap(null);
		};
	}, []);

	useEffect(() => {
		if (!map) {
			return;
		}

		const layer = map.leaflet.tileLayer(tiles.url, { attribution: tiles.attribution, maxZoom: 19 }).addTo(map.view);
		return () => void layer.remove();
	}, [map, tiles.url, tiles.attribution]);

	useEffect(() => {
		if (!map) {
			return;
		}

		const { leaflet, view } = map;
		const bounds = [...places.map(({ position }) => position), ...(route ?? [])];
		const layer = leaflet.layerGroup();

		if (bounds.length > 1) {
			view.fitBounds(bounds as LatLngBoundsExpression, { padding: [36, 36] });
		} else {
			view.setView(bounds[0] ?? [0, 0], bounds.length === 1 ? zoom : 1);
		}

		layer.addTo(view);

		if (route && route.length > 1) {
			leaflet.polyline([...route], { className: "stroke-selected", weight: 4, interactive: false }).addTo(layer);
		}

		for (const place of places) {
			const marker = leaflet.marker(place.position, {
				title: place.label,
				icon: leaflet.divIcon({
					className: "",
					iconSize: [markerSize, markerSize],
					html: `<span class="m-1.5 block size-4 rounded-full border-2 border-card shadow-floating ${toneFill[place.tone ?? "brand"]}"></span>`,
				}),
			});
			marker.bindPopup(popupOf(place));
			marker.on("popupopen", () => select.current?.(place));
			marker.addTo(layer);
			marker.getElement()?.setAttribute("aria-label", place.label);
		}

		return () => void layer.remove();
	}, [map, points, zoom]);

	return (
		<section aria-label={label} className={cn(panelClass, leafletTheme, "relative isolate h-96 w-full min-w-0 overflow-hidden rounded-xl", className)}>
			<div ref={frame} className="size-full" />
			{map ? null : (
				<div className="absolute inset-0">
					{failed ? (
						<Alert tone="danger" className="m-3">
							Unable to load the map. Check your connection and reload the page.
						</Alert>
					) : (
						<Skeleton className="size-full rounded-none" />
					)}
				</div>
			)}
		</section>
	);
}
