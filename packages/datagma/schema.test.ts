import { datagmaEndpointMeta } from './endpoints/catalog';
import {
	DatagmaManifestSchema,
	datagmaDefinitions,
	datagmaManifest,
	datagmaOperations,
} from './endpoints/manifest';
import {
	getDatagmaInputSchema,
	getDatagmaOutputSchema,
} from './endpoints/openapi-schema';
import { DATAGMA_OPERATION_IDS } from './endpoints/operation-types';

const ids = datagmaOperations.map((operation) => operation.id);
const OPERATION_COUNT = 15;

describe('datagma-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			DatagmaManifestSchema.safeParse(datagmaManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...DATAGMA_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			datagmaOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in datagmaDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(datagmaManifest);
		expect([...missing]).toEqual([]);
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getDatagmaInputSchema(id);
				getDatagmaOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					datagmaEndpointMeta[id as keyof typeof datagmaEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

it('applies company and person identifiers in the exported input schema', () => {
	expect(
		getDatagmaInputSchema('companies.findSiren').safeParse({}).success,
	).toBe(false);
	expect(
		getDatagmaInputSchema('companies.findSiren').safeParse({
			domain: 'example.test',
		}).success,
	).toBe(true);
	expect(
		getDatagmaInputSchema('people.checkJobChange').safeParse({
			companyName: 'Acme',
		}).success,
	).toBe(false);
	expect(
		getDatagmaInputSchema('people.search').safeParse({
			currentJobTitle: 'Developer',
		}).success,
	).toBe(false);
	expect(
		getDatagmaInputSchema('people.search').safeParse({
			currentJobTitle: 'Developer',
			domain: 'example.test',
		}).success,
	).toBe(true);
	const enrich = getDatagmaInputSchema('profiles.enrich');
	expect(enrich.safeParse({ fullName: 'Jane Doe' }).success).toBe(false);
	expect(
		enrich.safeParse({ firstName: 'Jane', lastName: 'Doe', data: 'Acme' })
			.success,
	).toBe(true);
});

it('rejects blank lookup data and incomplete names in the published profile schema', () => {
	const schema = getDatagmaInputSchema('profiles.enrich');
	expect(schema.safeParse({ data: '   ' }).error?.issues).toEqual([
		expect.objectContaining({
			path: ['data'],
			message: 'Provide a non-blank lookup value.',
		}),
	]);
	expect(
		schema.safeParse({ data: 'x', firstName: 'Jane' }).error?.issues,
	).toEqual([
		expect.objectContaining({
			path: ['lastName'],
			message: 'Required when firstName is provided.',
		}),
	]);
});
