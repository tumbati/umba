import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

export function writeFileEnsured(filePath: string, content: string): void {
	mkdirSync(path.dirname(filePath), { recursive: true });
	writeFileSync(filePath, content);
}

export function fileExists(filePath: string): boolean {
	return existsSync(filePath);
}
