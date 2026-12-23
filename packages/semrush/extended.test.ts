import { logEventFromContext } from 'corsair/core';
import { SEMRUSH_FORBIDDEN_HINT } from './client';
import {
	semrushExtendedEndpointMeta,
	semrushExtendedEndpointSchemas,
} from './endpoints/extended-registry';
import { SemrushValidationError } from './endpoints/helpers';
import { extendedFixtures } from './extended-fixtures';
import type { SemrushContext } from './index';
import { semrush } from './index';

// Position Tracking, Site Audit, Traffic & Market, Local, Map Rank Tracker and
// Enterprise: one request-seam test per operation, driven by the inputs and the
// response examples documented on developer.semrush.com/api/v4.

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(),
}));

const mockLogEvent = logEventFromContext as jest.Mock;
const ctx = {
	key: 'semrush-v4-key',
	$getAccountId: async () => 'test-account-id',
	database: undefined,
	endpoints: {},
} as SemrushContext;

type Handler = (c: SemrushContext, input: unknown) => Promise<unknown>;

function handlerFor(name: string): Handler {
	const endpoints = semrush().endpoints as unknown as Record<
		string,
		Record<string, Handler>
	>;
	const [group, action] = name.split('.');
	const fn = endpoints[group ?? '']?.[action ?? ''];
	if (!fn) throw new Error(`no handler for ${name}`);
	return fn;
}

function jsonResponse(body: unknown, status = 200): Response {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers: body === undefined ? {} : { 'Content-Type': 'application/json' },
	});
}

describe('Semrush v4 extended areas at the fetch boundary', () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');

	afterEach(() => {
		fetchMock.mockReset();
		mockLogEvent.mockReset();
	});

	it('covers 142 operations with one fixture each', () => {
		expect(extendedFixtures).toHaveLength(142);
		expect(Object.keys(semrushExtendedEndpointMeta)).toHaveLength(142);
		expect(new Set(extendedFixtures.map((f) => f.name)).size).toBe(142);
	});

	it.each(extendedFixtures.map((f) => [f.name, f] as const))(
		'%s sends the documented method, path, query and body and parses the documented response',
		async (_name, fx) => {
			fetchMock.mockResolvedValueOnce(
				fx.response === null
					? new Response(null, { status: 204 })
					: jsonResponse(fx.response),
			);
			const result = await handlerFor(fx.name)(ctx, fx.input);

			expect(fetchMock).toHaveBeenCalledTimes(1);
			const [url, init] = fetchMock.mock.calls[0] ?? [];
			const parsed = new URL(String(url));
			const input = fx.input as Record<string, unknown>;
			let expectedPath = `/apis/v4${fx.path}`;
			for (const [field, slot] of Object.entries(fx.pathParams)) {
				expectedPath = expectedPath.replace(
					`:${slot}`,
					encodeURIComponent(String(input[field])),
				);
			}
			expect(parsed.origin).toBe('https://api.semrush.com');
			expect(parsed.pathname).toBe(expectedPath);
			expect(init?.method).toBe(fx.method);
			expect(new Headers(init?.headers).get('authorization')).toBe(
				'Apikey semrush-v4-key',
			);
			for (const key of fx.queryKeys) {
				const value = input[key];
				expect(parsed.searchParams.get(key)).toBe(
					Array.isArray(value) ? value.join(',') : String(value),
				);
			}
			if (fx.bodyKeys.length > 0) {
				const body = JSON.parse(String(init?.body));
				for (const key of fx.bodyKeys) {
					expect(body[key]).toEqual(input[key]);
				}
			} else if (fx.method === 'GET') {
				expect(init?.body).toBeUndefined();
			}
			expect(result).toEqual(fx.response ?? { success: true });
			expect(mockLogEvent).toHaveBeenCalledWith(
				ctx,
				`semrush.${fx.name}`,
				{},
				'completed',
			);
		},
	);

	it.each(extendedFixtures.map((f) => [f.name, f] as const))(
		'%s output schema accepts the documented response example',
		(name, fx) => {
			const schema =
				semrushExtendedEndpointSchemas[
					name as keyof typeof semrushExtendedEndpointSchemas
				].output;
			const res = schema.safeParse(fx.response ?? { success: true });
			expect(res.success).toBe(true);
		},
	);

	it('rejects missing required inputs before any network call', async () => {
		await expect(
			handlerFor('positionTracking.createCampaign')(ctx, {}),
		).rejects.toBeInstanceOf(SemrushValidationError);
		await expect(
			handlerFor('trafficMarket.trendMonthly')(ctx, { url: 'example.com' }),
		).rejects.toBeInstanceOf(SemrushValidationError);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('refuses dot segments and encodes path identifiers', async () => {
		await expect(
			handlerFor('localLocations.get')(ctx, { location_id: '..' }),
		).rejects.toBeInstanceOf(SemrushValidationError);
		await expect(
			handlerFor('siteAudit.getCampaign')(ctx, { campaign_id: '12/34' }),
		).rejects.toBeInstanceOf(SemrushValidationError);
		expect(fetchMock).not.toHaveBeenCalled();

		fetchMock.mockResolvedValueOnce(jsonResponse({ data: {} }));
		await handlerFor('localLocations.get')(ctx, { location_id: 'a/b?c' });
		const [url] = fetchMock.mock.calls[0] ?? [];
		expect(new URL(String(url)).pathname).toBe(
			'/apis/v4/local/v1/locations/a%2Fb%3Fc',
		);
	});

	it('accepts scheduled_date: null on GBP posts and sends it as null', async () => {
		const response = {
			meta: { success: true, status_code: 200 },
			data: { id: 'post-001', status: 'DRAFT', scheduled_date: null },
		};
		fetchMock
			.mockResolvedValueOnce(jsonResponse(response))
			.mockResolvedValueOnce(jsonResponse(response));
		await handlerFor('localGbp.createPost')(ctx, {
			location_id: 'loc-1',
			status: 'DRAFT',
			content: 'Draft post',
			scheduled_date: null,
		});
		await handlerFor('localGbp.updatePost')(ctx, {
			post_id: 'post-001',
			update_mask: ['scheduled_date'],
			location_id: 'loc-1',
			content: 'Draft post',
			scheduled_date: null,
		});
		for (const [, init] of fetchMock.mock.calls) {
			expect(JSON.parse(String(init?.body))).toMatchObject({
				scheduled_date: null,
			});
		}
	});

	it('sends a JSON body on DELETE routes that take one', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse({ meta: {}, data: {} }));
		await handlerFor('positionTracking.deleteKeywords')(ctx, {
			campaign_id: '2132421_3214',
			keywords: ['seo tools'],
		});
		const [, init] = fetchMock.mock.calls[0] ?? [];
		expect(init?.method).toBe('DELETE');
		expect(JSON.parse(String(init?.body))).toEqual({
			keywords: ['seo tools'],
		});
	});

	it('puts update_mask and validate_only in the query and the location fields in the body', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse({ data: {} }));
		await handlerFor('localLocations.update')(ctx, {
			location_id: 'loc1',
			update_mask: ['business_name', 'city'],
			validate_only: true,
			business_name: 'Corsair Test',
			city: 'Delta',
		});
		const [url, init] = fetchMock.mock.calls[0] ?? [];
		const parsed = new URL(String(url));
		expect(parsed.searchParams.get('update_mask')).toBe('business_name,city');
		expect(parsed.searchParams.get('validate_only')).toBe('true');
		expect(JSON.parse(String(init?.body))).toEqual({
			business_name: 'Corsair Test',
			city: 'Delta',
		});
	});

	it('returns a response whose fields have the wrong type as received, instead of throwing after a successful call', async () => {
		const odd = { meta: { success: true }, data: 'unexpected-shape' };
		fetchMock.mockResolvedValueOnce(jsonResponse(odd));
		await expect(
			handlerFor('trafficMarket.trendMonthly')(ctx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				date_from: '2026-01',
				date_to: '2026-03',
			}),
		).resolves.toEqual(odd);
		expect(mockLogEvent).toHaveBeenCalledWith(
			ctx,
			'semrush.trafficMarket.trendMonthly',
			{},
			'completed',
		);
	});

	it('accepts null and missing response fields', async () => {
		fetchMock.mockResolvedValueOnce(
			jsonResponse({ meta: { success: true }, data: [{ category: null }] }),
		);
		await expect(
			handlerFor('trafficMarket.domainCategories')(ctx, { domain: 'a.com' }),
		).resolves.toEqual({ meta: { success: true }, data: [{ category: null }] });
	});

	it('takes cid or place IDs for Map Rank Tracker heatmap and metrics', async () => {
		const base = { campaign_id: 'c1', keywordId: 'k1' };
		await expect(
			handlerFor('mapRankTracker.metrics')(ctx, base),
		).rejects.toBeInstanceOf(SemrushValidationError);
		await expect(
			handlerFor('mapRankTracker.heatmap')(ctx, {
				...base,
				reportDate: '2026-11-01',
				cid: '',
			}),
		).rejects.toBeInstanceOf(SemrushValidationError);
		expect(fetchMock).not.toHaveBeenCalled();
		fetchMock.mockImplementation(async () =>
			jsonResponse({ meta: { success: true } }),
		);
		await handlerFor('mapRankTracker.metrics')(ctx, {
			...base,
			place_ids: 'p1',
		});
		await handlerFor('mapRankTracker.heatmap')(ctx, {
			...base,
			reportDate: '2026-11-01',
			cid: '123',
		});
		const urls = fetchMock.mock.calls.map(([u]) => new URL(String(u)));
		expect(urls[0]?.searchParams.get('place_ids')).toBe('p1');
		expect(urls[0]?.searchParams.has('cid')).toBe(false);
		expect(urls[1]?.searchParams.get('cid')).toBe('123');
	});

	it('surfaces API errors with status and without the key or query', async () => {
		fetchMock.mockResolvedValueOnce(
			jsonResponse({ meta: { success: false, status_code: 403 } }, 403),
		);
		const err = await handlerFor('enterprise.listWorkspaces')(ctx, {
			limit: 5,
		}).catch((e: unknown) => e);
		expect(err).toMatchObject({ status: 403 });
		expect((err as Error).message).toContain(SEMRUSH_FORBIDDEN_HINT);
		// A 403 can also come from a resource the account can't reach (a location,
		// a project), so the hint names the plan as a common cause, not the cause.
		expect(SEMRUSH_FORBIDDEN_HINT).toContain('A common cause is');
		expect(SEMRUSH_FORBIDDEN_HINT).toContain(
			'may lack permission for this specific project, location or resource',
		);
		expect(JSON.stringify(err)).not.toContain('semrush-v4-key');
		expect(String((err as { url?: string }).url)).not.toContain('limit=5');
	});

	it('adds the plan hint only to 403, not to a 401 bad key', async () => {
		fetchMock.mockResolvedValueOnce(
			jsonResponse({ meta: { success: false, status_code: 401 } }, 401),
		);
		const err = await handlerFor('enterprise.listWorkspaces')(ctx, {
			limit: 5,
		}).catch((e: unknown) => e);
		expect(err).toMatchObject({ status: 401 });
		expect((err as Error).message).not.toContain(SEMRUSH_FORBIDDEN_HINT);
	});

	it('marks spending, publishing and deleting operations destructive', () => {
		const meta = semrushExtendedEndpointMeta as Record<
			string,
			{ riskLevel: string; irreversible?: boolean }
		>;
		for (const fx of extendedFixtures) {
			const m = meta[fx.name];
			expect(m).toBeDefined();
			if (fx.method === 'GET') expect(m?.riskLevel).toBe('read');
			if (fx.method === 'DELETE') {
				expect(['destructive', 'write']).toContain(m?.riskLevel);
			}
		}
		for (const name of [
			'positionTracking.createCampaign',
			'positionTracking.addKeywords',
			'siteAudit.startAudit',
			'localLocations.create',
			'localReviews.addComment',
			'localGbp.createPost',
			'mapRankTracker.collect',
			'localLocations.delete',
			'mapRankTracker.deleteCampaign',
		]) {
			expect(meta[name]?.riskLevel).toBe('destructive');
		}
		expect(meta['localLocations.delete']?.irreversible).toBe(true);
		expect(meta['enterprise.scoreBriefDraft']?.riskLevel).toBe('read');
	});
});
