import path from "node:path";
import ts from "typescript";

export interface Prop {
	name: string;
	type: string;
	required: boolean;
	fallback?: string;
	description?: string;
}

export interface ComponentApi {
	name: string;
	props: Prop[];
}

const root = path.resolve(process.cwd(), "../../packages/ui");
export const componentsRoot = path.join(root, "src/components");
const separateEntries = new Set(["phone-input", "country-select", "map-view", "qr-code", "qr-scanner"]);
const internal = new Set(["OptionBody", "RequiredMark", "ToneIcon"]);
const drawing = new Set(["className", "style", "render"]);

function createProgram(): ts.Program {
	const { config } = ts.readConfigFile(path.join(root, "tsconfig.json"), ts.sys.readFile);
	const { options } = ts.parseJsonConfigFileContent(config, ts.sys, root);
	const files = ts.sys.readDirectory(componentsRoot, [".ts", ".tsx"]);
	return ts.createProgram(files, options);
}

let shared: ts.Program | undefined;

function functionsIn(source: string): ts.FunctionDeclaration[] {
	shared ??= createProgram();
	const file = shared.getSourceFile(path.join(root, `src/components/${source}.tsx`));

	return Array.from(file?.statements ?? [])
		.filter(ts.isFunctionDeclaration)
		.filter(
			({ modifiers, name }) =>
				modifiers?.some(({ kind }) => kind === ts.SyntaxKind.ExportKeyword) && !internal.has(name?.text ?? ""),
		);
}

const isComponent = ({ name }: ts.FunctionDeclaration) => /^[A-Z]/.test(name?.text ?? "");

function defaultsOf({ name }: ts.ParameterDeclaration): Map<string, string> {
	const elements = ts.isObjectBindingPattern(name) ? name.elements : [];

	return new Map(
		elements
			.filter(({ initializer }) => initializer)
			.map((element) => [(element.propertyName ?? element.name).getText(), element.initializer?.getText() ?? ""]),
	);
}

function typeOf(symbol: ts.Symbol, declaration: ts.Declaration, checker: ts.TypeChecker): string {
	const type = checker.getNonNullableType(checker.getTypeOfSymbol(symbol));

	if (type.isUnion() && type.types.every((member) => member.isStringLiteral())) {
		return type.types.map((member) => checker.typeToString(member)).join(" | ");
	}

	const written = ts.isPropertySignature(declaration) ? declaration.type?.getText() : undefined;
	return (written ?? checker.typeToString(type)).replace(/\s*\|\s*undefined\b/g, "").replace(/\s+/g, " ");
}

function propOf(symbol: ts.Symbol, defaults: Map<string, string>, checker: ts.TypeChecker): Prop | null {
	const declaration = symbol.declarations?.[0];
	const file = declaration?.getSourceFile().fileName ?? "";
	const own = file.startsWith(`${root}/src`);

	if (!declaration || !(own || (file.includes("/@base-ui/") && !drawing.has(symbol.name)))) {
		return null;
	}

	const tag = symbol.getJsDocTags(checker).find(({ name }) => name === "default");
	const description = ts.displayPartsToString(symbol.getDocumentationComment(checker)).split("\n\n")[0];

	return {
		name: symbol.name,
		type: typeOf(symbol, declaration, checker),
		required: !(symbol.flags & ts.SymbolFlags.Optional),
		fallback: defaults.get(symbol.name) ?? (tag ? ts.displayPartsToString(tag.text) : undefined),
		description: description?.replace(/\s+/g, " ") || undefined,
	};
}

export function readApi(sources: string[]): ComponentApi[] {
	return sources.flatMap(functionsIn).filter(isComponent).map((declaration) => {
		const checker = (shared ??= createProgram()).getTypeChecker();
		const [parameter] = declaration.parameters;
		const props = parameter
			? checker
					.getTypeAtLocation(parameter)
					.getProperties()
					.map((symbol) => propOf(symbol, defaultsOf(parameter), checker))
					.filter((prop) => prop !== null)
					.sort((a, b) => Number(b.required) - Number(a.required))
			: [];

		return { name: declaration.name?.text ?? "", props };
	});
}

export const packageAddress = (source: string) => (separateEntries.has(source) ? `@tumbati/umba-ui/${source}` : "@tumbati/umba-ui");

export function readImports(sources: string[], addressOf: (source: string) => string): string {
	const names = new Map<string, string[]>();

	for (const source of sources) {
		const entry = addressOf(source);
		const found = functionsIn(source)
			.filter((declaration) => isComponent(declaration) || declaration.name?.text.startsWith("use"))
			.map((declaration) => declaration.name?.text ?? "");
		names.set(entry, [...(names.get(entry) ?? []), ...found, ...(source === "toast" ? ["toast"] : [])]);
	}

	return [...names].filter(([, found]) => found.length > 0).map(([entry, found]) => `import { ${found.join(", ")} } from "${entry}";`).join("\n");
}
