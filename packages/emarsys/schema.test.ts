import { emarsysEndpointMeta } from './endpoints/catalog';
import {
	EmarsysManifestSchema,
	emarsysDefinitions,
	emarsysManifest,
	emarsysOperations,
} from './endpoints/manifest';
import {
	getEmarsysInputSchema,
	getEmarsysOutputSchema,
} from './endpoints/openapi-schema';
import { EMARSYS_OPERATION_IDS } from './endpoints/operation-types';

const ids = emarsysOperations.map((operation) => operation.id);
const OPERATION_COUNT = 102;

describe('emarsys-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			EmarsysManifestSchema.safeParse(emarsysManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...EMARSYS_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			emarsysOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in emarsysDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(emarsysManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of emarsysOperations) {
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const required = new Set(
				(operation.input.required as string[] | undefined) ?? [],
			);
			for (const [name, schema] of Object.entries(properties)) {
				if (
					schema['x-corsair-in'] === 'path' &&
					!required.has(name) &&
					!(operation.id === 'segments.listSegments' && name === 'segmentId') &&
					!(
						operation.id === 'trackedLinks.listTrackedLinksInEmailCampaign' &&
						name === 'relativeId'
					)
				) {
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
				getEmarsysInputSchema(id);
				getEmarsysOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of emarsysOperations) {
			if (operation.request !== 'none') continue;
			const schema = getEmarsysInputSchema(operation.id);
			if ((operation.input.required as string[] | undefined)?.length) {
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
		for (const operation of emarsysOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (emarsysDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getEmarsysOutputSchema(operation.id).safeParse({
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
		const wrong = emarsysOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					String(
						emarsysEndpointMeta[o.id as keyof typeof emarsysEndpointMeta]
							.riskLevel,
					) !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET route other than the read POSTs as a change', () => {
		// Routes that only read although they are not a GET (a search sent as POST).
		const readPosts: string[] = [
			'contacts.getData',
			'reporting.requestEmailReportingV2CampaignsResponseSummaryFilter',
			'emailCampaigns.getUrlLaunchedEmailCampaignContent',
			'emailCampaigns.listEmailCampaignLaunches',
			'emailCampaigns.previewEmailCampaignContents',
			'emailCampaigns.queryDeliveryStatus',
			'emailCampaigns.queryEmailResponseMetricsAndDeliverability',
		];
		const wrong = emarsysOperations
			.filter((o) => o.method !== 'GET' && !readPosts.includes(o.id))
			.filter(
				(o) =>
					emarsysEndpointMeta[o.id as keyof typeof emarsysEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					emarsysEndpointMeta[id as keyof typeof emarsysEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
