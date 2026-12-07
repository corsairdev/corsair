// Optional live smoke reads against Semrush API v4: one cheap read per group.
// Skipped unless LIVE_TEST=1 and SEMRUSH_API_KEY are set.
//
// A key only reaches the areas its plan pays for, so each call must either
// return a response that matches its output schema or fail with 403 and the
// plan hint. A trial key, for example, reaches Local and Map Rank Tracker and
// gets 403 everywhere else. Reads use limit 1 to keep API unit use minimal;
// nothing here creates, spends credits or publishes.
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { SEMRUSH_FORBIDDEN_HINT } from './client';
import { semrush, semrushEndpointSchemas } from './index';

const apiKey = process.env.SEMRUSH_API_KEY;
const shouldRun = process.env.LIVE_TEST === '1' && Boolean(apiKey);
if (!shouldRun) {
	console.warn(
		'Skipping Semrush live test: set LIVE_TEST=1 and SEMRUSH_API_KEY to run.',
	);
}
const live = shouldRun ? describe : describe.skip;

const site = 'semrush.com';
const desktop = { country: 'us', device_type: 'DESKTOP' } as const;

// [operation, input]: one representative read per plugin group.
const reads: Array<[string, Record<string, unknown>]> = [
	['projects.list', { scope: 'ALL', limit: 1, offset: 0 }],
	['keywords.metrics', { keyword: 'seo', country: 'us' }],
	['backlinks.overview', { url: site, scope: 'ROOT_DOMAIN' }],
	['domainAnalytics.supportedCountries', { device_type: 'DESKTOP' }],
	[
		'organicSearch.keywordsMonthly',
		{ url: site, scope: 'ROOT_DOMAIN', ...desktop, limit: 1 },
	],
	[
		'keywordGap.monthlyCounts',
		{
			channel: 'ORGANIC',
			target_url: site,
			target_scope: 'ROOT_DOMAIN',
			competitor_url: 'ahrefs.com',
			competitor_scope: 'ROOT_DOMAIN',
			...desktop,
		},
	],
	[
		'paidSearch.keywordsMonthly',
		{ url: site, scope: 'ROOT_DOMAIN', ...desktop, limit: 1 },
	],
	[
		'shoppingAds.monthly',
		{ url: 'amazon.com', scope: 'ROOT_DOMAIN', ...desktop, limit: 1 },
	],
	['positionTracking.listCampaigns', {}],
	[
		'positionTracking.lookupLocations',
		{ engine: 'GOOGLE', name: 'New York', country_code: 'US' },
	],
	['siteAudit.listCampaigns', { limit: 1 }],
	['trafficMarket.domainCategories', { domain: site }],
	['trafficAudience.ageAndSex', { domain: site, month: '2026-10' }],
	['localLocations.list', { limit: 1 }],
	['localLocations.listCategories', { country: 'US', limit: 1 }],
	['localGbp.listCategories', { country: 'US', limit: 1 }],
	['mapRankTracker.limits', {}],
	['mapRankTracker.listCampaigns', { size: 1 }],
	['enterprise.listWorkspaces', { limit: 1 }],
];

function call(
	api: unknown,
	name: string,
	input: Record<string, unknown>,
): Promise<unknown> {
	const [group, op] = name.split('.') as [string, string];
	const fn = (api as Record<string, Record<string, (i: unknown) => unknown>>)[
		group
	]?.[op];
	if (!fn) throw new Error(`No operation ${name}`);
	return Promise.resolve(fn(input));
}

live('Semrush API v4 live smoke reads', () => {
	let cleanup: () => void;
	let corsair: ReturnType<typeof createCorsair>;

	beforeAll(async () => {
		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'semrush', 'default');
		corsair = createCorsair({
			plugins: [semrush({ key: apiKey })],
			database: testDb.db,
			kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
		});
		cleanup = testDb.cleanup;
	});

	afterAll(() => {
		cleanup?.();
	});

	it.each(reads)(
		'%s returns schema-valid data or a 403 with the plan hint',
		async (name, input) => {
			const api = (corsair as unknown as { semrush: { api: unknown } }).semrush
				.api;
			const result = await call(api, name, input).then(
				(value) => ({ ok: true as const, value }),
				(error: unknown) => ({ ok: false as const, error }),
			);
			if (result.ok) {
				const schema = (
					semrushEndpointSchemas as Record<
						string,
						{ output: { safeParse: (v: unknown) => { success: boolean } } }
					>
				)[name];
				expect(schema?.output.safeParse(result.value).success).toBe(true);
			} else {
				expect(result.error).toMatchObject({ status: 403 });
				expect((result.error as Error).message).toContain(
					SEMRUSH_FORBIDDEN_HINT,
				);
			}
		},
	);
});
