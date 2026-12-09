import { kintoneEndpointMeta } from './endpoints/catalog';
import {
	KintoneManifestSchema,
	kintoneDefinitions,
	kintoneManifest,
	kintoneOperations,
} from './endpoints/manifest';
import {
	getKintoneInputSchema,
	getKintoneOutputSchema,
} from './endpoints/openapi-schema';
import { KINTONE_OPERATION_IDS } from './endpoints/operation-types';

const ids = kintoneOperations.map((operation) => operation.id);
const OPERATION_COUNT = 102;

describe('kintone-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			KintoneManifestSchema.safeParse(kintoneManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...KINTONE_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			kintoneOperations.map((o) => `${o.method} ${o.path}`),
		);
		expect(routes.size).toBe(OPERATION_COUNT);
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
					!(inner in kintoneDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(kintoneManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of kintoneOperations) {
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
				getKintoneInputSchema(id);
				getKintoneOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of kintoneOperations) {
			if (operation.request !== 'none') continue;
			const schema = getKintoneInputSchema(operation.id);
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
		for (const operation of kintoneOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (kintoneDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getKintoneOutputSchema(operation.id).safeParse({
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
		const wrong = kintoneOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					kintoneEndpointMeta[o.id as keyof typeof kintoneEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET route other than the read POSTs as a change', () => {
		// Routes that only read although they are not a GET (a search sent as POST).
		const readPosts = ['cursors.create', 'search.run'];
		const wrong = kintoneOperations
			.filter((o) => o.method !== 'GET' && !readPosts.includes(o.id))
			.filter(
				(o) =>
					kintoneEndpointMeta[o.id as keyof typeof kintoneEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read', () => {
		const wrong = kintoneOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					kintoneEndpointMeta[o.id as keyof typeof kintoneEndpointMeta]
						.riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					kintoneEndpointMeta[id as keyof typeof kintoneEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

describe('string lengths (shared runtime fix, X64)', () => {
	it('refuses an oversized value before copying it, and counts code points, not UTF-16 units', () => {
		const schema = getKintoneInputSchema('apps.list');
		const base = {};
		const huge = schema.safeParse({ ...base, name: 'k'.repeat(4_000_000) });
		expect(huge.success).toBe(false);
		expect(JSON.stringify(huge.error?.issues)).toContain('Too long');
		// 64 emoji are 128 UTF-16 units but 64 characters: within the limit.
		expect(
			schema.safeParse({ ...base, name: '\u{1F600}'.repeat(64) }).success,
		).toBe(true);
		expect(
			schema.safeParse({ ...base, name: '\u{1F600}'.repeat(65) }).success,
		).toBe(false);
	});
});
