import { mindbodyEndpointMeta } from './endpoints/catalog';
import {
	MindbodyManifestSchema,
	mindbodyDefinitions,
	mindbodyManifest,
	mindbodyOperations,
} from './endpoints/manifest';
import {
	getMindbodyInputSchema,
	getMindbodyOutputSchema,
} from './endpoints/openapi-schema';
import { MINDBODY_OPERATION_IDS } from './endpoints/operation-types';

const ids = mindbodyOperations.map((operation) => operation.id);
const OPERATION_COUNT = 153;

describe('mindbody-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			MindbodyManifestSchema.safeParse(mindbodyManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...MINDBODY_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			mindbodyOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in mindbodyDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(mindbodyManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of mindbodyOperations) {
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
				getMindbodyInputSchema(id);
				getMindbodyOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		let checked = 0;
		for (const operation of mindbodyOperations) {
			if (operation.request !== 'none') continue;
			const schema = getMindbodyInputSchema(operation.id);
			if (/\{[\w.-]+\}/.test(operation.path)) {
				expect(schema.safeParse({}).success).toBe(false);
			}
			const result = schema.safeParse({ __not_a_field__: 1 });
			expect(result.error?.issues.map((issue) => issue.code)).toContain(
				'unrecognized_keys',
			);
			checked++;
		}
		expect(checked).toBeGreaterThan(0);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		let checked = 0;
		for (const operation of mindbodyOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (mindbodyDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			checked++;
			const parsed = getMindbodyOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (!parsed.success) failed.push(operation.id);
			else
				expect(parsed.data).toMatchObject({
					__added_later__: { nested: true },
				});
		}
		expect(failed).toEqual([]);
		expect(checked).toBeGreaterThan(0);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const deletes = mindbodyOperations.filter((o) => o.method === 'DELETE');
		expect(deletes.length).toBeGreaterThan(0);
		const wrong = deletes
			.filter(
				(o) =>
					mindbodyEndpointMeta[o.id as keyof typeof mindbodyEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read except the reads that return credentials (X68)', () => {
		const gets = mindbodyOperations.filter((o) => o.method === 'GET');
		expect(gets.length).toBeGreaterThan(0);
		const wrong = gets
			.filter(
				(o) =>
					mindbodyEndpointMeta[o.id as keyof typeof mindbodyEndpointMeta]
						.riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong.sort()).toEqual([
			'clients.getDirectDebitInfo',
			'sites.listPromoCodes',
		]);
	});

	it('rates every non-GET operation above read, except the listed POST reads', () => {
		const reads = mindbodyOperations
			.filter(
				(o) =>
					o.method !== 'GET' &&
					mindbodyEndpointMeta[o.id as keyof typeof mindbodyEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id)
			.sort();
		expect(reads).toEqual(['sales.validatePromoCode']);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					mindbodyEndpointMeta[id as keyof typeof mindbodyEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
