// Y74: spec examples often carry empty lists (`deductions: []`), which hide a
// field two allOf members type differently. This builds one filled-in answer
// per operation from its documented output schema (every list holds one item,
// every object has every field) and parses it with the operation's own
// answer schema.
import { gustoDefinitions, gustoOperations } from './endpoints/manifest';
import { getGustoResponseBodySchema } from './endpoints/openapi-schema';

// `unknown` because schemas are raw JSON Schema documents.
type Schema = Record<string, unknown>;

// `unknown` because the value is any JSON Schema node.
function isSchema(value: unknown): value is Schema {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// `unknown` because the value is any JSON Schema node.
function resolve(value: unknown): unknown {
	let current = value;
	for (let depth = 0; depth < 20; depth++) {
		if (!isSchema(current) || typeof current.$ref !== 'string') return current;
		current = gustoDefinitions[current.$ref.split('/').pop() ?? ''];
	}
	return current;
}

const SAMPLE_STRINGS: Record<string, string> = {
	date: '2026-01-15',
	'date-time': '2026-01-15T10:00:00Z',
	time: '10:00:00',
	email: 'person@example.com',
	uri: 'https://example.com/a',
	url: 'https://example.com/a',
	uuid: '7b1d0df1-6403-4a06-8768-c1dd7d24d27a',
};

/** A filled-in value for a schema: the first type, enum value or member. */
// `unknown` because the sample is any JSON value.
function sample(node: unknown, depth = 0, seen: string[] = []): unknown {
	const ref =
		isSchema(node) && typeof node.$ref === 'string' ? node.$ref : undefined;
	if (ref !== undefined && (seen.includes(ref) || depth > 14)) return undefined;
	const schema = resolve(node);
	if (!isSchema(schema)) return 'x';
	const path = ref === undefined ? seen : [...seen, ref];
	if ('const' in schema) return schema.const;
	if (Array.isArray(schema.enum)) {
		return schema.enum.find((value) => value !== null) ?? null;
	}
	if (Array.isArray(schema.allOf)) {
		const parts = schema.allOf.map((member) => sample(member, depth + 1, path));
		const objects = parts.filter(isSchema);
		const own = isSchema(schema.properties)
			? sample({ ...schema, allOf: undefined }, depth + 1, path)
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
			const resolved = resolve(item);
			return !(isSchema(resolved) && resolved.type === 'null');
		});
		return sample(member ?? choice[0], depth + 1, path);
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
					const value = sample(inner, depth + 1, path);
					if (value !== undefined) result[name] = value;
				}
			}
			return result;
		}
		case 'array': {
			const item = sample(schema.items, depth + 1, path);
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

describe('filled-in answers (Y74)', () => {
	const json = gustoOperations.filter(
		(operation) =>
			operation.response === 'json' && isSchema(resolve(operation.output)),
	);

	it('has answers to fill in', () => {
		expect(json.length).toBeGreaterThan(0);
	});

	it.each(json.map((operation) => [operation.id, operation] as const))(
		'%s parses an answer with every list and field filled in',
		(id, operation) => {
			const parsed = getGustoResponseBodySchema(id).safeParse(
				sample(operation.output),
			);
			expect(parsed.error?.issues ?? []).toEqual([]);
		},
	);
});
