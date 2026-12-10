import { enrichlayerDefinitions } from './manifest';

function record(value: unknown): Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

function expand(schema: unknown, depth = 0): Record<string, unknown>[] {
	if (depth > 12) return [];
	const node = record(schema);
	const reference = node.$ref;
	if (typeof reference === 'string')
		return expand(enrichlayerDefinitions[reference], depth + 1);
	const variants = [node.oneOf, node.anyOf, node.allOf].flatMap((items) =>
		Array.isArray(items) ? items : [],
	);
	return [node, ...variants.flatMap((item) => expand(item, depth + 1))];
}

export function inputFieldsAt(
	schema: unknown,
	path: readonly PropertyKey[],
): string[] {
	let nodes = expand(schema);
	for (const part of path) {
		nodes = nodes.flatMap((node) =>
			expand(
				typeof part === 'number'
					? node.items
					: record(node.properties)[String(part)],
			),
		);
	}
	return [
		...new Set(nodes.flatMap((node) => Object.keys(record(node.properties)))),
	];
}

function schemaAnnotations(value: unknown, depth = 0): unknown[] {
	if (depth > 64 || value === null || typeof value !== 'object') return [];
	if (Array.isArray(value))
		return value.flatMap((entry: unknown) =>
			schemaAnnotations(entry, depth + 1),
		);
	return Object.entries(value).flatMap(([field, entry]) => {
		if (field === 'enum' || field === 'const' || field === '$ref') return [];
		if (['title', 'description', 'examples', 'default'].includes(field))
			return [entry];
		return schemaAnnotations(entry, depth + 1);
	});
}

/** Use the request schema to keep protocol values out of the echo scrub. */
export function errorEchoInput(
	input: unknown,
	schema: unknown,
): Record<string, unknown> {
	function visit(
		value: unknown,
		schemas: unknown[],
		depth = 0,
		field = '',
	): unknown {
		if (
			depth > 256 ||
			typeof value === 'boolean' ||
			// No letter or digit (`''`, `' '`, `-`): nothing a message could leak (Y106).
			(typeof value === 'string' && !/[\p{L}\p{N}]/u.test(value))
		)
			return undefined;
		if (/^(?:json_?schema|output_?schema|schema|struct)$/i.test(field))
			return schemaAnnotations(value);
		const nodes = schemas.flatMap((node) => expand(node));
		if (
			nodes.some(
				(node) =>
					(Array.isArray(node.enum) && node.enum.includes(value)) ||
					('const' in node && node.const === value),
			)
		)
			return undefined;
		if (Array.isArray(value))
			return value.map((item) =>
				visit(
					item,
					nodes.map((node) => node.items),
					depth + 1,
				),
			);
		if (typeof value !== 'object' || value === null) return value;
		return Object.fromEntries(
			Object.entries(value).map(([field, item]) => [
				field,
				visit(
					item,
					nodes.map(
						(node) =>
							record(node.properties)[field] ?? node.additionalProperties,
					),
					depth + 1,
					field,
				),
			]),
		);
	}

	return record(visit(input, [schema]));
}
