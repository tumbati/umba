import { repository } from "./site";

let found: Promise<number | null> | undefined;

async function requestStars(): Promise<number | null> {
	try {
		const response = await fetch(`https://api.github.com/repos/${repository}`, { signal: AbortSignal.timeout(5000) });
		const { stargazers_count: count } = (await response.json()) as { stargazers_count?: number };
		return count ?? null;
	} catch {
		return null;
	}
}

export const readStars = () => (found ??= requestStars());
