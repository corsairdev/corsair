import { ApiError, request } from 'corsair/http';
import type { MxtoolboxContext } from './context';
import {
	lookupBimi,
	lookupBlacklist,
	lookupDkim,
	lookupDmarc,
	lookupDns,
	lookupHttp,
	lookupMtaSts,
	lookupMx,
	lookupPing,
	lookupSmtp,
	lookupSpf,
	monitorStatus,
	usageGet,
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
function context(): MxtoolboxContext {
	return {
		key: 'sk_test',
		database: {},
		db: {
			lookups: { upsertByEntityId: jest.fn().mockResolvedValue(undefined) },
		},
	} as unknown as MxtoolboxContext;
}
const calls = [
	{ id: 'usage.get', path: '/api/v1/Usage', sample: {}, fn: usageGet },
	{
		id: 'monitor.status',
		path: '/api/v1/Monitor',
		sample: {},
		fn: monitorStatus,
	},
	{
		id: 'lookup.http',
		path: '/api/v1/Lookup/http/?argument=example.com',
		sample: { argument: 'example.com' },
		fn: lookupHttp,
	},
	{
		id: 'lookup.bimi',
		path: '/api/v1/Lookup/bimi/?argument=example.com',
		sample: { argument: 'example.com' },
		fn: lookupBimi,
	},
	{
		id: 'lookup.blacklist',
		path: '/api/v1/Lookup/blacklist/?argument=example.com',
		sample: { argument: 'example.com' },
		fn: lookupBlacklist,
	},
	{
		id: 'lookup.dkim',
		path: '/api/v1/Lookup/dkim/?argument=example.com',
		sample: { argument: 'example.com' },
		fn: lookupDkim,
	},
	{
		id: 'lookup.dmarc',
		path: '/api/v1/Lookup/dmarc/?argument=example.com',
		sample: { argument: 'example.com' },
		fn: lookupDmarc,
	},
	{
		id: 'lookup.dns',
		path: '/api/v1/Lookup/dns/?argument=example.com',
		sample: { argument: 'example.com' },
		fn: lookupDns,
	},
	{
		id: 'lookup.mtaSts',
		path: '/api/v1/Lookup/mta-sts/?argument=example.com',
		sample: { argument: 'example.com' },
		fn: lookupMtaSts,
	},
	{
		id: 'lookup.mx',
		path: '/api/v1/Lookup/mx/?argument=example.com',
		sample: { argument: 'example.com' },
		fn: lookupMx,
	},
	{
		id: 'lookup.spf',
		path: '/api/v1/Lookup/spf/?argument=example.com',
		sample: { argument: 'example.com' },
		fn: lookupSpf,
	},
	{
		id: 'lookup.ping',
		path: '/api/v1/Lookup/ping/?argument=example.com',
		sample: { argument: 'example.com' },
		fn: lookupPing,
	},
	{
		id: 'lookup.smtp',
		path: '/api/v1/Lookup/smtp/?argument=example.com',
		sample: { argument: 'example.com' },
		fn: lookupSmtp,
	},
];
describe('mxtoolbox endpoints', () => {
	beforeEach(() => jest.clearAllMocks());
	it('covers all 13 catalog operations', () => {
		expect(calls).toHaveLength(13);
	});
	it.each(calls)('$id calls $path and drops check details', async (call) => {
		mockRequest.mockResolvedValue({
			UID: 'u1',
			Failed: [{ Info: 'hidden@example.com' }],
			Passed: [{}, {}],
		});
		const run = call.fn as unknown as (
			ctx: MxtoolboxContext,
			input: unknown,
		) => Promise<{
			lookups: { id: string; failed?: number; passed?: number }[];
		}>;
		const result = await run(context(), call.sample);
		expect(JSON.stringify(result)).not.toContain('hidden@example.com');
		expect(result.lookups[0]).toEqual({ id: 'u1', failed: 1, passed: 2 });
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: call.path,
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});
	it('strips the provider body from an HTTP 400', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{ method: 'GET', url: '/api/v1/Usage' },
				{
					url: 'https://api.mxtoolbox.com/api/v1/Usage',
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: { message: 'secret' },
				},
				'bad request',
			),
		);
		await expect(usageGet(context(), {})).rejects.toMatchObject({
			status: 400,
			body: undefined,
		});
	});
});
