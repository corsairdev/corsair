import { readwiseEndpointMeta } from './endpoints/catalog';
import {
	ReadwiseManifestSchema,
	readwiseDefinitions,
	readwiseManifest,
	readwiseOperations,
} from './endpoints/manifest';
import {
	getReadwiseInputSchema,
	getReadwiseOutputSchema,
} from './endpoints/openapi-schema';
import { READWISE_OPERATION_IDS } from './endpoints/operation-types';

const ids = readwiseOperations.map((operation) => operation.id);
const OPERATION_COUNT = 29;

describe('readwise-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			ReadwiseManifestSchema.safeParse(readwiseManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...READWISE_OPERATION_IDS].sort()).toEqual([...ids].sort());
		// POST /v3/save/ has two documented request variants (a document, or a
		// highlight with `parent_id`): one operation each. Every other route has one.
		const byRoute = new Map<string, string[]>();
		for (const o of readwiseOperations) {
			const route = `${o.method} ${o.path}`;
			byRoute.set(route, [...(byRoute.get(route) ?? []), o.id]);
		}
		const shared = [...byRoute.entries()].filter(([, list]) => list.length > 1);
		expect(shared).toEqual([
			['POST /v3/save/', ['documents.create', 'documents.createHighlight']],
		]);
	});

	it('resolves every schema reference', () => {
		const missing = new Set<string>();
		// `unknown` because the walk covers raw JSON Schema documents.
		const visit = (value: unknown) => {
			if (Array.isArray(value)) return value.forEach(visit);
			if (typeof value !== 'object' || value === null) return;
			for (const [key, inner] of Object.entries(value)) {
				if (
					key === '$ref' &&
					typeof inner === 'string' &&
					!Object.hasOwn(readwiseDefinitions, inner)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(readwiseManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of readwiseOperations) {
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const required = new Set(
				(operation.input.required as string[] | undefined) ?? [],
			);
			for (const [name, schema] of Object.entries(properties)) {
				if (schema['x-corsair-in'] === 'path' && !required.has(name)) {
					loose.push(`${operation.id}.${name}`);
				}
			}
			for (const match of operation.path.matchAll(/\{(\w+)\}/g)) {
				const wire = match[1];
				const declared = Object.entries(properties).some(
					([name, schema]) =>
						schema['x-corsair-in'] === 'path' &&
						(schema['x-corsair-name'] ?? name) === wire,
				);
				if (!declared) loose.push(`${operation.id}: {${wire}} undeclared`);
			}
		}
		expect(loose).toEqual([]);
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getReadwiseInputSchema(id);
				getReadwiseOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of readwiseOperations) {
			if (operation.request !== 'none') continue;
			const schema = getReadwiseInputSchema(operation.id);
			if (/\{[\w.-]+\}/.test(operation.path)) {
				expect(schema.safeParse({}).success).toBe(false);
			}
			const result = schema.safeParse({ __not_a_field__: 1 });
			expect(result.error?.issues.map((issue) => issue.code)).toContain(
				'unrecognized_keys',
			);
		}
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		for (const operation of readwiseOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (readwiseDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getReadwiseOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (!parsed.success) failed.push(operation.id);
			else
				expect(parsed.data).toMatchObject({
					__added_later__: { nested: true },
				});
		}
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = readwiseOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					readwiseEndpointMeta[o.id as keyof typeof readwiseEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET route as a change', () => {
		// Readwise has no route that only reads but isn't a GET.
		const wrong = readwiseOperations
			.filter((o) => o.method !== 'GET')
			.filter(
				(o) =>
					readwiseEndpointMeta[o.id as keyof typeof readwiseEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read', () => {
		const wrong = readwiseOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					readwiseEndpointMeta[o.id as keyof typeof readwiseEndpointMeta]
						.riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					readwiseEndpointMeta[id as keyof typeof readwiseEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

describe('string lengths (shared runtime fix, X64)', () => {
	it('refuses an oversized value before copying it, and counts code points, not UTF-16 units', () => {
		const schema = getReadwiseInputSchema('bookTags.create');
		const base = { id: 42 };
		const huge = schema.safeParse({ ...base, name: 'k'.repeat(4_000_000) });
		expect(huge.success).toBe(false);
		expect(JSON.stringify(huge.error?.issues)).toContain('Too long');
		// 127 emoji are 254 UTF-16 units but 127 characters: within the limit.
		expect(
			schema.safeParse({ ...base, name: '\u{1F600}'.repeat(127) }).success,
		).toBe(true);
		expect(
			schema.safeParse({ ...base, name: '\u{1F600}'.repeat(128) }).success,
		).toBe(false);
	});
});
