import { enrichlayerEndpointMeta } from './endpoints/catalog';
import {
	EnrichLayerManifestSchema,
	enrichlayerDefinitions,
	enrichlayerManifest,
	enrichlayerOperations,
} from './endpoints/manifest';
import {
	getEnrichLayerInputSchema,
	getEnrichLayerOutputSchema,
} from './endpoints/openapi-schema';
import { ENRICHLAYER_OPERATION_IDS } from './endpoints/operation-types';

const ids = enrichlayerOperations.map((operation) => operation.id);
const OPERATION_COUNT = 28;

describe('enrichlayer-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			EnrichLayerManifestSchema.safeParse(enrichlayerManifest).error?.issues ??
				[],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...ENRICHLAYER_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			enrichlayerOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in enrichlayerDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(enrichlayerManifest);
		expect([...missing]).toEqual([]);
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getEnrichLayerInputSchema(id);
				getEnrichLayerOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('rejects undocumented company and person search filters', () => {
		expect(
			getEnrichLayerInputSchema('companies.search')
				.safeParse({
					country: 'US',
					page_size: '10',
					role_search: 'CEO',
				})
				.error?.issues.map((issue) => issue.code),
		).toContain('unrecognized_keys');
		expect(
			getEnrichLayerInputSchema('people.search').safeParse({
				country: 'US',
				page_size: '10',
				use_cache: 'stale',
			}).success,
		).toBe(false);
	});

	it('preserves new fields in a vendor credit response', () => {
		expect(
			getEnrichLayerOutputSchema('credits.get').parse({
				credit_balance: 42,
				plan: { tier: 'Growth' },
			}),
		).toEqual({ credit_balance: 42, plan: { tier: 'Growth' } });
	});
});

describe('risk levels (R8)', () => {
	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					enrichlayerEndpointMeta[id as keyof typeof enrichlayerEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

it('validates documented employee limits and email validation aliases', () => {
	const url = 'https://www.linkedin.com/company/enrich-layer';
	const employees = getEnrichLayerInputSchema('employees.list');
	expect(
		employees.safeParse({
			url,
			page_size: '1',
			boolean_role_search: 'x'.repeat(255),
		}).success,
	).toBe(true);
	expect(
		employees.safeParse({
			url,
			page_size: '1',
			boolean_role_search: 'x'.repeat(256),
		}).success,
	).toBe(false);
	const search = getEnrichLayerInputSchema('employees.search');
	expect(
		search.safeParse({
			company_profile_url: url,
			page_size: '1',
			keyword_boolean: 'x'.repeat(256),
		}).success,
	).toBe(false);
	const email = getEnrichLayerInputSchema('emails.findPersonal');
	const profile_url = 'https://www.linkedin.com/in/williamhgates';
	expect(
		email.safeParse({
			profile_url,
			page_size: '1',
			email_validation: 'include',
		}).success,
	).toBe(true);
	expect(
		email.safeParse({
			profile_url,
			page_size: '1',
			email_validation: 'exclude',
		}).success,
	).toBe(true);
});

it('normalizes documented case-insensitive job filters and rejects unknown values', () => {
	for (const id of ['jobs.count', 'jobs.list'] as const) {
		const schema = getEnrichLayerInputSchema(id);
		const args = {
			search_id: '1035',
			job_type: 'FULL-TIME',
			when: 'Past-Week',
		};
		expect(schema.safeParse(args).data).toMatchObject({
			job_type: 'full-time',
			when: 'past-week',
		});
		expect(
			schema.safeParse({ ...args, job_type: 'unrecognized' }).success,
		).toBe(false);
	}
});

it('rejects a blank second identifier on profile, email and phone endpoints', () => {
	const profile_url = 'https://www.linkedin.com/in/williamhgates';
	for (const id of [
		'people.get',
		'emails.findPersonal',
		'phones.findPersonal',
	] as const) {
		const schema = getEnrichLayerInputSchema(id);
		const args =
			id === 'people.get' ? { profile_url } : { profile_url, page_size: '1' };
		expect(schema.safeParse(args).success).toBe(true);
		expect(
			schema.safeParse({ ...args, twitter_profile_url: ' ' }).success,
		).toBe(false);
	}
});
