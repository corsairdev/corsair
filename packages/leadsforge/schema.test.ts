import { leadsforgeEndpointMeta } from './endpoints/catalog';
import {
	LeadsforgeManifestSchema,
	leadsforgeDefinitions,
	leadsforgeManifest,
	leadsforgeOperations,
} from './endpoints/manifest';
import {
	getLeadsforgeInputSchema,
	getLeadsforgeOutputSchema,
} from './endpoints/openapi-schema';
import { LEADSFORGE_OPERATION_IDS } from './endpoints/operation-types';

const ids = leadsforgeOperations.map((operation) => operation.id);
const OPERATION_COUNT = 52;

describe('leadsforge-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			LeadsforgeManifestSchema.safeParse(leadsforgeManifest).error?.issues ??
				[],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...LEADSFORGE_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			leadsforgeOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in leadsforgeDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(leadsforgeManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of leadsforgeOperations) {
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
				getLeadsforgeInputSchema(id);
				getLeadsforgeOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown input keys', () => {
		const pathOperations = leadsforgeOperations.filter((operation) =>
			/\{[\w.-]+\}/.test(operation.path),
		);
		expect(pathOperations.length).toBeGreaterThan(0);
		for (const operation of pathOperations)
			expect(getLeadsforgeInputSchema(operation.id).safeParse({}).success).toBe(
				false,
			);
		for (const operation of leadsforgeOperations) {
			const schema = getLeadsforgeInputSchema(operation.id);
			const result = schema.safeParse({ __not_a_field__: 1 });
			expect(result.error?.issues.map((issue) => issue.code)).toContain(
				'unrecognized_keys',
			);
		}
	});

	it('requires approval before starting a list or bulk job', () => {
		expect(leadsforgeEndpointMeta['followers.start'].riskLevel).toBe(
			'destructive',
		);
		expect(leadsforgeEndpointMeta['enrichment.startEmails'].riskLevel).toBe(
			'destructive',
		);
	});
	it('caps batch jobs and requires exactly one identifier mode', () => {
		const batch = getLeadsforgeInputSchema('enrichment.startEmails');
		const personIDs = Array(26).fill('6f1e2d3c-4b5a-5968-8776-a5b4c3d2e1f0');
		expect(batch.safeParse({ personIDs }).success).toBe(false);
		expect(batch.safeParse({ personIDs: personIDs.slice(0, 25) }).success).toBe(
			true,
		);
		expect(
			batch.safeParse({
				personIDs: personIDs.slice(0, 1),
				people: [
					{ linkedinURL: 'https://www.linkedin.com/in/example-profile' },
				],
			}).success,
		).toBe(false);
	});

	it('rejects unknown nested filters, unsigned callbacks and unchecked lists', () => {
		expect(
			getLeadsforgeInputSchema('search.findPeople').safeParse({
				limit: 10,
				leadJobTitles: { include: ['CTO'], extra: true },
			}).success,
		).toBe(false);
		expect(
			getLeadsforgeInputSchema('enrichment.startEmails').safeParse({
				people: [
					{ linkedinURL: 'https://www.linkedin.com/in/example-profile' },
				],
				webhookURL: 'https://example.test/hooks',
			}).success,
		).toBe(false);
		expect(
			getLeadsforgeInputSchema('salesNavigator.start').safeParse({
				salesnavUrl:
					'https://www.linkedin.com/sales/search/people?keywords=cto',
			}).success,
		).toBe(false);
	});

	it('blocks path traversal and malformed idempotency headers in the public schema', () => {
		expect(
			getLeadsforgeInputSchema('enrichment.getJob').safeParse({ jobID: '..' })
				.success,
		).toBe(false);
		expect(
			getLeadsforgeInputSchema('enrichment.startEmails').safeParse({
				people: [
					{ linkedinURL: 'https://www.linkedin.com/in/example-profile' },
				],
				idempotencyKey: 'line1\nline2',
			}).success,
		).toBe(false);
	});
});

it('applies the documented page, suggestion and radius bounds', () => {
	const jobID = '5f1c2e3a-0b1d-4c2e-9f3a-1b2c3d4e5f60';
	const followers = getLeadsforgeInputSchema('followersV2.listResults');
	expect(followers.safeParse({ jobID, limit: 501 }).success).toBe(false);
	expect(followers.safeParse({ jobID, limit: 500 }).success).toBe(true);
	expect(followers.safeParse({ jobID }).success).toBe(true);

	const locations = getLeadsforgeInputSchema('search.suggestLocations');
	expect(locations.safeParse({ search: 'New York', limit: 26 }).success).toBe(
		false,
	);
	expect(locations.safeParse({ search: 'New York', limit: 25 }).success).toBe(
		true,
	);
	expect(locations.safeParse({ search: 'New York' }).success).toBe(true);

	const maps = getLeadsforgeInputSchema('maps.startSearch');
	const input = {
		lat: 40.758,
		lng: -73.9855,
		limit: 25,
		keywords: ['dentist'],
	};
	expect(maps.safeParse({ ...input, radiusKm: 0 }).success).toBe(false);
	expect(maps.safeParse({ ...input, radiusKm: 500 }).success).toBe(true);
});
