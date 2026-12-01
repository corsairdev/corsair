import { ApiError, request } from 'corsair/http';
import type { PlacekeyContext } from './context';
import {
	geocodeFromAddress,
	placekeyFromAddress,
	placekeyFromCoordinates,
	placekeyGet,
	placekeysBulk,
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

function context(): PlacekeyContext {
	return {
		key: 'sk_test',
		database: {},
		db: {
			places: { upsertByEntityId: jest.fn().mockResolvedValue(undefined) },
		},
	} as unknown as PlacekeyContext;
}

const calls = [
	{
		id: 'placekey.get',
		path: '/v1/placekey',
		sample: { streetAddress: '1 Main St' },
		body: { query: { street_address: '1 Main St' } },
		fn: placekeyGet,
	},
	{
		id: 'placekey.fromAddress',
		path: '/v1/placekey',
		sample: { streetAddress: '1 Main St', city: 'Austin' },
		body: { query: { street_address: '1 Main St', city: 'Austin' } },
		fn: placekeyFromAddress,
	},
	{
		id: 'placekey.fromCoordinates',
		path: '/v1/placekey',
		sample: { latitude: 30.2, longitude: -97.7 },
		body: { query: { latitude: 30.2, longitude: -97.7 } },
		fn: placekeyFromCoordinates,
	},
	{
		id: 'placekeys.bulk',
		path: '/v1/placekeys',
		sample: { queries: [{ queryId: 'q1', streetAddress: '1 Main St' }] },
		body: { queries: [{ query_id: 'q1', street_address: '1 Main St' }] },
		fn: placekeysBulk,
	},
	{
		id: 'geocode.fromAddress',
		path: '/v1/placekey',
		sample: { streetAddress: '1 Main St' },
		body: {
			query: { street_address: '1 Main St' },
			options: { fields: ['geocode'] },
		},
		fn: geocodeFromAddress,
	},
];

describe('placekey endpoints', () => {
	beforeEach(() => jest.clearAllMocks());

	it('covers all 5 catalog operations', () => {
		expect(calls).toHaveLength(5);
	});

	it.each(calls)('$id posts $path and drops place metadata', async (call) => {
		mockRequest.mockResolvedValue({
			placekey: 'pk1',
			query_id: '0',
			place_metadata: {
				phone: 'hidden@example.com',
				website: 'https://secret.example',
			},
			geocode: { latitude: 1.5, longitude: 2.5 },
		});
		const run = call.fn as unknown as (
			ctx: PlacekeyContext,
			input: unknown,
		) => Promise<{
			places: { id: string; latitude?: number; longitude?: number }[];
		}>;
		const result = await run(context(), call.sample);
		expect(JSON.stringify(result)).not.toContain('hidden@example.com');
		expect(JSON.stringify(result)).not.toContain('secret.example');
		expect(result.places[0]).toEqual({
			id: 'pk1',
			latitude: 1.5,
			longitude: 2.5,
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			'Content-Type': 'application/json',
			apikey: 'sk_test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: call.path,
			body: call.body,
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});

	it('stores only the placekey id', async () => {
		mockRequest.mockResolvedValue({
			placekey: 'pk1',
			geocode: { latitude: 1.5, longitude: 2.5 },
		});
		const ctx = context();
		await placekeyGet(ctx, { streetAddress: '1 Main St' });
		expect(ctx.db.places.upsertByEntityId).toHaveBeenCalledWith('pk1', {
			id: 'pk1',
		});
	});

	it('strips the provider body from an HTTP 401', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{ method: 'POST', url: '/v1/placekey' },
				{
					url: 'https://api.placekey.io/v1/placekey',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { message: 'secret' },
				},
				'unauthorized',
			),
		);
		await expect(
			placekeyGet(context(), { streetAddress: '1 Main St' }),
		).rejects.toMatchObject({
			status: 401,
			body: undefined,
		});
	});
});
