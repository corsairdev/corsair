import { finlightEndpointMeta } from './endpoints/catalog';
import {
	FinlightManifestSchema,
	finlightDefinitions,
	finlightManifest,
	finlightOperations,
} from './endpoints/manifest';
import {
	getFinlightInputSchema,
	getFinlightOutputSchema,
} from './endpoints/openapi-schema';
import { FINLIGHT_OPERATION_IDS } from './endpoints/operation-types';

const ids = finlightOperations.map((operation) => operation.id);
const OPERATION_COUNT = 6;

describe('finlight-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			FinlightManifestSchema.safeParse(finlightManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...FINLIGHT_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			finlightOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in finlightDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(finlightManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of finlightOperations) {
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
				getFinlightInputSchema(id);
				getFinlightOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of finlightOperations) {
			if (operation.request !== 'none') continue;
			const schema = getFinlightInputSchema(operation.id);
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
		for (const operation of finlightOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (finlightDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getFinlightOutputSchema(operation.id).safeParse({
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
		const wrong = finlightOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						finlightEndpointMeta[o.id as keyof typeof finlightEndpointMeta]
							.riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET route other than the read POSTs as a change', () => {
		// Routes that only read although they are not a GET (a search sent as POST).
		const readPosts: string[] = [];
		const wrong = finlightOperations
			.filter(
				(o) =>
					o.method !== 'GET' &&
					o.id !== 'articles.search' &&
					!readPosts.includes(o.id),
			)
			.filter(
				(o) =>
					finlightEndpointMeta[o.id as keyof typeof finlightEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					finlightEndpointMeta[id as keyof typeof finlightEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

it('checks documented search dates and company selectors', () => {
	const search = getFinlightInputSchema('articles.search');
	expect(search.safeParse({ from: '2026-06-20' }).success).toBe(true);
	expect(search.safeParse({ from: '2026-06-20T12:00:00+01:00' }).success).toBe(
		true,
	);
	expect(search.safeParse({ from: 'not-a-date' }).success).toBe(false);
	const companies = getFinlightInputSchema('companies.list');
	expect(companies.safeParse({ q: 'AMD', mic: 'XNAS' }).success).toBe(true);
	expect(companies.safeParse({ ids: [13], mic: 'XNAS' }).success).toBe(false);
});
