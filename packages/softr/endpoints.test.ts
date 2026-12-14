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

	const ids = { database_id: 'db_1', table_id: 'tb_1' };
	it.each([
		[
			'databases.create',
			{ data: { id: 'db_1', name: 'A' } },
			{ workspace_id: 'ws_1', name: 'A' },
			{
				method: 'POST',
				url: '/databases',
				body: { workspaceId: 'ws_1', name: 'A' },
			},
			{ databases: [{ id: 'db_1', name: 'A' }] },
		],
		[
			'databases.update',
			{ data: { id: 'db_1', name: 'B' } },
			{ database_id: 'db_1', name: 'B' },
			{ method: 'PUT', url: '/databases/db_1', body: { name: 'B' } },
			{ databases: [{ id: 'db_1', name: 'B' }] },
		],
		[
			'databases.delete',
			undefined,
			{ database_id: 'db_1' },
			{ method: 'DELETE', url: '/databases/db_1' },
			{ ok: true },
		],
		[
			'tables.list',
			{ data: [{ id: 'tb_1', name: 'T' }] },
			{ database_id: 'db_1' },
			{ method: 'GET', url: '/databases/db_1/tables' },
			{ tables: [{ id: 'tb_1', name: 'T' }] },
		],
		[
			'tables.get',
			{ data: { id: 'tb_1', name: 'T' } },
			ids,
			{ method: 'GET', url: '/databases/db_1/tables/tb_1' },
			{ tables: [{ id: 'tb_1', name: 'T' }] },
		],
		[
			'tables.create',
			{ data: { id: 'tb_1', name: 'T' } },
			{ database_id: 'db_1', name: 'T' },
			{ method: 'POST', url: '/databases/db_1/tables', body: { name: 'T' } },
			{ tables: [{ id: 'tb_1', name: 'T' }] },
		],
		[
			'tables.update',
			{ data: { id: 'tb_1', name: 'U' } },
			{ ...ids, name: 'U' },
			{
				method: 'PUT',
				url: '/databases/db_1/tables/tb_1',
				body: { name: 'U' },
			},
			{ tables: [{ id: 'tb_1', name: 'U' }] },
		],
		[
			'tables.delete',
			undefined,
			{ ...ids, force: true },
			{
				method: 'DELETE',
				url: '/databases/db_1/tables/tb_1',
				query: { force: true },
			},
			{ ok: true },
		],
		[
			'tables.views',
			{ data: [{ id: 'vw_1', name: 'Grid' }] },
			ids,
			{ method: 'GET', url: '/databases/db_1/tables/tb_1/views' },
			{ views: [{ id: 'vw_1', name: 'Grid' }] },
		],
		[
			'fields.get',
			{ data: { id: 'fd_1', name: 'City', type: 'SINGLE_LINE_TEXT' } },
			{ ...ids, field_id: 'fd_1' },
			{ method: 'GET', url: '/databases/db_1/tables/tb_1/fields/fd_1' },
			{ fields: [{ id: 'fd_1', name: 'City', type: 'SINGLE_LINE_TEXT' }] },
		],
		[
			'fields.create',
			{ data: { id: 'fd_1', name: 'City', type: 'SINGLE_LINE_TEXT' } },
			{ ...ids, name: 'City', type: 'SINGLE_LINE_TEXT' },
			{
				method: 'POST',
				url: '/databases/db_1/tables/tb_1/fields',
				body: { name: 'City', type: 'SINGLE_LINE_TEXT' },
			},
			{ fields: [{ id: 'fd_1', name: 'City', type: 'SINGLE_LINE_TEXT' }] },
		],
		[
			'fields.update',
			{ data: { id: 'fd_1', name: 'Town', type: 'SINGLE_LINE_TEXT' } },
			{ ...ids, field_id: 'fd_1', name: 'Town' },
			{
				method: 'PUT',
				url: '/databases/db_1/tables/tb_1/fields/fd_1',
				body: { name: 'Town' },
			},
			{ fields: [{ id: 'fd_1', name: 'Town', type: 'SINGLE_LINE_TEXT' }] },
		],
		[
			'fields.delete',
			undefined,
			{ ...ids, field_id: 'fd_1' },
			{ method: 'DELETE', url: '/databases/db_1/tables/tb_1/fields/fd_1' },
			{ ok: true },
		],
		[
			'records.list',
			{
				data: [{ id: 'rc_1', fields: { fd_1: 'Ada' } }],
				metadata: { total: 10200 },
			},
			{ ...ids, limit: 100, offset: 10100 },
			{
				method: 'GET',
				url: '/databases/db_1/tables/tb_1/records',
				query: { limit: 100, offset: 10100 },
			},
			{
				records: [{ id: 'rc_1', fields: [{ key: 'fd_1', value: 'Ada' }] }],
				total: 10200,
			},
		],
		[
			'records.get',
			{ data: { id: 'rc_1', fields: { fd_1: 'Ada' } } },
			{ ...ids, record_id: 'rc_1' },
			{ method: 'GET', url: '/databases/db_1/tables/tb_1/records/rc_1' },
			{ records: [{ id: 'rc_1', fields: [{ key: 'fd_1', value: 'Ada' }] }] },
		],
		[
			'records.update',
			{ data: { id: 'rc_1', fields: { fd_1: 'Grace' } } },
			{ ...ids, record_id: 'rc_1', fields: [{ key: 'fd_1', value: 'Grace' }] },
			{
				method: 'PATCH',
				url: '/databases/db_1/tables/tb_1/records/rc_1',
				body: { fields: { fd_1: 'Grace' } },
			},
			{ records: [{ id: 'rc_1', fields: [{ key: 'fd_1', value: 'Grace' }] }] },
		],
		[
			'records.delete',
			undefined,
			{ ...ids, record_id: 'rc_1' },
			{ method: 'DELETE', url: '/databases/db_1/tables/tb_1/records/rc_1' },
			{ ok: true },
		],
	])(
		'%s sends the documented request',
		async (id, response, input, sentOptions, output) => {
			mockRequest.mockResolvedValue(response);
			const [group, name] = id.split('.') as [string, string];
			const endpoints = calls() as unknown as Record<
				string,
				Record<string, (ctx: never, input: unknown) => Promise<unknown>>
			>;
			const call = endpoints[group]?.[name];
			if (!call) throw new Error(`missing ${id}`);
			await expect(call(ctx(), input)).resolves.toEqual(output);
			expect(sent().options).toMatchObject(sentOptions);
		},
	);

	it('rejects an update with nothing to change', async () => {
		await expect(
			calls().databases.update(ctx(), { database_id: 'db_1' }),
		).rejects.toThrow('name is invalid');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('forwards the search offset', async () => {
		mockRequest.mockResolvedValue({ data: [], metadata: { total: 101 } });
		await calls().records.search(ctx(), {
			...ids,
			field_id: 'fd_1',
			query: 'Ada',
			limit: 100,
			offset: 100,
		});
		expect(sent().options?.body).toMatchObject({
			paging: { offset: 100, limit: 100 },
		});
	});

	it('returns full record values', async () => {
		const long = 'x'.repeat(400);
		const fields = Object.fromEntries(
			Array.from({ length: 15 }, (_, index) => [`fd_${index}`, long]),
		);
		mockRequest.mockResolvedValue({ data: { id: 'rc_1', fields } });
		const result = await calls().records.get(ctx(), {
			database_id: 'db_1',
			table_id: 'tb_1',
			record_id: 'rc_1',
		});
		expect(result.records[0]?.fields).toHaveLength(15);
		expect(result.records[0]?.fields[0]?.value).toBe(long);
	});

	it('rejects a malformed response', async () => {
		mockRequest.mockResolvedValue({ data: [null] });
		await expect(calls().databases.list(ctx())).rejects.toThrow(
			'Softr response is invalid',
		);
		mockRequest.mockResolvedValue({ data: 'unexpected' });
		await expect(calls().databases.list(ctx())).rejects.toThrow(
			'Softr response is invalid',
		);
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
