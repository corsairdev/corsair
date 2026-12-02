import { logEventFromContext } from 'corsair/core';
import { ApiError, request } from 'corsair/http';
import {
	makeSemrushRequest,
	SEMRUSH_API_BASE,
	SEMRUSH_PROJECTS_API_BASE,
	SemrushAPIError,
} from './client';
import { semrushExtendedEndpointMeta } from './endpoints/extended-registry';
import { SemrushValidationError } from './endpoints/helpers';
import { errorHandlers } from './error-handlers';
import type { SemrushContext } from './index';
import { semrush, semrushEndpointSchemas } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(),
}));

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = request as jest.Mock;
const mockLogEvent = logEventFromContext as jest.Mock;

const mockCtx = {
	key: 'semrush-v4-key',
	$getAccountId: async () => 'test-account-id',
	database: undefined,
	endpoints: {},
} as SemrushContext;

const sampleProject = {
	project_id: 643526670283248,
	project_name: 'Main website',
	domain: 'example.com',
	domain_unicode: 'example.com',
	owner_id: 123456780,
	permissions: {
		read: true,
		edit: true,
		delete: true,
		share: true,
		downgraded: false,
	},
	tools: [{ name: 'site_audit' }, { name: 'position_tracking' }],
};

const sampleListResponse = {
	meta: {
		request_id: '182d587194adf5096d1b6d5b309f164f',
		status_code: 200,
		success: true,
		scope: 'ALL',
		limit: 50,
		offset: 100,
		total_count: 101,
	},
	data: [sampleProject],
};

const sampleSingleResponse = {
	meta: {
		request_id: '182d587194adf5096d1b6d5b309f164f',
		status_code: 200,
		success: true,
	},
	data: sampleProject,
};

const sampleCreateResponse = {
	meta: {
		request_id: '182d587194adf5096d1b6d5b309f164f',
		status_code: 201,
		success: true,
	},
	data: {
		...sampleProject,
		tools: [],
	},
};

const sampleDeleteResponse = {
	meta: {
		request_id: '182d587194adf5096d1b6d5b309f164f',
		status_code: 200,
		success: true,
	},
	data: {
		project_id: 643526670283248,
	},
};

describe('Semrush plugin metadata and shape', () => {
	it('exposes all 211 documented Semrush API v4 operations and no webhooks', () => {
		const plugin = semrush();
		const meta = plugin.endpointMeta;
		expect(meta).toBeDefined();
		if (!meta) throw new Error('expected endpointMeta');
		const entries = Object.entries(meta);
		const paths = entries.map(([path]) => path);

		expect(paths).toHaveLength(211);
		expect(paths).toEqual(
			expect.arrayContaining([
				'projects.list',
				'projects.get',
				'projects.create',
				'projects.update',
				'projects.delete',
				'keywords.metrics',
				'keywords.broadMatch',
				'keywords.related',
				'backlinks.overview',
				'backlinks.matrix',
				'domainAnalytics.supportedCountries',
				'domainAnalytics.domainSummariesMonthly',
				'organicSearch.keywordsMonthly',
				'organicSearch.serpResultsMonthly',
				'keywordGap.monthly',
				'paidSearch.keywordsMonthly',
				'shoppingAds.keywordsMonthly',
			]),
		);

		const writePaths = new Set(['projects.create', 'projects.update']);
		const destructivePaths = new Set(['projects.delete']);
		for (const [path, info] of entries) {
			// Risk levels of the generated areas are checked in extended.test.ts.
			if (path in semrushExtendedEndpointMeta) continue;
			if (destructivePaths.has(path)) {
				expect(info.riskLevel).toBe('destructive');
				expect(info.irreversible).toBe(true);
			} else if (writePaths.has(path)) {
				expect(info.riskLevel).toBe('write');
			} else {
				expect(info.riskLevel).toBe('read');
			}
		}

		expect(plugin.webhooks).toEqual({});
		expect(plugin.pluginWebhookMatcher).toBeUndefined();
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({ api_key: {} });
	});
});

describe('Semrush public endpoints at the HTTP request seam', () => {
	const plugin = semrush();
	const endpoints = plugin.endpoints;
	if (!endpoints) throw new Error('expected endpoints');

	beforeEach(() => {
		mockRequest.mockReset();
		mockLogEvent.mockReset();
	});

	it('projects.list sends Authorization: Apikey, forwards non-first page params, and parses output', async () => {
		mockRequest.mockResolvedValue(sampleListResponse);

		const result = await endpoints.projects.list(mockCtx, {
			scope: 'ALL',
			limit: 50,
			offset: 100,
		});

		expect(result).toEqual(sampleListResponse);
		expect(mockRequest).toHaveBeenCalledTimes(1);
		const [cfg, reqOpts, extra] = mockRequest.mock.calls[0];
		expect(cfg.BASE).toBe(SEMRUSH_PROJECTS_API_BASE);
		expect(cfg.TOKEN).toBeUndefined();
		expect(cfg.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Apikey semrush-v4-key',
		});
		expect(reqOpts).toEqual({
			method: 'GET',
			url: '/projects',
			body: undefined,
			query: { scope: 'ALL', limit: 50, offset: 100 },
			mediaType: undefined,
		});
		expect(extra.rateLimitConfig.maxRetries).toBe(3);
		expect(mockLogEvent).toHaveBeenCalledWith(
			mockCtx,
			'semrush.projects.list',
			{},
			'completed',
		);
	});

	it('projects.get requests /projects/:project_id with numeric or string ID', async () => {
		mockRequest.mockResolvedValue(sampleSingleResponse);

		const result = await endpoints.projects.get(mockCtx, {
			project_id: '643526670283248',
		});

		expect(result).toEqual(sampleSingleResponse);
		const [, reqOpts, extra] = mockRequest.mock.calls[0];
		expect(reqOpts).toEqual({
			method: 'GET',
			url: '/projects/643526670283248',
			body: undefined,
			query: undefined,
			mediaType: undefined,
		});
		expect(extra.rateLimitConfig.maxRetries).toBe(3);
	});

	it('projects.create sends POST /projects with domain and project_name and disables retries', async () => {
		mockRequest.mockResolvedValue(sampleCreateResponse);

		const result = await endpoints.projects.create(mockCtx, {
			domain: 'example.com',
			project_name: 'Main website',
		});

		expect(result).toEqual(sampleCreateResponse);
		const [, reqOpts, extra] = mockRequest.mock.calls[0];
		expect(reqOpts).toEqual({
			method: 'POST',
			url: '/projects',
			body: { domain: 'example.com', project_name: 'Main website' },
			query: undefined,
			mediaType: 'application/json; charset=utf-8',
		});
		expect(extra.rateLimitConfig.maxRetries).toBe(0);
	});

	it('projects.update sends PATCH /projects/:project_id with only provided fields', async () => {
		mockRequest.mockResolvedValue(sampleSingleResponse);

		await endpoints.projects.update(mockCtx, {
			project_id: 643526670283248,
			project_name: 'Renamed project',
		});

		const [, reqOpts, extra] = mockRequest.mock.calls[0];
		expect(reqOpts).toEqual({
			method: 'PATCH',
			url: '/projects/643526670283248',
			body: { project_name: 'Renamed project' },
			query: undefined,
			mediaType: 'application/json; charset=utf-8',
		});
		expect(extra.rateLimitConfig.maxRetries).toBe(0);

		mockRequest.mockClear();
		await endpoints.projects.update(mockCtx, {
			project_id: 643526670283248,
		});
		expect(mockRequest.mock.calls[0][1].body).toEqual({});
	});

	it('projects.delete sends DELETE /projects/:project_id without body and returns parsed JSON confirmation', async () => {
		mockRequest.mockResolvedValue(sampleDeleteResponse);

		const result = await endpoints.projects.delete(mockCtx, {
			project_id: 643526670283248,
		});

		expect(result).toEqual(sampleDeleteResponse);
		const [, reqOpts, extra] = mockRequest.mock.calls[0];
		expect(reqOpts).toEqual({
			method: 'DELETE',
			url: '/projects/643526670283248',
			body: undefined,
			query: undefined,
			mediaType: undefined,
		});
		expect(extra.rateLimitConfig.maxRetries).toBe(0);
	});
});

describe('Semrush schema boundary and validation regressions', () => {
	const plugin = semrush();
	const endpoints = plugin.endpoints;
	if (!endpoints) throw new Error('expected endpoints');

	beforeEach(() => {
		mockRequest.mockReset();
	});

	it.each(['', '0', '.', '..', '1/2', '1\\2', '1"2', '1%2F2', 'abc'])(
		'rejects unsafe or non-integer project_id %p before HTTP call',
		async (badId) => {
			await expect(
				endpoints.projects.get(mockCtx, { project_id: badId }),
			).rejects.toBeInstanceOf(SemrushValidationError);
			await expect(
				endpoints.projects.delete(mockCtx, { project_id: badId }),
			).rejects.toBeInstanceOf(SemrushValidationError);
			expect(mockRequest).not.toHaveBeenCalled();
		},
	);

	it('rejects numeric zero or negative project_id', async () => {
		await expect(
			endpoints.projects.get(mockCtx, { project_id: 0 }),
		).rejects.toBeInstanceOf(SemrushValidationError);
		await expect(
			endpoints.projects.update(mockCtx, { project_id: -5 }),
		).rejects.toBeInstanceOf(SemrushValidationError);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('rejects protocol-prefixed domains and empty domains', () => {
		expect(
			semrushEndpointSchemas['projects.create'].input.safeParse({
				domain: 'https://example.com',
				project_name: 'Valid Name',
			}).success,
		).toBe(false);
		expect(
			semrushEndpointSchemas['projects.create'].input.safeParse({
				domain: '   ',
				project_name: 'Valid Name',
			}).success,
		).toBe(false);
	});

	it.each([
		'~',
		'`',
		'!',
		'#',
		'%',
		"'",
		'^',
		'&',
		'*',
		'=',
		'[',
		']',
		'\\',
		'/',
		'{',
		'}',
		'|',
		'"',
		':',
		'<',
		'>',
		'?',
	])('rejects documented forbidden character %p in project_name', (ch) => {
		expect(
			semrushEndpointSchemas['projects.create'].input.safeParse({
				domain: 'example.com',
				project_name: `Project ${ch} Name`,
			}).success,
		).toBe(false);
		expect(
			semrushEndpointSchemas['projects.update'].input.safeParse({
				project_id: 123,
				project_name: `Project ${ch} Name`,
			}).success,
		).toBe(false);
	});

	it('rejects out-of-range pagination bounds on projects.list', () => {
		expect(
			semrushEndpointSchemas['projects.list'].input.safeParse({ limit: 0 })
				.success,
		).toBe(false);
		expect(
			semrushEndpointSchemas['projects.list'].input.safeParse({ limit: 1001 })
				.success,
		).toBe(false);
		expect(
			semrushEndpointSchemas['projects.list'].input.safeParse({ offset: -1 })
				.success,
		).toBe(false);
		expect(
			semrushEndpointSchemas['projects.list'].input.safeParse({
				scope: 'OWN',
				limit: 1000,
				offset: 0,
			}).success,
		).toBe(true);
	});

	it('preserves provider-added extra fields on parsed outputs while rejecting invalid output', async () => {
		mockRequest.mockResolvedValue({
			...sampleSingleResponse,
			data: { ...sampleProject, extra_field: 'kept' },
		});
		const parsed = await endpoints.projects.get(mockCtx, {
			project_id: 643526670283248,
		});
		expect(parsed.data).toMatchObject({ extra_field: 'kept' });

		// Missing or null fields are accepted; a field of the wrong type is not.
		mockRequest.mockResolvedValue({
			meta: { success: true },
			data: { project_id: null, domain_unicode: null },
		});
		await expect(
			endpoints.projects.get(mockCtx, { project_id: 643526670283248 }),
		).resolves.toMatchObject({ data: { project_id: null } });

		mockRequest.mockResolvedValue({
			meta: { success: true },
			data: { project_id: 'not-a-number' },
		});
		await expect(
			endpoints.projects.get(mockCtx, { project_id: 643526670283248 }),
		).rejects.toBeInstanceOf(SemrushValidationError);
	});
});

describe('Semrush error handlers and transport error sanitization', () => {
	beforeEach(() => {
		mockRequest.mockReset();
	});

	it('routes 429 ApiError through RATE_LIMIT_ERROR with Retry-After and maxRetries 0', async () => {
		const apiErr = new ApiError(
			{ method: 'GET', url: '/projects' },
			{
				url: `${SEMRUSH_PROJECTS_API_BASE}/projects`,
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body: {
					meta: { success: false, status_code: 429, request_id: 'req-1' },
					error: { code: 429, message: 'Too Many Requests', retryable: true },
				},
			},
			'Too Many Requests',
			{ retryAfter: 2500 },
		);

		expect(errorHandlers.RATE_LIMIT_ERROR.match(apiErr)).toBe(true);
		await expect(
			errorHandlers.RATE_LIMIT_ERROR.handler(apiErr),
		).resolves.toEqual({
			maxRetries: 0,
			headersRetryAfterMs: 2500,
		});
	});

	it('routes 401 and 403 ApiError through AUTH_ERROR without retrying', async () => {
		for (const status of [401, 403]) {
			const apiErr = new ApiError(
				{ method: 'GET', url: '/projects' },
				{
					url: `${SEMRUSH_PROJECTS_API_BASE}/projects`,
					ok: false,
					status,
					statusText: status === 401 ? 'Unauthorized' : 'Forbidden',
					body: {
						meta: { success: false, status_code: status, request_id: 'req-2' },
						error: { code: status, message: 'Auth failed', retryable: false },
					},
				},
				'Auth failed',
			);
			expect(errorHandlers.AUTH_ERROR.match(apiErr)).toBe(true);
			await expect(errorHandlers.AUTH_ERROR.handler()).resolves.toEqual({
				maxRetries: 0,
			});
		}
	});

	it('strips query parameters and request body from rethrown ApiError while preserving status, body, message, and retryAfter', async () => {
		const providerBody = { error: { code: 400, message: 'Bad Request' } };
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'POST',
					url: '/projects?secret_filter=foo',
					body: { domain: 'private.example.com', project_name: 'Secret' },
					query: { secret_filter: 'foo' },
				},
				{
					url: `${SEMRUSH_PROJECTS_API_BASE}/projects?secret_filter=foo`,
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: providerBody,
				},
				'Bad Request',
				{ retryAfter: 2500 },
			),
		);

		const caught = await makeSemrushRequest('/projects', 'test-key', {
			method: 'POST',
			body: { domain: 'private.example.com', project_name: 'Secret' },
		}).catch((e: unknown) => e);

		expect(caught).toBeInstanceOf(ApiError);
		if (!(caught instanceof ApiError)) throw caught;
		expect(caught.status).toBe(400);
		expect(caught.message).toBe('Bad Request');
		expect(caught.body).toEqual(providerBody);
		expect(caught.retryAfter).toBe(2500);
		expect(caught.url).toBe(`${SEMRUSH_PROJECTS_API_BASE}/projects`);
		expect(caught.request.body).toBeUndefined();
		expect(caught.request.query).toBeUndefined();
		expect(caught.request.url).toBe('/projects');
	});

	it('rejects empty API key before making a network call', async () => {
		await expect(makeSemrushRequest('/projects', '   ')).rejects.toBeInstanceOf(
			SemrushAPIError,
		);
		expect(mockRequest).not.toHaveBeenCalled();
	});
});

const baseMeta = {
	request_id: '4fb1773ec2a8d61a0407f464599f897c',
	status_code: 200,
	success: true,
};

const sampleMoney = { value: 12.5, currency: 'USD' };

const sampleKeywordMetrics = {
	search_volume: 60500,
	cpc: 1245,
	keyword_difficulty: 74,
	competitive_density: 78,
	number_of_results: 1850000000,
	intents: ['COMMERCIAL', 'INFORMATIONAL'],
	trends: [82, 78, 85, 90],
	serp_features: ['SITELINKS', 'PEOPLE_ALSO_ASK'],
};

const sampleTotalResponse = {
	meta: baseMeta,
	data: { total: 42 },
};

const sampleIntentBreakdown = {
	top_20: {
		commercial: { positions: 10, traffic: 250 },
		informational: { positions: 25, traffic: 800 },
		navigational: { positions: 2, traffic: 120 },
		transactional: { positions: 4, traffic: 90 },
		unknown: { positions: 1, traffic: 5 },
	},
};

type GetContractCase = {
	name: string;
	operation: string;
	path: string;
	call: (
		endpoints: NonNullable<ReturnType<typeof semrush>['endpoints']>,
	) => Promise<unknown>;
	expectedQuery: Record<string, string | number | boolean> | undefined;
	response: unknown;
};

const SEMRUSH_V4_GET_CASES: readonly GetContractCase[] = [
	// Keyword Reports (3)
	{
		name: 'keywords.metrics',
		operation: 'semrush.keywords.metrics',
		path: '/keywords/v1/metrics',
		call: (e) =>
			e.keywords.metrics(mockCtx, {
				keyword: 'seo tools',
				country: 'US',
				month: '2024-01',
			}),
		expectedQuery: { keyword: 'seo tools', country: 'US', month: '2024-01' },
		response: { meta: baseMeta, data: sampleKeywordMetrics },
	},
	{
		name: 'keywords.broadMatch',
		operation: 'semrush.keywords.broadMatch',
		path: '/keywords/v1/ideas/broad-match',
		call: (e) =>
			e.keywords.broadMatch(mockCtx, {
				keyword: 'seo tools',
				country: 'US',
				limit: 10,
				order_by: 'search_volume',
				direction: 'DESC',
				is_question: false,
			}),
		expectedQuery: {
			keyword: 'seo tools',
			country: 'US',
			limit: 10,
			order_by: 'search_volume',
			direction: 'DESC',
			is_question: false,
		},
		response: {
			meta: baseMeta,
			data: [{ keyword: 'best seo tools', metrics: sampleKeywordMetrics }],
		},
	},
	{
		name: 'keywords.related',
		operation: 'semrush.keywords.related',
		path: '/keywords/v1/ideas/related',
		call: (e) =>
			e.keywords.related(mockCtx, {
				keyword: 'seo tools',
				country: 'US',
				order_by: 'relevance',
				direction: 'DESC',
			}),
		expectedQuery: {
			keyword: 'seo tools',
			country: 'US',
			order_by: 'relevance',
			direction: 'DESC',
		},
		response: {
			meta: baseMeta,
			data: [
				{
					keyword: 'free seo tools',
					metrics: sampleKeywordMetrics,
					relevance: 92,
				},
			],
		},
	},

	// Backlinks (11)
	{
		name: 'backlinks.overview',
		operation: 'semrush.backlinks.overview',
		path: '/backlinks/v1/overview',
		call: (e) =>
			e.backlinks.overview(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				fields: ['score', 'backlinks_count'],
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			fields: 'score,backlinks_count',
		},
		response: {
			meta: baseMeta,
			data: { backlinks_count: 2341, domains_count: 156, score: 54 },
		},
	},
	{
		name: 'backlinks.summary',
		operation: 'semrush.backlinks.summary',
		path: '/backlinks/v1/summary',
		call: (e) =>
			e.backlinks.summary(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				date_from: '2024-01',
				date_to: '2024-12',
				limit: 12,
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			date_from: '2024-01',
			date_to: '2024-12',
			limit: 12,
		},
		response: {
			meta: baseMeta,
			data: [
				{
					backlinks_count: 1200,
					domains_count: 90,
					follows_count: 1000,
					month_date: '2024-12',
					score: 52,
					url: 'https://example.com',
				},
			],
		},
	},
	{
		name: 'backlinks.links',
		operation: 'semrush.backlinks.links',
		path: '/backlinks/v1/links',
		call: (e) =>
			e.backlinks.links(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				limit: 10,
			}),
		expectedQuery: { url: 'example.com', scope: 'ROOT_DOMAIN', limit: 10 },
		response: {
			meta: { ...baseMeta, filter: null },
			data: [
				{
					anchor: 'Example',
					domain_score: 64,
					page_score: 48,
					source_url: 'https://ref.example.org/post',
					target_url: 'https://example.com',
				},
			],
		},
	},
	{
		name: 'backlinks.refDomains',
		operation: 'semrush.backlinks.refDomains',
		path: '/backlinks/v1/ref-domains',
		call: (e) =>
			e.backlinks.refDomains(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
			}),
		expectedQuery: { url: 'example.com', scope: 'ROOT_DOMAIN' },
		response: {
			meta: { ...baseMeta, limit: '10' },
			data: [
				{ domain: 'ref.example.org', domain_score: 64, backlinks_count: 12 },
			],
		},
	},
	{
		name: 'backlinks.refIps',
		operation: 'semrush.backlinks.refIps',
		path: '/backlinks/v1/ref-ips',
		call: (e) =>
			e.backlinks.refIps(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
			}),
		expectedQuery: { url: 'example.com', scope: 'ROOT_DOMAIN' },
		response: {
			meta: baseMeta,
			data: [{ ip_address: '198.51.100.1', domains_count: 3, country: 'US' }],
		},
	},
	{
		name: 'backlinks.pages',
		operation: 'semrush.backlinks.pages',
		path: '/backlinks/v1/pages',
		call: (e) =>
			e.backlinks.pages(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
			}),
		expectedQuery: { url: 'example.com', scope: 'ROOT_DOMAIN' },
		response: {
			meta: baseMeta,
			data: [
				{
					source_url: 'https://ref.example.org/guide',
					backlinks_count: 5,
					domains_count: 1,
				},
			],
		},
	},
	{
		name: 'backlinks.anchors',
		operation: 'semrush.backlinks.anchors',
		path: '/backlinks/v1/anchors',
		call: (e) =>
			e.backlinks.anchors(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
			}),
		expectedQuery: { url: 'example.com', scope: 'ROOT_DOMAIN' },
		response: {
			meta: baseMeta,
			data: [{ anchor: 'seo guide', backlinks_count: 42, domains_count: 15 }],
		},
	},
	{
		name: 'backlinks.scoreProfile',
		operation: 'semrush.backlinks.scoreProfile',
		path: '/backlinks/v1/score-profile',
		call: (e) =>
			e.backlinks.scoreProfile(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
			}),
		expectedQuery: { url: 'example.com', scope: 'ROOT_DOMAIN' },
		response: {
			meta: baseMeta,
			data: [{ domain_score: 50, domains_count: 25 }],
		},
	},
	{
		name: 'backlinks.competitors',
		operation: 'semrush.backlinks.competitors',
		path: '/backlinks/v1/competitors',
		call: (e) =>
			e.backlinks.competitors(mockCtx, { domain: 'example.com', limit: 5 }),
		expectedQuery: { domain: 'example.com', limit: 5 },
		response: {
			meta: baseMeta,
			data: [
				{
					domain: 'competitor.com',
					common_refdomains: 40,
					similarity: 0.72,
				},
			],
		},
	},
	{
		name: 'backlinks.comparison',
		operation: 'semrush.backlinks.comparison',
		path: '/backlinks/v1/comparison',
		call: (e) =>
			e.backlinks.comparison(mockCtx, {
				urls: ['example.com', 'competitor.com'],
				scope: 'ROOT_DOMAIN',
				fields: ['score', 'backlinks_count'],
			}),
		expectedQuery: {
			urls: 'example.com,competitor.com',
			scope: 'ROOT_DOMAIN',
			fields: 'score,backlinks_count',
		},
		response: {
			meta: baseMeta,
			data: [
				{ url: 'example.com', score: 54, backlinks_count: 2341 },
				{ url: 'competitor.com', score: 61, backlinks_count: 4100 },
			],
		},
	},
	{
		name: 'backlinks.matrix',
		operation: 'semrush.backlinks.matrix',
		path: '/backlinks/v1/matrix',
		call: (e) =>
			e.backlinks.matrix(mockCtx, {
				urls: ['example.com', 'competitor.com'],
				scope: 'ROOT_DOMAIN',
			}),
		expectedQuery: {
			urls: 'example.com,competitor.com',
			scope: 'ROOT_DOMAIN',
		},
		response: {
			meta: baseMeta,
			data: [
				{
					backlinks_counts: [4, 9],
					country: 'US',
					domain: 'ref.example.org',
					domain_score: 70,
					ip_address: '198.51.100.2',
					matches_count: 2,
				},
			],
		},
	},

	// Domain Analytics Overview & Rankings (5)
	{
		name: 'domainAnalytics.supportedCountries',
		operation: 'semrush.domainAnalytics.supportedCountries',
		path: '/domain-analytics/v1/meta/countries',
		call: (e) =>
			e.domainAnalytics.supportedCountries(mockCtx, { device_type: 'DESKTOP' }),
		expectedQuery: { device_type: 'DESKTOP' },
		response: {
			meta: baseMeta,
			data: [{ country: 'US', device: 'DESKTOP' }],
		},
	},
	{
		name: 'domainAnalytics.domainRankingsMonthly',
		operation: 'semrush.domainAnalytics.domainRankingsMonthly',
		path: '/domain-analytics/v1/domain-rankings/monthly',
		call: (e) =>
			e.domainAnalytics.domainRankingsMonthly(mockCtx, {
				country: 'US',
				device_type: 'DESKTOP',
				fields: ['rank', 'domain', 'organic_traffic'],
				limit: 10,
			}),
		expectedQuery: {
			country: 'US',
			device_type: 'DESKTOP',
			fields: 'rank,domain,organic_traffic',
			limit: 10,
		},
		response: {
			meta: baseMeta,
			data: [
				{
					rank: 1,
					domain: 'wikipedia.org',
					organic_traffic: 150000000,
					traffic_cost: sampleMoney,
				},
			],
		},
	},
	{
		name: 'domainAnalytics.domainRankingsMonthlyTotal',
		operation: 'semrush.domainAnalytics.domainRankingsMonthlyTotal',
		path: '/domain-analytics/v1/domain-rankings/monthly/total',
		call: (e) =>
			e.domainAnalytics.domainRankingsMonthlyTotal(mockCtx, {
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: { country: 'US', device_type: 'DESKTOP' },
		response: sampleTotalResponse,
	},
	{
		name: 'domainAnalytics.domainSummariesMonthly',
		operation: 'semrush.domainAnalytics.domainSummariesMonthly',
		path: '/domain-analytics/v1/domain-summaries/monthly',
		call: (e) =>
			e.domainAnalytics.domainSummariesMonthly(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: {
			meta: baseMeta,
			data: {
				rank: 1200,
				month: '2024-12',
				database: { country: 'US', device: 'DESKTOP' },
				metrics: {
					organic_traffic: 45000,
					organic_positions: 1800,
					organic_traffic_cost: sampleMoney,
				},
			},
		},
	},
	{
		name: 'domainAnalytics.domainSummariesTrendMonthly',
		operation: 'semrush.domainAnalytics.domainSummariesTrendMonthly',
		path: '/domain-analytics/v1/domain-summaries/trend/monthly',
		call: (e) =>
			e.domainAnalytics.domainSummariesTrendMonthly(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				date_from: '2024-01',
				date_to: '2024-12',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			date_from: '2024-01',
			date_to: '2024-12',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: {
			meta: baseMeta,
			data: [
				{
					month: '2024-12',
					rank: 1200,
					metrics: { organic_positions: 1800, organic_traffic: 45000 },
				},
			],
		},
	},

	// Organic Search (14)
	{
		name: 'organicSearch.keywordsMonthly',
		operation: 'semrush.organicSearch.keywordsMonthly',
		path: '/domain-analytics/v1/organic-search/keywords/monthly',
		call: (e) =>
			e.organicSearch.keywordsMonthly(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
				position_type: 'ORGANIC',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			country: 'US',
			device_type: 'DESKTOP',
			position_type: 'ORGANIC',
		},
		response: {
			meta: baseMeta,
			data: [
				{
					keyword: 'seo tools',
					position: 3,
					volume: 60500,
					cpc: sampleMoney,
					traffic_cost: sampleMoney,
					intents: ['COMMERCIAL'],
					trends: [80, 90],
				},
			],
		},
	},
	{
		name: 'organicSearch.keywordsMonthlyTotal',
		operation: 'semrush.organicSearch.keywordsMonthlyTotal',
		path: '/domain-analytics/v1/organic-search/keywords/monthly/total',
		call: (e) =>
			e.organicSearch.keywordsMonthlyTotal(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: sampleTotalResponse,
	},
	{
		name: 'organicSearch.keywordsChangesMonthly',
		operation: 'semrush.organicSearch.keywordsChangesMonthly',
		path: '/domain-analytics/v1/organic-search/keywords/changes/monthly',
		call: (e) =>
			e.organicSearch.keywordsChangesMonthly(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				base_month: '2024-06',
				comparison_month: '2024-07',
				country: 'US',
				device_type: 'DESKTOP',
				change_types: ['IMPROVED', 'DECLINED'],
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			base_month: '2024-06',
			comparison_month: '2024-07',
			country: 'US',
			device_type: 'DESKTOP',
			change_types: 'IMPROVED,DECLINED',
		},
		response: {
			meta: baseMeta,
			data: [
				{
					keyword: 'seo tools',
					change_type: 'IMPROVED',
					position: 2,
					cpc: sampleMoney,
					traffic_cost: sampleMoney,
				},
			],
		},
	},
	{
		name: 'organicSearch.keywordsChangesMonthlyTotal',
		operation: 'semrush.organicSearch.keywordsChangesMonthlyTotal',
		path: '/domain-analytics/v1/organic-search/keywords/changes/monthly/total',
		call: (e) =>
			e.organicSearch.keywordsChangesMonthlyTotal(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				base_month: '2024-06',
				comparison_month: '2024-07',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			base_month: '2024-06',
			comparison_month: '2024-07',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: sampleTotalResponse,
	},
	{
		name: 'organicSearch.pagesMonthly',
		operation: 'semrush.organicSearch.pagesMonthly',
		path: '/domain-analytics/v1/organic-search/pages/monthly',
		call: (e) =>
			e.organicSearch.pagesMonthly(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
				limit: 20,
				offset: 20,
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			country: 'US',
			device_type: 'DESKTOP',
			limit: 20,
			offset: 20,
		},
		response: {
			meta: baseMeta,
			data: [
				{
					url: 'https://example.com/blog',
					organic_positions: 42,
					organic_traffic: 1200,
					intent_breakdown: sampleIntentBreakdown,
				},
			],
		},
	},
	{
		name: 'organicSearch.pagesMonthlyTotal',
		operation: 'semrush.organicSearch.pagesMonthlyTotal',
		path: '/domain-analytics/v1/organic-search/pages/monthly/total',
		call: (e) =>
			e.organicSearch.pagesMonthlyTotal(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: sampleTotalResponse,
	},
	{
		name: 'organicSearch.pagesChangesMonthly',
		operation: 'semrush.organicSearch.pagesChangesMonthly',
		path: '/domain-analytics/v1/organic-search/pages/changes/monthly',
		call: (e) =>
			e.organicSearch.pagesChangesMonthly(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				base_month: '2024-06',
				comparison_month: '2024-07',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			base_month: '2024-06',
			comparison_month: '2024-07',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: {
			meta: baseMeta,
			data: [
				{
					url: 'https://example.com/blog',
					traffic_difference: 150,
					intent_breakdown: sampleIntentBreakdown,
				},
			],
		},
	},
	{
		name: 'organicSearch.pagesChangesMonthlyTotal',
		operation: 'semrush.organicSearch.pagesChangesMonthlyTotal',
		path: '/domain-analytics/v1/organic-search/pages/changes/monthly/total',
		call: (e) =>
			e.organicSearch.pagesChangesMonthlyTotal(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				base_month: '2024-06',
				comparison_month: '2024-07',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			base_month: '2024-06',
			comparison_month: '2024-07',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: sampleTotalResponse,
	},
	{
		name: 'organicSearch.competitorsMonthly',
		operation: 'semrush.organicSearch.competitorsMonthly',
		path: '/domain-analytics/v1/organic-search/competitors/monthly',
		call: (e) =>
			e.organicSearch.competitorsMonthly(mockCtx, {
				domain: 'example.com',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			domain: 'example.com',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: {
			meta: baseMeta,
			data: [
				{
					domain: 'competitor.com',
					common_keywords: 320,
					organic_traffic_cost: sampleMoney,
				},
			],
		},
	},
	{
		name: 'organicSearch.competitorsMonthlyTotal',
		operation: 'semrush.organicSearch.competitorsMonthlyTotal',
		path: '/domain-analytics/v1/organic-search/competitors/monthly/total',
		call: (e) =>
			e.organicSearch.competitorsMonthlyTotal(mockCtx, {
				domain: 'example.com',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			domain: 'example.com',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: sampleTotalResponse,
	},
	{
		name: 'organicSearch.subdomainsMonthly',
		operation: 'semrush.organicSearch.subdomainsMonthly',
		path: '/domain-analytics/v1/organic-search/subdomains/monthly',
		call: (e) =>
			e.organicSearch.subdomainsMonthly(mockCtx, {
				domain: 'example.com',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			domain: 'example.com',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: {
			meta: baseMeta,
			data: [{ subdomain: 'blog.example.com', organic_positions: 90 }],
		},
	},
	{
		name: 'organicSearch.subdomainsMonthlyTotal',
		operation: 'semrush.organicSearch.subdomainsMonthlyTotal',
		path: '/domain-analytics/v1/organic-search/subdomains/monthly/total',
		call: (e) =>
			e.organicSearch.subdomainsMonthlyTotal(mockCtx, {
				domain: 'example.com',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			domain: 'example.com',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: sampleTotalResponse,
	},
	{
		name: 'organicSearch.rankingsTrendMonthly',
		operation: 'semrush.organicSearch.rankingsTrendMonthly',
		path: '/domain-analytics/v1/organic-search/rankings/trend/monthly',
		call: (e) =>
			e.organicSearch.rankingsTrendMonthly(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				date_from: '2024-01',
				date_to: '2024-03',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			date_from: '2024-01',
			date_to: '2024-03',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: {
			meta: baseMeta,
			data: [
				{
					month: '2024-03',
					organic_positions: 1200,
					traffic_cost: sampleMoney,
				},
			],
		},
	},
	{
		name: 'organicSearch.serpResultsMonthly',
		operation: 'semrush.organicSearch.serpResultsMonthly',
		path: '/domain-analytics/v1/keywords/organic-search/serp-results/monthly',
		call: (e) =>
			e.organicSearch.serpResultsMonthly(mockCtx, {
				keyword: 'python tutorial',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			keyword: 'python tutorial',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: {
			meta: baseMeta,
			data: [
				{
					position: 1,
					domain: 'docs.python.org',
					url: 'https://docs.python.org/3/tutorial/',
					traffic_cost: sampleMoney,
				},
			],
		},
	},

	// Keyword Gap (3)
	{
		name: 'keywordGap.monthly',
		operation: 'semrush.keywordGap.monthly',
		path: '/domain-analytics/v1/keywords/gap/monthly',
		call: (e) =>
			e.keywordGap.monthly(mockCtx, {
				channel: 'ORGANIC',
				target_url: 'example.com',
				target_scope: 'ROOT_DOMAIN',
				competitor_url: 'competitor.com',
				competitor_scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
				intersection_type: 'MISSING',
			}),
		expectedQuery: {
			channel: 'ORGANIC',
			target_url: 'example.com',
			target_scope: 'ROOT_DOMAIN',
			competitor_url: 'competitor.com',
			competitor_scope: 'ROOT_DOMAIN',
			country: 'US',
			device_type: 'DESKTOP',
			intersection_type: 'MISSING',
		},
		response: {
			meta: baseMeta,
			data: [
				{
					keyword: 'api analytics',
					volume: 2400,
					cpc: sampleMoney,
					target: { position: 0, url: '' },
					competitor: { position: 2, url: 'https://competitor.com/api' },
				},
			],
		},
	},
	{
		name: 'keywordGap.monthlyCounts',
		operation: 'semrush.keywordGap.monthlyCounts',
		path: '/domain-analytics/v1/keywords/gap/monthly/counts',
		call: (e) =>
			e.keywordGap.monthlyCounts(mockCtx, {
				channel: 'ORGANIC',
				target_url: 'example.com',
				target_scope: 'ROOT_DOMAIN',
				competitor_url: 'competitor.com',
				competitor_scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			channel: 'ORGANIC',
			target_url: 'example.com',
			target_scope: 'ROOT_DOMAIN',
			competitor_url: 'competitor.com',
			competitor_scope: 'ROOT_DOMAIN',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: {
			meta: baseMeta,
			data: [
				{
					all: 500,
					common: 120,
					unique: 180,
					missing: 200,
					strong: 50,
					weak: 70,
				},
			],
		},
	},
	{
		name: 'keywordGap.overlapsMonthly',
		operation: 'semrush.keywordGap.overlapsMonthly',
		path: '/domain-analytics/v1/keywords/gap/overlaps/monthly',
		call: (e) =>
			e.keywordGap.overlapsMonthly(mockCtx, {
				channel: 'ORGANIC',
				target_url: 'example.com',
				target_scope: 'ROOT_DOMAIN',
				competitor_url: 'competitor.com',
				competitor_scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			channel: 'ORGANIC',
			target_url: 'example.com',
			target_scope: 'ROOT_DOMAIN',
			competitor_url: 'competitor.com',
			competitor_scope: 'ROOT_DOMAIN',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: {
			meta: baseMeta,
			data: [{ target_indexes: [0, 1], common_keywords: 120 }],
		},
	},

	// Paid Search (19)
	{
		name: 'paidSearch.advertisementsMonthly',
		operation: 'semrush.paidSearch.advertisementsMonthly',
		path: '/domain-analytics/v1/paid-search/advertisements/monthly',
		call: (e) =>
			e.paidSearch.advertisementsMonthly(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: {
			meta: baseMeta,
			data: [{ url: 'https://example.com/pricing', title: 'Try Example' }],
		},
	},
	{
		name: 'paidSearch.advertisementsMonthlyTotal',
		operation: 'semrush.paidSearch.advertisementsMonthlyTotal',
		path: '/domain-analytics/v1/paid-search/advertisements/monthly/total',
		call: (e) =>
			e.paidSearch.advertisementsMonthlyTotal(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: sampleTotalResponse,
	},
	{
		name: 'paidSearch.keywordsMonthly',
		operation: 'semrush.paidSearch.keywordsMonthly',
		path: '/domain-analytics/v1/paid-search/keywords/monthly',
		call: (e) =>
			e.paidSearch.keywordsMonthly(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: {
			meta: baseMeta,
			data: [{ keyword: 'crm software', position: 1, cpc: sampleMoney }],
		},
	},
	{
		name: 'paidSearch.keywordsMonthlyTotal',
		operation: 'semrush.paidSearch.keywordsMonthlyTotal',
		path: '/domain-analytics/v1/paid-search/keywords/monthly/total',
		call: (e) =>
			e.paidSearch.keywordsMonthlyTotal(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: sampleTotalResponse,
	},
	{
		name: 'paidSearch.keywordsChangesMonthly',
		operation: 'semrush.paidSearch.keywordsChangesMonthly',
		path: '/domain-analytics/v1/paid-search/keywords/changes/monthly',
		call: (e) =>
			e.paidSearch.keywordsChangesMonthly(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
				change_types: ['NEW', 'IMPROVED'],
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			country: 'US',
			device_type: 'DESKTOP',
			change_types: 'NEW,IMPROVED',
		},
		response: {
			meta: baseMeta,
			data: [{ keyword: 'crm', change_type: 'NEW', cpc: sampleMoney }],
		},
	},
	{
		name: 'paidSearch.keywordsChangesMonthlyTotal',
		operation: 'semrush.paidSearch.keywordsChangesMonthlyTotal',
		path: '/domain-analytics/v1/paid-search/keywords/changes/monthly/total',
		call: (e) =>
			e.paidSearch.keywordsChangesMonthlyTotal(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: sampleTotalResponse,
	},
	{
		name: 'paidSearch.pagesMonthly',
		operation: 'semrush.paidSearch.pagesMonthly',
		path: '/domain-analytics/v1/paid-search/pages/monthly',
		call: (e) =>
			e.paidSearch.pagesMonthly(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: {
			meta: baseMeta,
			data: [{ url: 'https://example.com/lp', positions: 15, traffic: 500 }],
		},
	},
	{
		name: 'paidSearch.pagesMonthlyTotal',
		operation: 'semrush.paidSearch.pagesMonthlyTotal',
		path: '/domain-analytics/v1/paid-search/pages/monthly/total',
		call: (e) =>
			e.paidSearch.pagesMonthlyTotal(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: sampleTotalResponse,
	},
	{
		name: 'paidSearch.competitorsMonthly',
		operation: 'semrush.paidSearch.competitorsMonthly',
		path: '/domain-analytics/v1/paid-search/competitors/monthly',
		call: (e) =>
			e.paidSearch.competitorsMonthly(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: {
			meta: baseMeta,
			data: [
				{
					domain: 'competitor.com',
					common_keywords: 40,
					adwords_traffic_cost: sampleMoney,
				},
			],
		},
	},
	{
		name: 'paidSearch.competitorsMonthlyTotal',
		operation: 'semrush.paidSearch.competitorsMonthlyTotal',
		path: '/domain-analytics/v1/paid-search/competitors/monthly/total',
		call: (e) =>
			e.paidSearch.competitorsMonthlyTotal(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: sampleTotalResponse,
	},
	{
		name: 'paidSearch.subdomainsMonthly',
		operation: 'semrush.paidSearch.subdomainsMonthly',
		path: '/domain-analytics/v1/paid-search/subdomains/monthly',
		call: (e) =>
			e.paidSearch.subdomainsMonthly(mockCtx, {
				domain: 'example.com',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			domain: 'example.com',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: {
			meta: baseMeta,
			data: [{ subdomain: 'shop.example.com', positions: 25 }],
		},
	},
	{
		name: 'paidSearch.subdomainsMonthlyTotal',
		operation: 'semrush.paidSearch.subdomainsMonthlyTotal',
		path: '/domain-analytics/v1/paid-search/subdomains/monthly/total',
		call: (e) =>
			e.paidSearch.subdomainsMonthlyTotal(mockCtx, {
				domain: 'example.com',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			domain: 'example.com',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: sampleTotalResponse,
	},
	{
		name: 'paidSearch.coverage12Month',
		operation: 'semrush.paidSearch.coverage12Month',
		path: '/domain-analytics/v1/paid-search/coverage/12-month',
		call: (e) =>
			e.paidSearch.coverage12Month(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: {
			meta: baseMeta,
			data: [
				{
					keyword: 'crm',
					coverage_12m: 9,
					cpc: sampleMoney,
					best_positions: [{ month: '2024-12', position: 1 }],
				},
			],
		},
	},
	{
		name: 'paidSearch.coverage12MonthTotal',
		operation: 'semrush.paidSearch.coverage12MonthTotal',
		path: '/domain-analytics/v1/paid-search/coverage/12-month/total',
		call: (e) =>
			e.paidSearch.coverage12MonthTotal(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: sampleTotalResponse,
	},
	{
		name: 'paidSearch.rankingsTrendMonthly',
		operation: 'semrush.paidSearch.rankingsTrendMonthly',
		path: '/domain-analytics/v1/paid-search/rankings/trend/monthly',
		call: (e) =>
			e.paidSearch.rankingsTrendMonthly(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				date_from: '2024-01',
				date_to: '2024-12',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			date_from: '2024-01',
			date_to: '2024-12',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: {
			meta: baseMeta,
			data: [{ month: '2024-12', positions: 100, traffic_cost: sampleMoney }],
		},
	},
	{
		name: 'paidSearch.keywordAdvertisementsMonthly',
		operation: 'semrush.paidSearch.keywordAdvertisementsMonthly',
		path: '/domain-analytics/v1/keywords/advertisements/monthly',
		call: (e) =>
			e.paidSearch.keywordAdvertisementsMonthly(mockCtx, {
				keyword: 'seo tools',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			keyword: 'seo tools',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: {
			meta: baseMeta,
			data: [{ domain: 'example.com', title: 'Best SEO Tools', positions: 3 }],
		},
	},
	{
		name: 'paidSearch.keywordAdvertisementsMonthlyTotal',
		operation: 'semrush.paidSearch.keywordAdvertisementsMonthlyTotal',
		path: '/domain-analytics/v1/keywords/advertisements/monthly/total',
		call: (e) =>
			e.paidSearch.keywordAdvertisementsMonthlyTotal(mockCtx, {
				keyword: 'seo tools',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			keyword: 'seo tools',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: sampleTotalResponse,
	},
	{
		name: 'paidSearch.keywordAdvertisersMonthly',
		operation: 'semrush.paidSearch.keywordAdvertisersMonthly',
		path: '/domain-analytics/v1/keywords/advertisers/monthly',
		call: (e) =>
			e.paidSearch.keywordAdvertisersMonthly(mockCtx, {
				keyword: 'seo tools',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			keyword: 'seo tools',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: {
			meta: baseMeta,
			data: [{ domain: 'example.com', position: 1, traffic_cost: sampleMoney }],
		},
	},
	{
		name: 'paidSearch.keywordAdvertisersMonthlyTotal',
		operation: 'semrush.paidSearch.keywordAdvertisersMonthlyTotal',
		path: '/domain-analytics/v1/keywords/advertisers/monthly/total',
		call: (e) =>
			e.paidSearch.keywordAdvertisersMonthlyTotal(mockCtx, {
				keyword: 'seo tools',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			keyword: 'seo tools',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: sampleTotalResponse,
	},

	// Shopping Ads (9)
	{
		name: 'shoppingAds.monthly',
		operation: 'semrush.shoppingAds.monthly',
		path: '/domain-analytics/v1/shopping-advertisements/monthly',
		call: (e) =>
			e.shoppingAds.monthly(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: {
			meta: baseMeta,
			data: [
				{
					url: 'https://example.com/shoe',
					title: 'Running Shoe',
					price: sampleMoney,
				},
			],
		},
	},
	{
		name: 'shoppingAds.monthlyTotal',
		operation: 'semrush.shoppingAds.monthlyTotal',
		path: '/domain-analytics/v1/shopping-advertisements/monthly/total',
		call: (e) =>
			e.shoppingAds.monthlyTotal(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: sampleTotalResponse,
	},
	{
		name: 'shoppingAds.competitorsMonthly',
		operation: 'semrush.shoppingAds.competitorsMonthly',
		path: '/domain-analytics/v1/shopping-advertisements/competitors/monthly',
		call: (e) =>
			e.shoppingAds.competitorsMonthly(mockCtx, {
				domain: 'example.com',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			domain: 'example.com',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: {
			meta: baseMeta,
			data: [{ domain: 'shop-competitor.com', pla_positions: 24 }],
		},
	},
	{
		name: 'shoppingAds.competitorsMonthlyTotal',
		operation: 'semrush.shoppingAds.competitorsMonthlyTotal',
		path: '/domain-analytics/v1/shopping-advertisements/competitors/monthly/total',
		call: (e) =>
			e.shoppingAds.competitorsMonthlyTotal(mockCtx, {
				domain: 'example.com',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			domain: 'example.com',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: sampleTotalResponse,
	},
	{
		name: 'shoppingAds.keywordsMonthly',
		operation: 'semrush.shoppingAds.keywordsMonthly',
		path: '/domain-analytics/v1/shopping-advertisements/keywords/monthly',
		call: (e) =>
			e.shoppingAds.keywordsMonthly(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: {
			meta: baseMeta,
			data: [
				{
					keyword: 'running shoes',
					position: 2,
					cpc: sampleMoney,
					price: sampleMoney,
				},
			],
		},
	},
	{
		name: 'shoppingAds.keywordsMonthlyTotal',
		operation: 'semrush.shoppingAds.keywordsMonthlyTotal',
		path: '/domain-analytics/v1/shopping-advertisements/keywords/monthly/total',
		call: (e) =>
			e.shoppingAds.keywordsMonthlyTotal(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: sampleTotalResponse,
	},
	{
		name: 'shoppingAds.overviewTrendMonthly',
		operation: 'semrush.shoppingAds.overviewTrendMonthly',
		path: '/domain-analytics/v1/shopping-advertisements/overview/trend/monthly',
		call: (e) =>
			e.shoppingAds.overviewTrendMonthly(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				date_from: '2024-01',
				date_to: '2024-12',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			url: 'example.com',
			scope: 'ROOT_DOMAIN',
			date_from: '2024-01',
			date_to: '2024-12',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: {
			meta: baseMeta,
			data: [{ month: '2024-12', positions: 50, ads: 12 }],
		},
	},
	{
		name: 'shoppingAds.keywordMonthly',
		operation: 'semrush.shoppingAds.keywordMonthly',
		path: '/domain-analytics/v1/keywords/shopping-advertisements/monthly',
		call: (e) =>
			e.shoppingAds.keywordMonthly(mockCtx, {
				keyword: 'running shoes',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			keyword: 'running shoes',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: {
			meta: baseMeta,
			data: [
				{
					domain: 'example.com',
					shop_name: 'Example Shop',
					price: sampleMoney,
				},
			],
		},
	},
	{
		name: 'shoppingAds.keywordMonthlyTotal',
		operation: 'semrush.shoppingAds.keywordMonthlyTotal',
		path: '/domain-analytics/v1/keywords/shopping-advertisements/monthly/total',
		call: (e) =>
			e.shoppingAds.keywordMonthlyTotal(mockCtx, {
				keyword: 'running shoes',
				country: 'US',
				device_type: 'DESKTOP',
			}),
		expectedQuery: {
			keyword: 'running shoes',
			country: 'US',
			device_type: 'DESKTOP',
		},
		response: sampleTotalResponse,
	},
];

describe('Semrush v4 Keyword, Backlinks, and Domain Analytics endpoints', () => {
	const plugin = semrush();
	const endpoints = plugin.endpoints;
	if (!endpoints) throw new Error('expected endpoints');

	beforeEach(() => {
		mockRequest.mockReset();
		mockLogEvent.mockReset();
	});

	it.each(SEMRUSH_V4_GET_CASES)(
		'$name requests $path against SEMRUSH_API_BASE, serializes query, validates output, and logs event',
		async (tc) => {
			mockRequest.mockResolvedValueOnce(tc.response);

			const result = await tc.call(endpoints);

			expect(result).toEqual(tc.response);
			expect(mockRequest).toHaveBeenCalledTimes(1);
			const [cfg, reqOpts, extra] = mockRequest.mock.calls[0];
			expect(cfg.BASE).toBe(SEMRUSH_API_BASE);
			expect(cfg.TOKEN).toBeUndefined();
			expect(cfg.HEADERS).toEqual({
				Accept: 'application/json',
				Authorization: 'Apikey semrush-v4-key',
			});
			expect(reqOpts.method).toBe('GET');
			expect(reqOpts.url).toBe(tc.path);
			expect(reqOpts.query).toEqual(tc.expectedQuery);
			expect(extra.rateLimitConfig.maxRetries).toBe(3);
			expect(mockLogEvent).toHaveBeenCalledWith(
				mockCtx,
				tc.operation,
				{},
				'completed',
			);
		},
	);

	it('covers all 64 new non-Projects v4 operations in the test table', () => {
		expect(SEMRUSH_V4_GET_CASES).toHaveLength(64);
		expect(new Set(SEMRUSH_V4_GET_CASES.map((c) => c.name)).size).toBe(64);
	});

	it('enforces keyword, backlink comparison/matrix, and pagination validation bounds', async () => {
		await expect(
			endpoints.keywords.metrics(mockCtx, {
				keyword: 'a'.repeat(256),
				country: 'US',
			}),
		).rejects.toBeInstanceOf(SemrushValidationError);

		await expect(
			endpoints.keywords.metrics(mockCtx, {
				keyword: 'seo',
				country: 'US',
				month: '2011-12',
			}),
		).rejects.toBeInstanceOf(SemrushValidationError);

		await expect(
			endpoints.keywords.broadMatch(mockCtx, {
				keyword: 'seo',
				country: 'US',
				order_by: 'search_volume',
			}),
		).rejects.toBeInstanceOf(SemrushValidationError);

		await expect(
			endpoints.keywords.related(mockCtx, {
				keyword: 'seo',
				country: 'US',
				limit: 500,
				offset: 49600,
			}),
		).rejects.toBeInstanceOf(SemrushValidationError);

		await expect(
			endpoints.backlinks.comparison(mockCtx, {
				urls: Array.from({ length: 11 }, (_, i) => `site${i}.com`),
				scope: 'ROOT_DOMAIN',
			}),
		).rejects.toBeInstanceOf(SemrushValidationError);

		await expect(
			endpoints.backlinks.matrix(mockCtx, {
				urls: Array.from({ length: 7 }, (_, i) => `site${i}.com`),
				scope: 'ROOT_DOMAIN',
			}),
		).rejects.toBeInstanceOf(SemrushValidationError);

		await expect(
			endpoints.organicSearch.keywordsMonthly(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
				limit: 5001,
			}),
		).rejects.toBeInstanceOf(SemrushValidationError);

		await expect(
			endpoints.organicSearch.keywordsMonthly(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
				limit: 100,
				offset: 500000,
			}),
		).rejects.toBeInstanceOf(SemrushValidationError);

		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('rejects malformed v4 responses with kind=output while accepting documented empty keyword arrays and sparse fields', async () => {
		mockRequest.mockResolvedValueOnce({ meta: baseMeta, data: [] });
		const caught = await endpoints.keywords
			.metrics(mockCtx, { keyword: 'seo', country: 'US' })
			.catch((e: unknown) => e);
		expect(caught).toBeInstanceOf(SemrushValidationError);
		if (!(caught instanceof SemrushValidationError)) throw caught;
		expect(caught.kind).toBe('output');

		const noData = {
			meta: baseMeta,
			data: { intents: [], trends: [], serp_features: [] },
		};
		mockRequest.mockResolvedValueOnce(noData);
		await expect(
			endpoints.keywords.metrics(mockCtx, {
				keyword: 'obscure-kw',
				country: 'US',
			}),
		).resolves.toEqual(noData);

		const sparseProjected = {
			meta: baseMeta,
			data: [{ domain: 'example.com' }],
		};
		mockRequest.mockResolvedValueOnce(sparseProjected);
		await expect(
			endpoints.organicSearch.keywordsMonthly(mockCtx, {
				url: 'example.com',
				scope: 'ROOT_DOMAIN',
				country: 'US',
				device_type: 'DESKTOP',
				fields: ['domain'],
			}),
		).resolves.toEqual(sparseProjected);
	});

	it('preserves literal option inference on semrush() overloads', () => {
		const defaultPlugin = semrush();
		expect(defaultPlugin.options?.key).toBeUndefined();

		const configuredKey = 'literal-api-key';
		const configuredPlugin = semrush({ key: configuredKey });
		expect(configuredPlugin.options?.key).toBe(configuredKey);
	});
});
