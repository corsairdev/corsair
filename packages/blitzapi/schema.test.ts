import { FREE_ROUTES } from './client';
import { blitzapiEndpointMeta } from './endpoints/catalog';
import {
	BlitzApiManifestSchema,
	blitzapiDefinitions,
	blitzapiManifest,
	blitzapiOperations,
} from './endpoints/manifest';
import {
	getBlitzApiInputSchema,
	getBlitzApiOutputSchema,
} from './endpoints/openapi-schema';
import type { BlitzApiOperationInputs } from './endpoints/operation-types';
import { BLITZAPI_OPERATION_IDS } from './endpoints/operation-types';

const ids = blitzapiOperations.map((operation) => operation.id);
const OPERATION_COUNT = 25;

describe('blitzapi-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			BlitzApiManifestSchema.safeParse(blitzapiManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...BLITZAPI_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			blitzapiOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in blitzapiDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(blitzapiManifest);
		expect([...missing]).toEqual([]);
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getBlitzApiInputSchema(id);
				getBlitzApiOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('caps search requests at 100 results', () => {
		expect(
			getBlitzApiInputSchema('search.findPeople').safeParse({
				max_results: 101,
			}).success,
		).toBe(false);
	});

	it('rejects undocumented nested filters', () => {
		expect(
			getBlitzApiInputSchema('search.findCompanies').safeParse({
				company: { unknown_filter: true },
			}).success,
		).toBe(false);
	});

	it('requires message and contact independently for feedback', () => {
		const schema = getBlitzApiInputSchema('feedback.send');
		const subject = 'Issue';
		expect(
			schema.safeParse({ subject, contact: 'support@example.test' }).success,
		).toBe(false);
		expect(
			schema.safeParse({ subject, message: 'The display name is outdated.' })
				.success,
		).toBe(false);
		expect(blitzapiEndpointMeta['feedback.send'].riskLevel).toBe('destructive');
	});

	it('requires at least one documented identifier for company match', () => {
		const schema = getBlitzApiInputSchema('companies.match');
		// @ts-expect-error A location alone is not a company identifier.
		const invalid: BlitzApiOperationInputs['companies.match'] = {
			location: 'Lyon',
		};
		expect(schema.safeParse(invalid).success).toBe(false);
		for (const args of [
			{ company_name: 'Acme' },
			{ company_domain: 'acme.com' },
			{ company_linkedin_url: 'https://www.linkedin.com/company/acme' },
		]) {
			expect(schema.safeParse(args).success).toBe(true);
		}
	});

	it('accepts plain and include-exclude filters with the same list cap', () => {
		const schema = getBlitzApiInputSchema('search.findCompanies');
		expect(
			schema.safeParse({
				company: {
					hq: {
						country_code: ['GB'],
						continent: ['Europe'],
						sales_region: ['EMEA'],
					},
				},
			}).success,
		).toBe(true);
		expect(
			schema.safeParse({
				company: { hq: { country_code: { include: ['GB'], exclude: ['FR'] } } },
			}).success,
		).toBe(true);
		expect(
			schema.safeParse({ company: { hq: { continent: ['unknown'] } } }).success,
		).toBe(false);
	});
});

it('requires a positive acknowledgement in the exported feedback output schema', () => {
	const schema = getBlitzApiOutputSchema('feedback.send');
	expect(schema.safeParse({ success: true, message: 'Recorded' }).success).toBe(
		true,
	);
	expect(
		schema.safeParse({ success: false, message: 'Not recorded' }).success,
	).toBe(false);
	expect(schema.safeParse({ message: 'Missing acknowledgement' }).success).toBe(
		false,
	);
});

it('lists exactly the routes documented as costing 0 records as free', () => {
	const free = blitzapiOperations
		.filter((operation) =>
			/Costs? ?:? (?:0|zero) records/.test(
				blitzapiEndpointMeta[operation.id as keyof typeof blitzapiEndpointMeta]
					.description,
			),
		)
		.map((operation) => operation.path)
		.sort();
	expect(free).toEqual([...FREE_ROUTES].sort());
});
