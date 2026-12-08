import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	MAINTAINX_API_BASE,
	MAINTAINX_API_ROOT,
	makeMaintainxRequest,
} from './client';
import { MaintainxOperationFixtures, MaintainxOperations } from './endpoints';
import type { MaintainxContext } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn(),
}));

type TestContext = Parameters<(typeof MaintainxOperations)['assets.list']>[0];

function buildContext(): TestContext {
	const context: MaintainxContext = {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: 'test-maintainx-key',
		options: {},
		keys: {
			get_dek: () => Promise.resolve('test-dek'),
			issue_new_dek: () => Promise.resolve('test-dek'),
			get_api_key: () => Promise.resolve('test-maintainx-key'),
			set_api_key: () => Promise.resolve(),
			get_webhook_signature: () => Promise.resolve(null),
			set_webhook_signature: () => Promise.resolve(),
		},
		db: {},
	};
	return context;
}

describe('MaintainX HTTP client', () => {
	let fetchMock: jest.SpiedFunction<typeof fetch>;

	beforeEach(() => {
		fetchMock = jest.spyOn(globalThis, 'fetch');
	});

	afterEach(() => {
		fetchMock.mockRestore();
	});

	it('sends Bearer authentication, organization headers, query, and JSON body', async () => {
		fetchMock.mockResolvedValue(
			new Response(JSON.stringify({ workOrder: { id: 17 } }), {
				status: 201,
				headers: { 'Content-Type': 'application/json' },
			}),
		);

		const result = await makeMaintainxRequest(
			'/workorders',
			'maintainx-test-key',
			{
				method: 'POST',
				query: { skipWebhook: true },
				headers: { 'x-organization-id': '12345' },
				body: { title: 'Inspect pump' },
			},
		);

		expect(result).toEqual({ workOrder: { id: 17 } });
		expect(fetchMock).toHaveBeenCalledTimes(1);
		const [url, init] = fetchMock.mock.calls[0] ?? [];
		expect(url).toBe(`${MAINTAINX_API_BASE}/workorders?skipWebhook=true`);
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBe('Bearer maintainx-test-key');
		expect(headers.get('x-organization-id')).toBe('12345');
		expect(headers.get('Content-Type')).toBe('application/json');
		expect(init?.method).toBe('POST');
		expect(init?.body).toBe(JSON.stringify({ title: 'Inspect pump' }));
	});

	it('encodes path parameters as a single URL segment', async () => {
		fetchMock.mockResolvedValue(
			new Response(JSON.stringify({ asset: { id: 1 } }), {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			}),
		);

		await makeMaintainxRequest('/assets/external/{externalId}', 'key', {
			method: 'GET',
			path: { externalId: 'ERP/part 1' },
		});

		expect(fetchMock.mock.calls[0]?.[0]).toBe(
			`${MAINTAINX_API_BASE}/assets/external/ERP%2Fpart%201`,
		);
	});

	it('fails before network I/O when an authenticated call has no API key', async () => {
		await expect(
			makeMaintainxRequest('/assets', '', { method: 'GET' }),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('requests versions.list from the documented root without authentication', async () => {
		fetchMock.mockResolvedValue(
			new Response(JSON.stringify([{ version: '1' }]), {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			}),
		);

		const result = await MaintainxOperations['versions.list'](
			buildContext(),
			{},
		);

		expect(result).toEqual([{ version: '1' }]);
		const [url, init] = fetchMock.mock.calls[0] ?? [];
		expect(url).toBe(`${MAINTAINX_API_ROOT}/versions`);
		expect(new Headers(init?.headers).get('Authorization')).toBeNull();
	});

	it('sends custom-field filters as repeated label query keys', async () => {
		const fixture = MaintainxOperationFixtures['assets.list'];
		fetchMock.mockResolvedValue(
			new Response(JSON.stringify(fixture.output), {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			}),
		);

		await MaintainxOperations['assets.list'](buildContext(), {
			query: {
				limit: 100,
				customFields: {
					Industry: ['Construction', 'Transportation'],
					limit: ['ten'],
				},
			},
		});

		const [url] = fetchMock.mock.calls[0] ?? [];
		expect(url).toBe(
			`${MAINTAINX_API_BASE}/assets?limit=100&Industry=Construction&Industry=Transportation&limit__c=ten`,
		);
	});

	it('rejects two custom field labels that map to the same query key', async () => {
		await expect(
			MaintainxOperations['assets.list'](buildContext(), {
				query: { customFields: { limit: ['first'], limit__c: ['second'] } },
			}),
		).rejects.toThrow('same query parameter');
		expect(fetchMock).not.toHaveBeenCalled();
	});
	it('matches media type tokens case-insensitively without discarding parameters', async () => {
		const thumbnailFixture =
			MaintainxOperationFixtures['assets.updateThumbnail'];
		fetchMock.mockResolvedValue(
			new Response(JSON.stringify(thumbnailFixture.output), {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			}),
		);

		await MaintainxOperations['assets.updateThumbnail'](buildContext(), {
			path: { id: 1, filename: 'thumbnail.png' },
			body: {
				file: {
					base64: 'Zg==',
					contentType: 'Image/PNG',
				},
			},
		});
		expect(fetchMock).toHaveBeenCalledTimes(1);

		fetchMock.mockResolvedValue(
			new Response(
				JSON.stringify(
					MaintainxOperationFixtures['assets.updateAttachment'].output,
				),
				{
					status: 200,
					headers: { 'Content-Type': 'application/json' },
				},
			),
		);
		await MaintainxOperations['assets.updateAttachment'](buildContext(), {
			path: { id: 1, filename: 'audio.ogg' },
			body: {
				file: {
					base64: 'Zg==',
					contentType: 'Audio/OGG; CODECS="opus"',
				},
			},
		});
		expect(fetchMock).toHaveBeenCalledTimes(2);

		await expect(
			MaintainxOperations['assets.updateAttachment'](buildContext(), {
				path: { id: 1, filename: 'audio.ogg' },
				body: {
					file: {
						base64: 'Zg==',
						contentType: 'audio/ogg; codecs=vorbis',
					},
				},
			}),
		).rejects.toThrow('does not document this file content type');
		expect(fetchMock).toHaveBeenCalledTimes(2);
	});

	it('preserves Retry-After and rate-limit reset metadata without transport replay', async () => {
		fetchMock.mockResolvedValue(
			new Response(JSON.stringify({ error: 'private customer details' }), {
				status: 429,
				statusText: 'Too Many Requests',
				headers: {
					'Content-Type': 'application/json',
					'X-Rate-Limit-Limit': '100',
					'X-Rate-Limit-Remaining': '0',
					'X-Rate-Limit-Reset': '4',
					'Retry-After': '4',
				},
			}),
		);

		// `unknown` because a rejected request has no statically declared error type.
		const error = await makeMaintainxRequest('/assets', 'sensitive-api-key', {
			method: 'GET',
		}).catch((caught: unknown) => caught);

		expect(error).toBeInstanceOf(ApiError);
		expect(fetchMock).toHaveBeenCalledTimes(1);
		if (error instanceof ApiError) {
			expect(error.status).toBe(429);
			expect(error.retryAfter).toBe(4_000);
			expect(error.rateLimitReset).toBe(4_000);
			expect(error.rateLimitLimit).toBe(100);
			expect(error.rateLimitRemaining).toBe(0);
			expect(error.message).toBe(
				'MaintainX API request failed with status 429',
			);
			expect(JSON.stringify(error)).not.toContain('private customer details');
			expect(JSON.stringify(error)).not.toContain('sensitive-api-key');
		}
	});

	it('uses X-Rate-Limit-Reset when Retry-After is absent', async () => {
		fetchMock.mockResolvedValue(
			new Response(JSON.stringify({ error: 'rate limited' }), {
				status: 429,
				headers: {
					'Content-Type': 'application/json',
					'X-Rate-Limit-Reset': '9',
				},
			}),
		);

		// `unknown` because a rejected request has no statically declared error type.
		const error = await makeMaintainxRequest('/assets', 'key', {
			method: 'GET',
		}).catch((caught: unknown) => caught);

		expect(error).toBeInstanceOf(ApiError);
		if (error instanceof ApiError) {
			expect(error.retryAfter).toBeUndefined();
			expect(error.rateLimitReset).toBe(9_000);
		}
	});

	it('redacts the documented exhausted manual meter-reading quota response', async () => {
		const providerMessage =
			'Too Many Requests. Manual meter readings are limited to 10 every 24h 00m 00s. For a higher recording frequency please use Meters of type IoT. Contact support@getmaintainx.com for help.';
		fetchMock.mockResolvedValue(
			new Response(JSON.stringify({ error: providerMessage }), {
				status: 429,
				headers: {
					'Content-Type': 'application/json',
					'X-Rate-Limit-Reset': '86400',
					'Retry-After': '86400',
				},
			}),
		);

		// `unknown` because a rejected request has no statically declared error type.
		const error = await makeMaintainxRequest(
			'/meterreadings',
			'sensitive-key',
			{
				method: 'POST',
				body: [],
			},
		).catch((caught: unknown) => caught);

		expect(error).toBeInstanceOf(ApiError);
		if (error instanceof ApiError) {
			expect(error.status).toBe(429);
			expect(error.retryAfter).toBe(86_400_000);
			expect(error.rateLimitReset).toBe(86_400_000);
			expect(error.body).toEqual({
				maintainxQuota: 'manual_meter_reading_daily',
			});
			expect(JSON.stringify(error)).not.toContain(providerMessage);
			expect(JSON.stringify(error)).not.toContain('sensitive-key');
		}

		fetchMock.mockResolvedValue(
			new Response(JSON.stringify({ error: providerMessage }), {
				status: 429,
				headers: {
					'Content-Type': 'application/json',
					'X-Rate-Limit-Reset': '86400',
				},
			}),
		);
		// `unknown` because a rejected request has no statically declared error type.
		const nonQuotaError = await makeMaintainxRequest('/assets', 'key', {
			method: 'GET',
		}).catch((caught: unknown) => caught);
		expect(nonQuotaError).toBeInstanceOf(ApiError);
		if (nonQuotaError instanceof ApiError) {
			expect(nonQuotaError.body).toEqual({});
			expect(nonQuotaError.rateLimitReset).toBe(86_400_000);
		}
	});
});
