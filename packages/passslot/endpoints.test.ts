import { ApiError, request } from 'corsair/http';
import type { PassslotContext } from './context';
import {
	passesByPassType,
	passTypesList,
	scannersCreate,
	scannersDelete,
	scannersGet,
	scannersList,
	scannersUpdate,
	templatesList,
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
const authorization = `Basic ${Buffer.from('sk_test:').toString('base64')}`;

function context(): PassslotContext {
	return {
		key: 'sk_test',
		database: {},
		db: {
			records: { upsertByEntityId: jest.fn().mockResolvedValue(undefined) },
		},
	} as unknown as PassslotContext;
}

const calls = [
	{
		id: 'scanners.create',
		method: 'POST',
		path: '/v1/scanners',
		sample: { name: 'Front desk', type: 'PassVerifier', fullAccess: true },
		body: { name: 'Front desk', type: 'PassVerifier', fullAccess: true },
		fn: scannersCreate,
	},
	{
		id: 'scanners.delete',
		method: 'DELETE',
		path: '/v1/scanners/sc1',
		sample: { id: 'sc1' },
		fn: scannersDelete,
	},
	{
		id: 'passTypes.list',
		method: 'GET',
		path: '/v1/passtypes',
		sample: {},
		fn: passTypesList,
	},
	{
		id: 'passes.byPassType',
		method: 'GET',
		path: '/v1/passes/pass.com.example',
		sample: { passTypeIdentifier: 'pass.com.example' },
		fn: passesByPassType,
	},
	{
		id: 'scanners.get',
		method: 'GET',
		path: '/v1/scanners/sc1',
		sample: { id: 'sc1' },
		fn: scannersGet,
	},
	{
		id: 'scanners.list',
		method: 'GET',
		path: '/v1/scanners',
		sample: {},
		fn: scannersList,
	},
	{
		id: 'templates.list',
		method: 'GET',
		path: '/v1/templates',
		sample: {},
		fn: templatesList,
	},
	{
		id: 'scanners.update',
		method: 'PUT',
		path: '/v1/scanners/sc1',
		sample: { id: 'sc1', name: 'Desk' },
		body: { name: 'Desk' },
		fn: scannersUpdate,
	},
];

describe('passslot endpoints', () => {
	beforeEach(() => jest.clearAllMocks());

	it('covers all 8 catalog operations', () => {
		expect(calls).toHaveLength(8);
	});

	it.each(calls)(
		'$id calls $method $path and drops scanner secrets',
		async (call) => {
			mockRequest.mockResolvedValue({
				id: 3,
				name: 'Scanner 3',
				authenticationToken: 'hidden-token',
				passverifierAuthorizationURL: 'passverifier://setToken/hidden-token',
				pin: '1234',
				email: 'hidden@example.com',
			});
			const run = call.fn as unknown as (
				ctx: PassslotContext,
				input: unknown,
			) => Promise<{ records: { id: string; name?: string }[] }>;
			const result = await run(context(), call.sample);
			const encoded = JSON.stringify(result);
			expect(encoded).not.toContain('hidden-token');
			expect(encoded).not.toContain('1234');
			expect(encoded).not.toContain('hidden@example.com');
			expect(result.records[0]).toEqual({ id: '3', name: 'Scanner 3' });
			expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
			expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
				Accept: 'application/json',
				Authorization: authorization,
			});
			expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
				method: call.method,
				url: call.path,
				...('body' in call ? { body: call.body } : {}),
			});
			expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(
				0,
			);
		},
	);

	it('lists pass type ids from an array of strings', async () => {
		mockRequest.mockResolvedValue(['pass.com.example']);
		const result = await passTypesList(context(), {});
		expect(result.records).toEqual([{ id: 'pass.com.example' }]);
	});

	it('lists every pass when no pass type is given', async () => {
		mockRequest.mockResolvedValue([]);
		await passesByPassType(context(), {});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/v1/passes',
		});
	});

	it('strips the provider body from an HTTP 401', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{ method: 'GET', url: '/v1/templates' },
				{
					url: 'https://api.passslot.com/v1/templates',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { message: 'secret' },
				},
				'unauthorized',
			),
		);
		await expect(templatesList(context(), {})).rejects.toMatchObject({
			status: 401,
			body: undefined,
		});
	});
});
