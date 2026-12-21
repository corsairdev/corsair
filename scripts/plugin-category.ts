import ts from 'typescript';
import { offeredAuthTypes } from './plugin-connect.ts';

// A default is a declaration, not an example in a comment or string. Keep the
// display filters separate: the catalog exposes fewer methods than the SDK.
export function declaredDefaultAuthType(source: string): string | undefined {
	if (!source.includes('defaultAuthType')) return;
	const file = ts.createSourceFile('index.ts', source, ts.ScriptTarget.Latest);
	function visit(node: ts.Node): string | undefined {
		if (
			ts.isVariableDeclaration(node) &&
			ts.isIdentifier(node.name) &&
			node.name.text === 'defaultAuthType' &&
			node.initializer
		) {
			let value = node.initializer;
			while (
				ts.isAsExpression(value) ||
				ts.isSatisfiesExpression(value) ||
				ts.isParenthesizedExpression(value)
			)
				value = value.expression;
			if (ts.isStringLiteralLike(value)) return value.text;
		}
		return ts.forEachChild(node, visit);
	}
	return visit(file);
}

// Eligibility only needs to know whether the entry declares authentication.
// Even a named type argument that cannot be displayed as a list rules it out.
function declaresPickAuth(source: string): boolean {
	if (offeredAuthTypes(source).length) return true;
	// A renamed or namespace import can hide the type from the display parser.
	if (!source.includes('PickAuth') || !source.includes('import')) return false;
	const file = ts.createSourceFile('index.ts', source, ts.ScriptTarget.Latest);
	const names = new Set<string>();
	for (const statement of file.statements) {
		if (!ts.isImportDeclaration(statement)) continue;
		const bindings = statement.importClause?.namedBindings;
		if (!bindings || !ts.isNamedImports(bindings)) continue;
		for (const item of bindings.elements) {
			if (item.propertyName?.text === 'PickAuth') names.add(item.name.text);
		}
	}
	function visit(node: ts.Node): true | undefined {
		if (
			ts.isTypeReferenceNode(node) ||
			ts.isExpressionWithTypeArguments(node)
		) {
			const name = ts.isTypeReferenceNode(node)
				? node.typeName
				: node.expression;
			if (ts.isIdentifier(name) && names.has(name.text)) return true;
			if (ts.isQualifiedName(name) && name.right.text === 'PickAuth')
				return true;
			if (ts.isPropertyAccessExpression(name) && name.name.text === 'PickAuth')
				return true;
		}
		return ts.forEachChild(node, visit);
	}
	return visit(file) === true;
}

type PluginAuth = {
	source: string;
	// Factory options are dynamic. Any selected value rules out credential-free access.
	selected?: unknown;
	config?: object;
};

/** Standalone public lookups have their own filter. Keep authenticated and
 * mixed-access integrations in the category chosen by their maintainer. */
export function catalogCategory(
	docs: {
		category?: string;
		credentialFree?: boolean;
		connect?: object;
		recommendedAuth?: string;
	},
	auth: PluginAuth | null,
	registry?: {
		categories: ReadonlyArray<{ id: string }>;
		plugins: Record<string, string>;
	},
	pluginId?: string,
): string | undefined {
	const requested =
		typeof docs.category === 'string'
			? docs.category.trim() || undefined
			: undefined;
	const category =
		requested &&
		(!registry || registry.categories.some((c) => c.id === requested))
			? requested
			: pluginId
				? registry?.plugins[pluginId]
				: undefined;
	if (docs.credentialFree === true || category === 'publicdata') {
		// A legacy sidebar scan has no factory instance for the other plugins.
		// Leave them under Other until their own generation verifies the opt-in.
		if (auth === null) return 'other';
		// Explorer displays a subset of the SDK's sign-in methods. Check the
		// original declarations and factory settings before that filtering.
		if (
			auth.selected != null ||
			(auth.config && Object.keys(auth.config).length > 0) ||
			declaresPickAuth(auth.source) ||
			declaredDefaultAuthType(auth.source) !== undefined ||
			docs.connect ||
			docs.recommendedAuth
		)
			throw new Error('Public Data APIs cannot declare account authentication');
		return 'publicdata';
	}
	return category;
}
