import { ApiError, request } from 'corsair/http';
import { sendlane } from '.';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;

function ctx() {
	return { key: 'test-key', options: {} } as never;
}

function calls() {
	const plugin = sendlane({ key: 'test-key' });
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

describe('sendlane endpoints', () => {
	it('lists lists', async () => {
		mockRequest.mockResolvedValue({
			data: [{ id: 1, name: 'Newsletter', description: 'long' }],
		});
		const result = await calls().lists.list(ctx(), {});
		expect(result).toEqual({ lists: [{ id: '1', name: 'Newsletter' }] });
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://api.sendlane.com/v2',
			HEADERS: { Accept: 'application/json', Authorization: 'Bearer test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'GET',
			url: '/lists',
		});
		expect(options?.query).toBeUndefined();
		expect(options?.body).toBeUndefined();
	});
	it('passes page and limit and returns the next page while links.next is set', async () => {
		mockRequest.mockResolvedValue({
			data: [{ id: 11, name: 'Eleventh' }],
			links: { next: 'https://api.sendlane.com/v2/lists?page=3' },
			meta: { current_page: 2, last_page: 3 },
		});
		const result = await calls().lists.list(ctx(), { page: 2, limit: 10 });
		expect(result).toEqual({
			lists: [{ id: '11', name: 'Eleventh' }],
			next_page: 3,
		});
		expect(sent().options?.query).toEqual({ page: '2', limit: '10' });
	});
	it('leaves next_page out on the last page', async () => {
		mockRequest.mockResolvedValue({
			data: [{ id: 5, name: 'Promo' }],
			links: { next: null },
			meta: { current_page: 1, last_page: 1 },
		});
		const result = await calls().campaigns.list(ctx(), {});
		expect(result).toEqual({ campaigns: [{ id: '5', name: 'Promo' }] });
	});
	it('creates a list', async () => {
		mockRequest.mockResolvedValue({ data: { id: 2, name: 'Newsletter' } });
		const result = await calls().lists.create(ctx(), {
			list_name: 'Newsletter',
		});
		expect(result).toEqual({ id: '2', name: 'Newsletter' });
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://api.sendlane.com/v2',
			HEADERS: { Accept: 'application/json', Authorization: 'Bearer test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'POST',
			url: '/lists',
		});
		expect(options?.query).toBeUndefined();
		expect(options?.body).toEqual({ name: 'Newsletter' });
	});
	it('deletes a list', async () => {
		mockRequest.mockResolvedValue({ data: { id: 2 } });
		const result = await calls().lists.delete(ctx(), { list_id: '2' });
		expect(result).toEqual({ ok: true });
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://api.sendlane.com/v2',
			HEADERS: { Accept: 'application/json', Authorization: 'Bearer test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'DELETE',
			url: '/lists/2',
		});
		expect(options?.query).toBeUndefined();
		expect(options?.body).toBeUndefined();
	});
	it('creates a tag', async () => {
		mockRequest.mockResolvedValue({
			data: { id: 5, name: 'vip', status: 'active' },
		});
		const result = await calls().tags.create(ctx(), { name: 'vip' });
		expect(result).toEqual({ id: '5', name: 'vip' });
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://api.sendlane.com/v2',
			HEADERS: { Accept: 'application/json', Authorization: 'Bearer test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'POST',
			url: '/tags',
		});
		expect(options?.query).toBeUndefined();
		expect(options?.body).toEqual({ name: 'vip' });
	});
	it('lists campaigns', async () => {
		mockRequest.mockResolvedValue({ data: [{ id: 7, name: 'Welcome' }] });
		const result = await calls().campaigns.list(ctx(), {});
		expect(result).toEqual({ campaigns: [{ id: '7', name: 'Welcome' }] });
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://api.sendlane.com/v2',
			HEADERS: { Accept: 'application/json', Authorization: 'Bearer test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'GET',
			url: '/campaigns',
		});
		expect(options?.query).toBeUndefined();
		expect(options?.body).toBeUndefined();
	});
	it('lists custom fields', async () => {
		mockRequest.mockResolvedValue({ data: [{ id: 4, name: 'City' }] });
		const result = await calls().fields.list(ctx(), {});
		expect(result).toEqual({ fields: [{ id: '4', name: 'City' }] });
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://api.sendlane.com/v2',
			HEADERS: { Accept: 'application/json', Authorization: 'Bearer test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'GET',
			url: '/custom-fields',
		});
		expect(options?.query).toBeUndefined();
		expect(options?.body).toBeUndefined();
	});

	it('rejects a list id with a slash', async () => {
		await expect(
			calls().lists.delete(ctx(), { list_id: '../2' }),
		).rejects.toThrow('invalid list_id');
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
			.lists.list(ctx(), {})
			.then(
				() => {
					throw new Error('expected an api error');
				},
				(caught: unknown) => caught,
			);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.message).toBe('Sendlane HTTP 401');
		expect(api.url).toBe('');
		expect(api.body).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain('test-key');
	});
});
