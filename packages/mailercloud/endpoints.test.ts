import { ApiError, request } from 'corsair/http';
import { mailercloud } from '.';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;

function ctx() {
	return { key: 'test-key', options: {} } as never;
}

function calls() {
	const plugin = mailercloud({ key: 'test-key' });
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

describe('mailercloud endpoints', () => {
	it('creates a list with the documented list type', async () => {
		mockRequest.mockResolvedValue({ id: 'L1', name: 'Readers' });
		const result = await calls().lists.create(ctx(), { name: 'Readers' });
		expect(result).toEqual({ id: 'L1', name: 'Readers' });
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://cloudapi.mailercloud.com/v1',
			HEADERS: { Accept: 'application/json', Authorization: 'test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'POST',
			url: '/list',
		});
		expect(options?.query).toBeUndefined();
		expect(options?.body).toEqual({ name: 'Readers', list_type: 1 });
	});
	it('creates a property', async () => {
		mockRequest.mockResolvedValue({ id: 'P1', name: 'City', type: 'text' });
		const result = await calls().properties.create(ctx(), {
			name: 'City',
			type: 'text',
		});
		expect(result).toEqual({ id: 'P1', name: 'City' });
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://cloudapi.mailercloud.com/v1',
			HEADERS: { Accept: 'application/json', Authorization: 'test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'POST',
			url: '/contact/property',
		});
		expect(options?.query).toBeUndefined();
		expect(options?.body).toEqual({ name: 'City', type: 'text' });
	});
	it('updates a property name', async () => {
		mockRequest.mockResolvedValue({ id: 'P1', name: 'City' });
		const result = await calls().properties.update(ctx(), {
			property_id: 'P1',
			name: 'City',
		});
		expect(result).toEqual({ id: 'P1', name: 'City' });
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://cloudapi.mailercloud.com/v1',
			HEADERS: { Accept: 'application/json', Authorization: 'test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'PATCH',
			url: '/contact/property/P1',
		});
		expect(options?.query).toBeUndefined();
		expect(options?.body).toEqual({ name: 'City' });
	});
	it('deletes a property', async () => {
		mockRequest.mockResolvedValue({
			message: 'Custom property deleted successfully',
		});
		const result = await calls().properties.delete(ctx(), {
			property_id: 'P1',
		});
		expect(result).toEqual({ ok: true });
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://cloudapi.mailercloud.com/v1',
			HEADERS: { Accept: 'application/json', Authorization: 'test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'DELETE',
			url: '/contact/property/P1',
		});
		expect(options?.query).toBeUndefined();
		expect(options?.body).toBeUndefined();
	});
	it('searches a list and keeps id and email', async () => {
		mockRequest.mockResolvedValue({
			data: [{ id: 'C1', email: 'ada@example.com', phone: '555' }],
		});
		const result = await calls().contacts.search(ctx(), {
			list_id: 'abc',
			limit: 10,
			page: 1,
		});
		expect(result).toEqual({
			contacts: [{ id: 'C1', email: 'ada@example.com' }],
		});
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://cloudapi.mailercloud.com/v1',
			HEADERS: { Accept: 'application/json', Authorization: 'test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'POST',
			url: '/contact/search/abc',
		});
		expect(options?.query).toBeUndefined();
		expect(options?.body).toEqual({ limit: 10, page: 1 });
	});
	it('refuses a limit under the documented minimum of 10', async () => {
		await expect(
			calls().contacts.search(ctx(), { list_id: 'abc', limit: 5 }),
		).rejects.toThrow();
		expect(mockRequest).not.toHaveBeenCalled();
	});
	it('sends the required limit and page when the caller leaves them out', async () => {
		mockRequest.mockResolvedValue({ data: [] });
		await calls().contacts.search(ctx(), { list_id: 'abc' });
		expect(sent().options?.body).toEqual({ limit: 10, page: 1 });
	});
	it('reads the plan and drops the account email', async () => {
		mockRequest.mockResolvedValue({
			data: {
				email: 'user@example.com',
				name: 'Ada',
				plan: 'Enterprise plan',
				remaining_contacts: 9,
				total_contacts: 10,
				used_contacts: 1,
			},
		});
		const result = await calls().plan.get(ctx(), {});
		expect(result).toEqual({
			plan: 'Enterprise plan',
			remaining_contacts: 9,
			total_contacts: 10,
			used_contacts: 1,
		});
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://cloudapi.mailercloud.com/v1',
			HEADERS: { Accept: 'application/json', Authorization: 'test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'GET',
			url: '/client/plan',
		});
		expect(options?.query).toBeUndefined();
		expect(options?.body).toBeUndefined();
	});

	it('rejects a property id with a slash', async () => {
		await expect(
			calls().properties.delete(ctx(), { property_id: '../x' }),
		).rejects.toThrow('invalid property_id');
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
			.lists.create(ctx(), { name: 'Readers' })
			.then(
				() => {
					throw new Error('expected an api error');
				},
				(caught: unknown) => caught,
			);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.message).toBe('Mailercloud HTTP 401');
		expect(api.url).toBe('');
		expect(api.body).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain('test-key');
	});
});
