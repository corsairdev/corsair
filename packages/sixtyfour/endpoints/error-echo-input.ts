import { sixtyfourDefinitions } from './manifest';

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
		return expand(sixtyfourDefinitions[reference], depth + 1);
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

const controls =
	/^(?:page|page_?size|per_?page|limit|maxAgeSeconds|max_?credits|timeout|offset|sort(?:By|Order)?|fields?|attributes?|direction|orderBy|operator|column|key_columns|model|default_field|path|field|_source|countries|countryCode|country)$/i;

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
			Object.entries(value).flatMap(([field, item]) => {
				const declared = nodes.map((node) => record(node.properties)[field]);
				// Only declared protocol fields can be exempt. User-defined row keys can
				// use the same names and still contain customer data.
				if (controls.test(field) && declared.some((node) => node !== undefined))
					return [];
				return [
					[
						field,
						visit(
							item,
							nodes.map(
								(node, index) => declared[index] ?? node.additionalProperties,
							),
							depth + 1,
							field,
						),
					],
				];
			}),
		);
	}

	return record(visit(input, [schema]));
}
