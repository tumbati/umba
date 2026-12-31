"use client";

import { useEffect, useRef, useState } from "react";
import type { Option } from "./option";

export type OptionSearch = (query: string, signal: AbortSignal) => Promise<Option[]>;

type Status = "idle" | "loading" | "ready" | "failed";

const pause = 200;

export function useOptionSearch(search: OptionSearch | undefined, query: string, active: boolean) {
	const [options, setOptions] = useState<Option[]>([]);
	const [status, setStatus] = useState<Status>("idle");
	const latest = useRef(search);

	useEffect(() => {
		latest.current = search;
	});

	const enabled = active && search !== undefined;

	useEffect(() => {
		if (!enabled) {
			return;
		}

		const controller = new AbortController();
		setStatus("loading");

		const timer = setTimeout(async () => {
			try {
				const found = (await latest.current?.(query, controller.signal)) ?? [];

				if (!controller.signal.aborted) {
					setOptions(found);
					setStatus("ready");
				}
			} catch {
				if (!controller.signal.aborted) {
					setOptions([]);
					setStatus("failed");
				}
			}
		}, query ? pause : 0);

		return () => {
			clearTimeout(timer);
			controller.abort();
		};
	}, [enabled, query]);

	return { options, status };
}
