import { ApiError, request } from 'corsair/http';
import { softr } from '.';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;

function ctx() {
	return { key: 'test-key', options: {} } as never;
}

function calls() {
	const plugin = softr({ key: 'test-key' });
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

describe('softr endpoints', () => {
	it('lists databases with the Softr header and drops workspace ids', async () => {
		mockRequest.mockResolvedValue({
			data: [
				{
					id: 'db_12345678',
					name: 'Customers',
					workspaceId: 'ws_secret',
					tablesCount: 2,
					description: 'private notes',
				},
			],
		});
		const result = await calls().databases.list(ctx());
		expect(result).toEqual({
			databases: [{ id: 'db_12345678', name: 'Customers', tables_count: 2 }],
		});
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://tables-api.softr.io/api/v1',
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(config?.HEADERS).toEqual({
			Accept: 'application/json',
			'Softr-Api-Key': 'test-key',
		});
		expect(options).toMatchObject({ method: 'GET', url: '/databases' });
		expect(JSON.stringify(result)).not.toContain('ws_secret');
		expect(JSON.stringify(result)).not.toContain('private notes');
	});

	it('creates a record from scalar fields and drops objects', async () => {
		mockRequest.mockResolvedValue({
			data: {
				id: 'rc_12345678',
				tableId: 'tb_12345678',
				fields: {
					fd_12345678: 'Ada',
					score: 3,
					attachment: { url: 'https://files.example/secret' },
				},
			},
		});
		const result = await calls().records.create(ctx(), {
			database_id: 'db_12345678',
			table_id: 'tb_12345678',
			fields: [{ key: 'fd_12345678', value: 'Ada' }],
		});
		expect(result.records).toEqual([
			{
				id: 'rc_12345678',
				fields: [
					{ key: 'fd_12345678', value: 'Ada' },
					{ key: 'score', value: '3' },
				],
			},
		]);
		expect(JSON.stringify(result)).not.toContain('files.example');
		expect(sent().options).toMatchObject({
			method: 'POST',
			url: '/databases/db_12345678/tables/tb_12345678/records',
			body: { fields: { fd_12345678: 'Ada' } },
			mediaType: 'application/json',
		});
	});

	it('searches with a contains filter', async () => {
		mockRequest.mockResolvedValue({ data: [], metadata: { total: 0 } });
		await calls().records.search(ctx(), {
			database_id: 'db_12345678',
			table_id: 'tb_12345678',
			field_id: 'fd_12345678',
			query: 'Ada',
		});
		expect(sent().options).toMatchObject({
			method: 'POST',
			url: '/databases/db_12345678/tables/tb_12345678/records/search',
			body: {
				filter: {
					condition: {
						operator: 'CONTAINS',
						leftSide: 'fd_12345678',
						rightSide: 'Ada',
					},
				},
				paging: { offset: 0, limit: 10 },
			},
		});
	});

	it('rejects an id with a slash', async () => {
		await expect(
			calls().databases.get(ctx(), { database_id: '../x' }),
		).rejects.toThrow('database_id is invalid');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('strips the key from api errors', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'GET',
					url: 'https://tables-api.softr.io/api/v1/databases',
					headers: { 'Softr-Api-Key': 'test-key' },
				},
				{
					url: 'https://tables-api.softr.io/api/v1/databases',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { message: 'bad test-key' },
				},
				'nope',
			),
		);
		const error = await calls()
			.databases.list(ctx())
			.then(
				() => {
					throw new Error('expected an api error');
				},
				(caught: unknown) => caught,
			);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.message).toBe('Softr HTTP 401');
		expect(api.url).toBe('');
		expect(api.body).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain('test-key');
	});
});
