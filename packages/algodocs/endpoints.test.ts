import { ApiError, request } from 'corsair/http';
import { algodocs } from '.';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;

function ctx() {
	return { key: 'test-key', options: {} } as never;
}

function calls() {
	const plugin = algodocs({ key: 'test-key' });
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

describe('algodocs endpoints', () => {
	it('reads the current account', async () => {
		mockRequest.mockResolvedValue({
			fullName: 'Ada Lovelace',
			email: 'ada@example.com',
		});
		const result = await calls().account.get(ctx(), {});
		expect(result).toEqual({
			full_name: 'Ada Lovelace',
			email: 'ada@example.com',
		});
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://api.algodocs.com',
			HEADERS: { Accept: 'application/json', 'x-api-key': 'test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({ method: 'GET', url: '/v1/me' });
	});

	it('lists extractors', async () => {
		mockRequest.mockResolvedValue([
			{ id: 'ext1', name: 'Invoice Extractor', secret: 'nope' },
		]);
		const result = await calls().extractors.list(ctx(), {});
		expect(result).toEqual({
			items: [{ id: 'ext1', name: 'Invoice Extractor' }],
		});
		expect(sent().options).toMatchObject({
			method: 'GET',
			url: '/v1/extractors',
		});
	});

	it('lists folders', async () => {
		mockRequest.mockResolvedValue([
			{ id: 'root', parentId: null, name: 'root' },
			{ id: 'invoices', parentId: 'root', name: 'Invoices' },
		]);
		const result = await calls().folders.list(ctx(), {});
		expect(result).toEqual({
			folders: [
				{ id: 'root', name: 'root', parent_id: null },
				{ id: 'invoices', name: 'Invoices', parent_id: 'root' },
			],
		});
		expect(sent().options).toMatchObject({ method: 'GET', url: '/v1/folders' });
	});

	it('strips secrets from api errors', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'GET',
					url: 'https://api.algodocs.com/v1/me?apikey=test-key',
				},
				{
					url: 'https://api.algodocs.com/v1/me',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { message: 'bad key test-key' },
				},
				'nope',
			),
		);
		const error = await calls()
			.account.get(ctx(), {})
			.then(
				() => {
					throw new Error('expected an api error');
				},
				(caught: unknown) => caught,
			);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.message).toBe('Algodocs HTTP 401');
		expect(api.url).toBe('');
		expect(api.body).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain('test-key');
	});

	it('rejects a key with control characters before sending it', async () => {
		await expect(
			calls().account.get({ key: 'test-key\u0000', options: {} } as never, {}),
		).rejects.toThrow('api_key');
		expect(mockRequest).not.toHaveBeenCalled();
	});
});
