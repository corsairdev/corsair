// Test helper (Y74): one filled-in answer built from a documented output
// schema. Every list holds one item and every object has every field, so a
// field two allOf members type differently can't hide behind an empty list.
import { ripplingDefinitions } from '../endpoints/manifest';

// `unknown` because schemas are raw JSON Schema documents.
type Schema = Record<string, unknown>;

// `unknown` because the value is any JSON Schema node.
export function isSchema(value: unknown): value is Schema {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// `unknown` because the value is any JSON Schema node.
export function resolveSchema(value: unknown): unknown {
	let current = value;
	for (let depth = 0; depth < 20; depth++) {
		if (!isSchema(current) || typeof current.$ref !== 'string') return current;
		current = ripplingDefinitions[current.$ref.split('/').pop() ?? ''];
	}
	return current;
}

const SAMPLE_STRINGS: Record<string, string> = {
	date: '2026-01-15',
	'date-time': '2026-01-15T10:00:00Z',
	time: '10:00:00',
	email: 'person@acme.co',
	uri: 'https://files.acme.co/a',
	url: 'https://files.acme.co/a',
	uuid: '7b1d0df1-6403-4a06-8768-c1dd7d24d27a',
};

/** A filled-in value for a schema: the first type, enum value or member. */
// `unknown` because the sample is any JSON value.
export function sampleAnswer(
	node: unknown,
	depth = 0,
	seen: string[] = [],
): unknown {
	const ref =
		isSchema(node) && typeof node.$ref === 'string' ? node.$ref : undefined;
	if (ref !== undefined && (seen.includes(ref) || depth > 14)) return undefined;
	const schema = resolveSchema(node);
	if (!isSchema(schema)) return 'x';
	const path = ref === undefined ? seen : [...seen, ref];
	if ('const' in schema) return schema.const;
	if (Array.isArray(schema.enum)) {
		return schema.enum.find((value) => value !== null) ?? null;
	}
	if (Array.isArray(schema.allOf)) {
		const parts = schema.allOf.map((member) =>
			sampleAnswer(member, depth + 1, path),
		);
		const objects = parts.filter(isSchema);
		const own = isSchema(schema.properties)
			? sampleAnswer({ ...schema, allOf: undefined }, depth + 1, path)
			: undefined;
		return objects.length === parts.length
			? Object.assign({}, ...objects, isSchema(own) ? own : {})
			: parts[0];
	}
	const choice = Array.isArray(schema.anyOf)
		? schema.anyOf
		: Array.isArray(schema.oneOf)
			? schema.oneOf
			: undefined;
	if (choice) {
		const member = choice.find((item) => {
			const resolved = resolveSchema(item);
			return !(isSchema(resolved) && resolved.type === 'null');
		});
		return sampleAnswer(member ?? choice[0], depth + 1, path);
	}
	const types = Array.isArray(schema.type)
		? schema.type.filter((type) => type !== 'null')
		: [schema.type];
	const type =
		types[0] ??
		(isSchema(schema.properties)
			? 'object'
			: schema.items !== undefined
				? 'array'
				: undefined);
	switch (type) {
		case 'object': {
			const result: Record<string, unknown> = {};
			if (isSchema(schema.properties)) {
				for (const [name, inner] of Object.entries(schema.properties)) {
					const value = sampleAnswer(inner, depth + 1, path);
					if (value !== undefined) result[name] = value;
				}
			}
			return result;
		}
		case 'array': {
			const item = sampleAnswer(schema.items, depth + 1, path);
			return item === undefined ? [] : [item];
		}
		case 'integer':
			return typeof schema.minimum === 'number' ? Math.ceil(schema.minimum) : 1;
		case 'number':
			return typeof schema.minimum === 'number' ? schema.minimum : 1.5;
		case 'boolean':
			return true;
		case 'string':
			return (
				SAMPLE_STRINGS[
					typeof schema.format === 'string' ? schema.format : ''
				] ?? 'sample'
			);
		default:
			return 'sample';
	}
}
