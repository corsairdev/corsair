import { ApiError, request } from 'corsair/http';
import { segmetrics } from '.';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;

function ctx() {
	return {
		key: 'test-key',
		options: { accountId: 'acct1', integrationId: '99' },
	} as never;
}

function calls() {
	const plugin = segmetrics({ key: 'test-key' });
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

describe('segmetrics endpoints', () => {
	it('saves a contact and does not echo it back', async () => {
		mockRequest.mockResolvedValue({
			email: 'ada@example.com',
			ip: '203.0.113.5',
			first_name: 'Ada',
		});
		const result = await calls().contacts.save(ctx(), {
			email: 'ada@example.com',
			first_name: 'Ada',
		});
		expect(result).toEqual({ ok: true });
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://import.segmetrics.io',
			HEADERS: { Accept: 'application/json', Authorization: 'test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'POST',
			url: '/api/v1/acct1/99/contact',
		});
		expect(options?.query).toBeUndefined();
		expect(options?.body).toEqual({
			email: 'ada@example.com',
			first_name: 'Ada',
		});
	});
	it('deletes a contact', async () => {
		mockRequest.mockResolvedValue({ email: 'ada@example.com' });
		const result = await calls().contacts.delete(ctx(), {
			contact: 'ada@example.com',
		});
		expect(result).toEqual({ ok: true });
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://import.segmetrics.io',
			HEADERS: { Accept: 'application/json', Authorization: 'test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'DELETE',
			url: '/api/v1/acct1/99/contact/ada%40example.com',
		});
		expect(options?.query).toBeUndefined();
		expect(options?.body).toBeUndefined();
	});
	it('creates a product', async () => {
		mockRequest.mockResolvedValue({ id: 'sku1', name: 'Hat', secret: 'nope' });
		const result = await calls().products.create(ctx(), {
			id: 'sku1',
			name: 'Hat',
		});
		expect(result).toEqual({ id: 'sku1', name: 'Hat' });
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://import.segmetrics.io',
			HEADERS: { Accept: 'application/json', Authorization: 'test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'POST',
			url: '/api/v1/acct1/99/product',
		});
		expect(options?.query).toBeUndefined();
		expect(options?.body).toEqual({ id: 'sku1', name: 'Hat' });
	});

	it('rejects an account id with a slash', async () => {
		await expect(
			calls().contacts.save(
				{
					key: 'test-key',
					options: { accountId: '../x', integrationId: '99' },
				} as never,
				{ email: 'ada@example.com' },
			),
		).rejects.toThrow('invalid account');
		expect(mockRequest).not.toHaveBeenCalled();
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
			.contacts.save(ctx(), { email: 'ada@example.com', first_name: 'Ada' })
			.then(
				() => {
					throw new Error('expected an api error');
				},
				(caught: unknown) => caught,
			);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.message).toBe('SegMetrics HTTP 401');
		expect(api.url).toBe('');
		expect(api.body).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain('test-key');
	});
});
