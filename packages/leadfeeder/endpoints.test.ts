import { ApiError, request } from 'corsair/http';
import { leadfeeder } from '.';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;

function ctx() {
	return { key: 'test-key', options: {} } as never;
}

function calls() {
	const plugin = leadfeeder({ key: 'test-key' });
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

describe('leadfeeder endpoints', () => {
	it('lists accounts and drops credit details', async () => {
		mockRequest.mockResolvedValue({
			data: [
				{
					id: 'a1',
					attributes: { name: 'Acme', credits: 9, email: 'ada@example.com' },
				},
			],
		});
		const result = await calls().accounts.list(ctx(), {});
		expect(result).toEqual({ accounts: [{ id: 'a1', name: 'Acme' }] });
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://api.leadfeeder.com',
			HEADERS: { Accept: 'application/json', 'X-Api-Key': 'test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({ method: 'GET', url: '/v1/accounts' });
		expect(options?.query).toBeUndefined();
	});

	it('reads one account by id', async () => {
		mockRequest.mockResolvedValue({
			data: [{ id: 'acc1', attributes: { name: 'Acme', credits: 3 } }],
		});
		const result = await calls().accounts.get(ctx(), { account_id: 'acc1' });
		expect(result).toEqual({ accounts: [{ id: 'acc1', name: 'Acme' }] });
		expect(sent().options).toMatchObject({
			method: 'GET',
			url: '/v1/accounts',
			query: { account_id: 'acc1' },
		});
	});

	it('searches visits and keeps id and started_at', async () => {
		mockRequest.mockResolvedValue({
			data: [
				{
					id: 'v1',
					attributes: {
						started_at: '2024-01-02T00:00:00Z',
						email: 'ada@example.com',
						ip: '8.8.8.8',
					},
				},
			],
		});
		const result = await calls().visits.search(ctx(), {
			account_id: 'acc1',
			start_date: '2024-01-01',
			end_date: '2024-01-31',
			page: 2,
			page_size: 10,
		});
		expect(result).toEqual({
			visits: [{ id: 'v1', started_at: '2024-01-02T00:00:00Z' }],
		});
		const { options } = sent();
		expect(options).toMatchObject({
			method: 'POST',
			url: '/v1/web-visits',
			query: { account_id: 'acc1', 'page[num]': '2', 'page[size]': '10' },
		});
		expect(options?.body).toEqual({
			start_date: '2024-01-01',
			end_date: '2024-01-31',
		});
	});

	it('enriches a company and drops contact fields', async () => {
		mockRequest.mockResolvedValue({
			data: {
				type: 'enriched_ip',
				id: '8888',
				attributes: { ip_address: '8.8.8.8', company_type: 'company' },
				relationships: {
					company: {
						id: '1',
						attributes: {
							name: 'Acme',
							url: 'https://www.acme.com/welcome',
							emails: ['ada@example.com'],
						},
					},
				},
			},
			meta: { num_results: 1 },
		});
		const result = await calls().companies.enrich(ctx(), {
			account_id: 'acc1',
			ip: '8.8.8.8',
		});
		expect(result).toEqual({ company: 'Acme', domain: 'acme.com' });
		expect(sent().options).toMatchObject({
			method: 'GET',
			url: '/v1/ip/enrich',
			query: { account_id: 'acc1', ip: '8.8.8.8' },
		});
	});

	it('lists custom feeds', async () => {
		mockRequest.mockResolvedValue({
			data: [{ id: 'f1', attributes: { name: 'Inbound', secret: 'nope' } }],
		});
		const result = await calls().feeds.list(ctx(), { account_id: 'acc1' });
		expect(result).toEqual({ feeds: [{ id: 'f1', name: 'Inbound' }] });
		expect(sent().options).toMatchObject({
			method: 'GET',
			url: '/v1/web-visits/custom-feeds',
			query: { account_id: 'acc1' },
		});
	});

	it('reads the tracking script', async () => {
		mockRequest.mockResolvedValue({
			data: {
				attributes: {
					script: { hash: 'a1b2', html: '<script></script>' },
					status: 'receiving_data',
				},
			},
		});
		const result = await calls().tracker.get(ctx(), { account_id: 'acc1' });
		expect(result).toEqual({
			script: '<script></script>',
			status: 'receiving_data',
		});
		expect(sent().options).toMatchObject({
			method: 'GET',
			url: '/v1/web-visits/tracker',
			query: { account_id: 'acc1' },
		});
	});

	it('rejects an account id with a slash', async () => {
		await expect(
			calls().accounts.get(ctx(), { account_id: '../x' }),
		).rejects.toThrow('invalid account_id');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('rejects a url passed as an ip', async () => {
		await expect(
			calls().companies.enrich(ctx(), {
				account_id: 'acc1',
				ip: 'https://evil.test',
			}),
		).rejects.toThrow('invalid ip');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('strips secrets from api errors', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'GET',
					url: 'https://api.leadfeeder.com/v1/accounts?account_id=acc1&apikey=test-key',
				},
				{
					url: 'https://api.leadfeeder.com/v1/accounts',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { message: 'bad key test-key' },
				},
				'nope',
			),
		);
		const error = await calls()
			.accounts.list(ctx(), {})
			.then(
				() => {
					throw new Error('expected an api error');
				},
				(caught: unknown) => caught,
			);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.message).toBe('Leadfeeder HTTP 401');
		expect(api.url).toBe('');
		expect(api.body).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain('test-key');
	});

	it('rejects a key with control characters before sending it', async () => {
		await expect(
			calls().accounts.list(
				{ key: 'test-key\u0000', options: {} } as never,
				{},
			),
		).rejects.toThrow('api_key');
		expect(mockRequest).not.toHaveBeenCalled();
	});
});
