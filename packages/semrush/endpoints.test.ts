import { logEventFromContext } from 'corsair/core';
import { ApiError, request } from 'corsair/http';
import {
	makeSemrushRequest,
	SEMRUSH_PROJECTS_API_BASE,
	SemrushAPIError,
} from './client';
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
	it('exposes the five documented Projects API v4 operations and no webhooks', () => {
		const plugin = semrush();
		const meta = plugin.endpointMeta;
		expect(meta).toBeDefined();
		if (!meta) throw new Error('expected endpointMeta');
		const paths = Object.keys(meta);

		expect(paths).toHaveLength(5);
		expect(paths).toEqual(
			expect.arrayContaining([
				'projects.list',
				'projects.get',
				'projects.create',
				'projects.update',
				'projects.delete',
			]),
		);
		expect(meta['projects.list']?.riskLevel).toBe('read');
		expect(meta['projects.get']?.riskLevel).toBe('read');
		expect(meta['projects.create']?.riskLevel).toBe('write');
		expect(meta['projects.update']?.riskLevel).toBe('write');
		expect(meta['projects.delete']?.riskLevel).toBe('destructive');
		expect(meta['projects.delete']?.irreversible).toBe(true);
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

		mockRequest.mockResolvedValue({ meta: { success: true }, data: {} });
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

	it('strips query parameters and request body from rethrown ApiError', async () => {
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
					body: { error: { code: 400, message: 'Bad Request' } },
				},
				'Bad Request',
			),
		);

		const caught = await makeSemrushRequest('/projects', 'test-key', {
			method: 'POST',
			body: { domain: 'private.example.com', project_name: 'Secret' },
		}).catch((e: unknown) => e);

		expect(caught).toBeInstanceOf(ApiError);
		if (!(caught instanceof ApiError)) throw caught;
		expect(caught.status).toBe(400);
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
