import { quireEndpointMeta } from './endpoints/catalog';
import {
	QuireManifestSchema,
	quireDefinitions,
	quireManifest,
	quireOperations,
} from './endpoints/manifest';
import {
	getQuireInputSchema,
	getQuireOutputSchema,
} from './endpoints/openapi-schema';
import { QUIRE_OPERATION_IDS } from './endpoints/operation-types';

const ids = quireOperations.map((operation) => operation.id);
const OPERATION_COUNT = 211;

describe('quire-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			QuireManifestSchema.safeParse(quireManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...QUIRE_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(quireOperations.map((o) => `${o.method} ${o.path}`));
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
					!(inner in quireDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(quireManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of quireOperations) {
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
				getQuireInputSchema(id);
				getQuireOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of quireOperations) {
			if (operation.request !== 'none') continue;
			const schema = getQuireInputSchema(operation.id);
			if (/\{[\w.-]+\}/.test(operation.path)) {
				expect(schema.safeParse({}).success).toBe(false);
			}
			const result = schema.safeParse({ __not_a_field__: 1 });
			expect(result.error?.issues.map((issue) => issue.code)).toContain(
				'unrecognized_keys',
			);
		}
	});

	it('preserves new fields on a compact task record', () => {
		expect(
			getQuireOutputSchema('tasks.get').parse({
				oid: 'YxjapXXRCOYxoaiCT4tT3OQm',
				id: 101,
				extra: true,
			}),
		).toMatchObject({ id: 101, extra: true });
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = quireOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						quireEndpointMeta[o.id as keyof typeof quireEndpointMeta].riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET route as a change', () => {
		const wrong = quireOperations
			.filter((o) => o.method !== 'GET')
			.filter(
				(o) =>
					quireEndpointMeta[o.id as keyof typeof quireEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					quireEndpointMeta[id as keyof typeof quireEndpointMeta].description ??
					''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
