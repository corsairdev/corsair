import { ApiError, request } from 'corsair/http';
import { hystruct } from '.';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;

function ctx() {
	return { key: 'test-key', options: {} } as never;
}

function calls() {
	const plugin = hystruct({ key: 'test-key' });
	if (!plugin.endpoints) throw new Error('missing endpoints');
	return plugin.endpoints;
}

function sent() {
	return {
		config: mockRequest.mock.calls[0]?.[0],
		options: mockRequest.mock.calls[0]?.[1],
	};
}

beforeEach(() => {
	mockRequest.mockReset();
});

describe('hystruct endpoints', () => {
	it('lists webhooks with the api key header', async () => {
		mockRequest.mockResolvedValue({
			webhooks: [
				{
					id: 'w1',
					url: 'https://example.com/hook',
					createdAt: '2024-01-01T00:00:00Z',
					events: ['sync'],
					secret: 'nope',
				},
			],
		});
		const result = await calls().webhooks.list(ctx(), {});
		expect(result).toEqual({
			webhooks: [
				{
					id: 'w1',
					url: 'https://example.com/hook',
					created_at: '2024-01-01T00:00:00Z',
					events: ['sync'],
				},
			],
		});
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://api.hystruct.com',
			HEADERS: { Accept: 'application/json', 'x-api-key': 'test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'GET',
			url: '/v1/integrations/webhooks/list',
		});
		expect(options?.query).toBeUndefined();
		expect(options?.body).toBeUndefined();
	});

	it('strips secrets from api errors', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'GET',
					url: 'https://example.test/path?apikey=test-key',
				},
				{
					url: 'https://example.test/path',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { message: 'bad key test-key' },
				},
				'nope',
			),
		);
		const error = await calls()
			.webhooks.list(ctx(), {})
			.then(
				() => {
					throw new Error('expected an api error');
				},
				(caught: unknown) => caught,
			);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.message).toBe('Hystruct HTTP 401');
		expect(api.url).toBe('');
		expect(api.body).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain('test-key');
	});
});
