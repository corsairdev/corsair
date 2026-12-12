import { zeplinEndpointMeta } from './endpoints/catalog';
import {
	ZeplinManifestSchema,
	zeplinDefinitions,
	zeplinManifest,
	zeplinOperations,
} from './endpoints/manifest';
import {
	getZeplinInputSchema,
	getZeplinOutputSchema,
} from './endpoints/openapi-schema';
import { ZEPLIN_OPERATION_IDS } from './endpoints/operation-types';

const ids = zeplinOperations.map((operation) => operation.id);
const OPERATION_COUNT = 118;

describe('zeplin-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			ZeplinManifestSchema.safeParse(zeplinManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...ZEPLIN_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			zeplinOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in zeplinDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(zeplinManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of zeplinOperations) {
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
				getZeplinInputSchema(id);
				getZeplinOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of zeplinOperations) {
			if (operation.request !== 'none') continue;
			const schema = getZeplinInputSchema(operation.id);
			if (/\{[\w.-]+\}/.test(operation.path)) {
				expect(schema.safeParse({}).success).toBe(false);
			}
			const result = schema.safeParse({ __not_a_field__: 1 });
			expect(result.error?.issues.map((issue) => issue.code)).toContain(
				'unrecognized_keys',
			);
		}
	});

	it('preserves fields Zeplin adds to a project', () => {
		expect(
			getZeplinOutputSchema('projects.get').parse({
				id: '5db81e73e1e36ee19f138c1a',
				extra: { label: 'Handoff' },
			}),
		).toMatchObject({ extra: { label: 'Handoff' } });
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = zeplinOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						zeplinEndpointMeta[o.id as keyof typeof zeplinEndpointMeta]
							.riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET route as a change', () => {
		const wrong = zeplinOperations
			.filter((o) => o.method !== 'GET')
			.filter(
				(o) =>
					zeplinEndpointMeta[o.id as keyof typeof zeplinEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					zeplinEndpointMeta[id as keyof typeof zeplinEndpointMeta]
						.description ?? ''
				).length === 0,
		);
		expect(missing).toEqual([]);
	});
});
