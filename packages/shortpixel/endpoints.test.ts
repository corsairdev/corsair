import { ApiError, request } from 'corsair/http';
import type { ShortpixelContext } from './context';
import {
	accountStatus,
	domainsAdd,
	domainsPurge,
	domainsRead,
	domainsRevoke,
	domainsSet,
	domainsUsage,
	imagesAdaptive,
	imagesCleanup,
	imagesOptimize,
	imagesStatus,
	imagesUpload,
} from './endpoints';

jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core');
	return {
		...actual,
		logEventFromContext: jest.fn().mockResolvedValue(undefined),
	};
});
jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});
const mockRequest = jest.mocked(request);
function context(): ShortpixelContext {
	return {
		key: 'sk_test',
		database: {},
		db: {
			domains: { upsertByEntityId: jest.fn().mockResolvedValue(undefined) },
		},
	} as unknown as ShortpixelContext;
}
const calls = [
	{
		id: 'account.status',
		method: 'GET',
		base: 'https://api.shortpixel.com',
		path: '/v2/api-status.php?key=sk_test',
		sample: {},
		domain: false,
		binary: false,
		fn: accountStatus,
	},
	{
		id: 'domains.add',
		method: 'GET',
		base: 'https://no-cdn.shortpixel.ai',
		path: '/add-domain/example.com/sk_test',
		sample: { domain: 'example.com' },
		domain: true,
		binary: false,
		fn: domainsAdd,
	},
	{
		id: 'domains.read',
		method: 'GET',
		base: 'https://no-cdn.shortpixel.ai',
		path: '/read-domain/example.com',
		sample: { domain: 'example.com' },
		domain: true,
		binary: false,
		fn: domainsRead,
	},
	{
		id: 'domains.set',
		method: 'GET',
		base: 'https://no-cdn.shortpixel.ai',
		path: '/set-domain/example.com/sk_test',
		sample: { domain: 'example.com' },
		domain: true,
		binary: false,
		fn: domainsSet,
	},
	{
		id: 'domains.revoke',
		method: 'GET',
		base: 'https://no-cdn.shortpixel.ai',
		path: '/revoke-domain/example.com/sk_test',
		sample: { domain: 'example.com' },
		domain: true,
		binary: false,
		fn: domainsRevoke,
	},
	{
		id: 'domains.usage',
		method: 'GET',
		base: 'https://no-cdn.shortpixel.ai',
		path: '/read-domain-cdn-usage/example.com/sk_test',
		sample: { domain: 'example.com' },
		domain: true,
		binary: false,
		fn: domainsUsage,
	},
	{
		id: 'domains.purge',
		method: 'GET',
		base: 'https://no-cdn.shortpixel.ai',
		path: '/purge-storage-bulk/sk_test/example.com',
		sample: { domain: 'example.com' },
		domain: true,
		binary: false,
		fn: domainsPurge,
	},
	{
		id: 'images.optimize',
		method: 'POST',
		base: 'https://api.shortpixel.com',
		path: '/v2/reducer.php',
		sample: { url: 'https://example.com/a.jpg' },
		domain: false,
		binary: false,
		fn: imagesOptimize,
	},
	{
		id: 'images.status',
		method: 'POST',
		base: 'https://api.shortpixel.com',
		path: '/v2/image-status.php',
		sample: { url: 'https://example.com/a.jpg' },
		domain: false,
		binary: false,
		fn: imagesStatus,
	},
	{
		id: 'images.cleanup',
		method: 'POST',
		base: 'https://api.shortpixel.com',
		path: '/v2/cleanup.php',
		sample: { url: 'https://example.com/a.jpg' },
		domain: false,
		binary: false,
		fn: imagesCleanup,
	},
	{
		id: 'images.upload',
		method: 'POST',
		base: 'https://api.shortpixel.com',
		path: '/v2/post-reducer.php',
		sample: { url: 'https://example.com/a.jpg' },
		domain: false,
		binary: false,
		fn: imagesUpload,
	},
	{
		id: 'images.adaptive',
		method: 'GET',
		base: 'https://cdn.shortpixel.ai',
		path: '/client/q_lossy/https://example.com/a.jpg',
		sample: { imageUrl: 'https://example.com/a.jpg' },
		domain: false,
		binary: true,
		fn: imagesAdaptive,
	},
];
describe('shortpixel endpoints', () => {
	beforeEach(() => jest.clearAllMocks());
	it('covers all 12 catalog operations', () => {
		expect(calls).toHaveLength(12);
	});
	it.each(calls)('$id calls $path and drops image urls', async (call) => {
		mockRequest.mockResolvedValue(
			call.binary
				? {
						bytes: new TextEncoder().encode('hidden@example.com'),
						contentType: 'image/jpeg',
					}
				: {
						Status: { Code: -401, Message: 'hidden@example.com' },
						LossyURL: 'https://secret.example/a.jpg',
					},
		);
		const run = call.fn as unknown as (
			ctx: ShortpixelContext,
			input: unknown,
		) => Promise<{
			records: { id: string }[];
			statusCode?: string;
			byteLength?: number;
		}>;
		const result = await run(context(), call.sample);
		expect(JSON.stringify(result)).not.toContain('hidden@example.com');
		expect(JSON.stringify(result)).not.toContain('secret.example');
		if (call.domain) expect(result.records[0]?.id).toBe('example.com');
		else expect(result.records).toEqual([]);
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(call.base);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: call.method,
			url: call.path,
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
		if (!call.binary) expect(result.statusCode).toBe('-401');
		if (call.binary)
			expect(result.byteLength).toBe('hidden@example.com'.length);
		if (call.id === 'images.optimize') {
			expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
				body: {
					key: 'sk_test',
					plugin_version: 'corsair',
					lossy: 1,
					urllist: ['https://example.com/a.jpg'],
				},
			});
		}
	});
	it('strips the provider body from an HTTP 401', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{ method: 'GET', url: '/v2/api-status.php' },
				{
					url: 'https://api.shortpixel.com/v2/api-status.php',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { message: 'secret' },
				},
				'unauthorized',
			),
		);
		await expect(accountStatus(context(), {})).rejects.toMatchObject({
			status: 401,
			body: undefined,
		});
	});
});
