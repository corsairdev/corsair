import { serpstatEndpointMeta } from './endpoints/catalog';
import {
	SerpstatManifestSchema,
	serpstatDefinitions,
	serpstatManifest,
	serpstatOperations,
} from './endpoints/manifest';
import {
	getSerpstatInputSchema,
	getSerpstatOutputSchema,
} from './endpoints/openapi-schema';
import { SERPSTAT_OPERATION_IDS } from './endpoints/operation-types';

const ids = serpstatOperations.map((operation) => operation.id);
const OPERATION_COUNT = 65;

describe('serpstat-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			SerpstatManifestSchema.safeParse(serpstatManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and JSON-RPC method`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...SERPSTAT_OPERATION_IDS].sort()).toEqual([...ids].sort());
		expect(new Set(serpstatOperations.map((o) => o.rpcMethod)).size).toBe(
			OPERATION_COUNT,
		);
		// JSON-RPC: every call is POST / and names its method in the body.
		expect([
			...new Set(serpstatOperations.map((o) => `${o.method} ${o.path}`)),
		]).toEqual(['POST /']);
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
					!(inner in serpstatDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(serpstatManifest);
		expect([...missing]).toEqual([]);
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getSerpstatInputSchema(id);
				getSerpstatOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('refuses unknown keys on every route', () => {
		for (const operation of serpstatOperations) {
			const result = getSerpstatInputSchema(operation.id).safeParse({
				__not_a_field__: 1,
			});
			expect([
				operation.id,
				result.error?.issues.some(
					(issue) => issue.code === 'unrecognized_keys',
				),
			]).toEqual([operation.id, true]);
		}
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		for (const operation of serpstatOperations) {
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (serpstatDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getSerpstatOutputSchema(operation.id).safeParse({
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
	it('marks every GET read', () => {
		const wrong = serpstatOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					String(
						serpstatEndpointMeta[o.id as keyof typeof serpstatEndpointMeta]
							.riskLevel,
					) !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET operation write or destructive, except the listed reads', () => {
		// Reads sent as POST (they spend credit and change nothing), named so a new one is a decision.
		const postReads = new Set<string>([
			'aiOverviews.getSummary',
			'aiOverviews.listBrandOpportunities',
			'backlinks.getChangesHistory',
			'backlinks.getIntersectionSummary',
			'backlinks.getRankDistribution',
			'backlinks.getSummary',
			'backlinks.getTldDistribution',
			'backlinks.getTopAnchors',
			'backlinks.listAnchors',
			'backlinks.listIntersection',
			'backlinks.listLost',
			'backlinks.listLostOutlinks',
			'backlinks.listNew',
			'backlinks.listOutDomains',
			'backlinks.listOutThreatLinks',
			'backlinks.listOutThreats',
			'backlinks.listOutlinks',
			'backlinks.listRedirectedDomains',
			'backlinks.listReferringDomains',
			'backlinks.listThreatLinks',
			'backlinks.listThreats',
			'backlinks.listTopPages',
			'categories.list',
			'categories.listTopDomains',
			'classification.getTask',
			'classification.listTasks',
			'credits.getAuditStats',
			'credits.getStats',
			'domains.exportPositions',
			'domains.getHistory',
			'domains.getInfo',
			'domains.getRatings',
			'domains.getRegionsCount',
			'domains.getRegionsTraffic',
			'domains.listAdKeywords',
			'domains.listAdsCompetitors',
			'domains.listCommonKeywords',
			'domains.listCompetitors',
			'domains.listKeywords',
			'domains.listKeywordsByLanguage',
			'domains.listTopUrls',
			'domains.listUniqueKeywords',
			'domains.listUrls',
			'keywords.exportPhrase',
			'keywords.exportSuggestions',
			'keywords.getFullTop',
			'keywords.getInfo',
			'keywords.getTop',
			'keywords.getTrends',
			'keywords.list',
			'keywords.listAdKeywords',
			'keywords.listAdsCompetitors',
			'keywords.listCompetitors',
			'keywords.listRelated',
			'keywords.listSuggestions',
			'keywords.listTopUrls',
			'serp.getRealtime',
			'urls.getTrafficSummary',
			'urls.listCompetitors',
			'urls.listKeywords',
			'urls.listMissingKeywords',
			'volumeChecker.getTaskResult',
			'volumeChecker.getTaskStatus',
		]);
		const wrong = serpstatOperations
			.filter((o) => o.method !== 'GET' && !postReads.has(o.id))
			.filter(
				(o) =>
					String(
						serpstatEndpointMeta[o.id as keyof typeof serpstatEndpointMeta]
							.riskLevel,
					) === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
		for (const id of postReads) {
			expect(
				serpstatOperations.some((o) => o.id === id && o.method !== 'GET'),
			).toBe(true);
		}
	});

	it('pins the risk level of every operation that is not a read', () => {
		const levels = Object.fromEntries(
			serpstatOperations
				.filter(
					(o) =>
						String(
							serpstatEndpointMeta[o.id as keyof typeof serpstatEndpointMeta]
								.riskLevel,
						) !== 'read',
				)
				.map((o) => [
					o.id,
					String(
						serpstatEndpointMeta[o.id as keyof typeof serpstatEndpointMeta]
							.riskLevel,
					),
				]),
		);
		expect(levels).toEqual({
			'classification.addTask': 'destructive',
			'volumeChecker.addTask': 'destructive',
		});
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					serpstatEndpointMeta[id as keyof typeof serpstatEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
