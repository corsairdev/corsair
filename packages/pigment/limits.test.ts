import { ApiError } from 'corsair/http';
import { makePigmentRequest } from './client';

describe('Pigment rate limits', () => {
	const context = { key: 'mock-pigment-credential', options: {} };
	const route = { method: 'GET', path: '/api/v1/applications' } as const;

	afterEach(() => jest.restoreAllMocks());

	it('retries a throttled request when Retry-After is within the wait budget', async () => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response(null, { status: 429, headers: { 'Retry-After': '0' } }),
			)
			.mockResolvedValueOnce(Response.json([]));

		await expect(makePigmentRequest(context, route)).resolves.toEqual({
			status: 200,
			body: [],
		});
		expect(fetchMock).toHaveBeenCalledTimes(2);
	});

	it('preserves a Retry-After beyond the wait budget', async () => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ error: 'WorkspaceLimitReached' },
					{ status: 429, headers: { 'Retry-After': '120' } },
				),
			);
		const error = await makePigmentRequest(context, route).catch(
			(failure: unknown) => failure,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status: 429, retryAfter: 120_000 });
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});
});
