import { censusbureauEndpointMeta } from './endpoints/catalog';
import {
	CensusbureauManifestSchema,
	censusbureauDefinitions,
	censusbureauManifest,
	censusbureauOperations,
} from './endpoints/manifest';
import {
	getCensusbureauInputSchema,
	getCensusbureauOutputSchema,
} from './endpoints/openapi-schema';
import { CENSUSBUREAU_OPERATION_IDS } from './endpoints/operation-types';

const ids = censusbureauOperations.map((operation) => operation.id);
const OPERATION_COUNT = 10;

describe('censusbureau-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			CensusbureauManifestSchema.safeParse(censusbureauManifest).error
				?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...CENSUSBUREAU_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			censusbureauOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in censusbureauDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(censusbureauManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of censusbureauOperations) {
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
				getCensusbureauInputSchema(id);
				getCensusbureauOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires a dataset path and rejects unknown query fields', () => {
		const schema = getCensusbureauInputSchema('datasets.get');
		expect(schema.safeParse({ dataset: '2024/acs/acs5' }).success).toBe(true);
		expect(schema.safeParse({}).success).toBe(false);
		expect(
			schema.safeParse({ dataset: '2024/acs/acs5', extra: true }).success,
		).toBe(false);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		for (const operation of censusbureauOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (censusbureauDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getCensusbureauOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (!parsed.success) failed.push(operation.id);
		}
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = censusbureauOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						censusbureauEndpointMeta[
							o.id as keyof typeof censusbureauEndpointMeta
						].riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read', () => {
		const wrong = censusbureauOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					String(
						censusbureauEndpointMeta[
							o.id as keyof typeof censusbureauEndpointMeta
						].riskLevel,
					) !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					censusbureauEndpointMeta[id as keyof typeof censusbureauEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
