import styles from "@tumbati/umba-ui/styles.css?raw";

export interface Token {
	name: string;
	light: string;
	dark: string;
}

export function readTokens(): Token[] {
	return [...styles.matchAll(/^\t--([\w-]+): light-dark\((#\w+), (#\w+)\);/gm)].map(([, name = "", light = "", dark = ""]) => ({
		name,
		light,
		dark,
	}));
}
