import type { KeyBuilderContext } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import { scrubErrorText, scrubOutput } from './client';
import { rocketadminEndpoints } from './endpoints';
import type {
	RocketadminContext,
	RocketadminPluginOptions,
	rocketadminAuthConfig,
} from './index';
import { rocketadmin } from './index';

const connectionId = 'c_X9a1Pz';
const table = { connectionId, tableName: 'inventory' };
const primaryKey = { id: 27, region: 'us' };
const row = { row: { id: 27, region: 'us', quantity: 9 } };
const connections = {
	connections: [
		{
			connection: {
				id: connectionId,
				title: 'Inventory database',
				type: 'postgres',
			},
			accessLevel: 'edit',
		},
	],
	connectionsCount: 1,
};
const structure = {
	structure: [
		{ column_name: 'quantity', data_type: 'integer', allow_null: false },
	],
	primaryColumns: [{ column_name: 'id' }, { column_name: 'region' }],
};
const key = 'mock-rocket-credential';
function setup() {
	return createCorsair({ plugins: [rocketadmin({ key })] }).rocketadmin.api;
}
type Api = ReturnType<typeof setup>;

const cases: {
	title: string;
	run: (api: Api) => Promise<unknown>;
	method: string;
	path: string;
	body?: unknown;
	response: unknown;
}[] = [
	{
		title: 'connections.list',
		run: (api) => api.connections.list({}),
		method: 'GET',
		path: '/api/connections',
		response: connections,
	},
	{
		title: 'tables.list',
		run: (api) => api.tables.list({ connectionId, hidden: true }),
		method: 'GET',
		path: `/api/connection/tables/v2/${connectionId}?hidden=true`,
		response: {
			tables: [{ table: 'inventory', display_name: null, isView: false }],
			table_categories: [],
		},
	},
	{
		title: 'tables.getStructure',
		run: (api) => api.tables.getStructure(table),
		method: 'GET',
		path: `/api/table/structure/${connectionId}?tableName=inventory`,
		response: structure,
	},
	{
		title: 'tables.getStructure fresh',
		run: (api) => api.tables.getStructure({ ...table, fresh: true }),
		method: 'GET',
		path: `/api/table/structure/no-cache/${connectionId}?tableName=inventory`,
		response: structure,
	},
	{
		title: 'rows.get',
		run: (api) => api.rows.get({ ...table, primaryKey, _uncached: true }),
		method: 'GET',
		path: `/api/table/row/${connectionId}?id=27&region=us&tableName=inventory&_uncached=true`,
		response: row,
	},
	{
		title: 'rows.create',
		run: (api) =>
			api.rows.create({ ...table, values: { quantity: 9, region: 'us' } }),
		method: 'POST',
		path: `/api/table/row/${connectionId}?tableName=inventory`,
		body: { quantity: 9, region: 'us' },
		response: row,
	},
	{
		title: 'rows.update',
		run: (api) =>
			api.rows.update({ ...table, primaryKey, values: { quantity: 9 } }),
		method: 'PUT',
		path: `/api/table/row/${connectionId}?id=27&region=us&tableName=inventory`,
		body: { quantity: 9 },
		response: row,
	},
	{
		title: 'rows.updateMany',
		run: (api) =>
			api.rows.updateMany({
				...table,
				primaryKeys: [primaryKey],
				newValues: { quantity: 9 },
			}),
		method: 'PUT',
		path: `/api/table/rows/update/${connectionId}?tableName=inventory`,
		body: {
			primaryKeys: [{ id: 27, region: 'us' }],
			newValues: { quantity: 9 },
		},
		response: { success: true },
	},
	{
		title: 'rows.delete',
		run: (api) => api.rows.delete({ ...table, primaryKey }),
		method: 'DELETE',
		path: `/api/table/row/${connectionId}?id=27&region=us&tableName=inventory`,
		response: row,
	},
	{
		title: 'rows.deleteMany',
		run: (api) =>
			api.rows.deleteMany({
				...table,
				primaryKeys: [primaryKey, { id: 28, region: 'ca' }],
			}),
		method: 'PUT',
		path: `/api/table/rows/delete/${connectionId}?tableName=inventory`,
		body: [
			{ id: 27, region: 'us' },
			{ id: 28, region: 'ca' },
		],
		response: true,
	},
];

describe('Rocketadmin wire contracts', () => {
	it.each(cases)('$title', async ({ run, method, path, body, response }) => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(response));
		await expect(run(setup())).resolves.toEqual(response);
		const [url, options] = fetcher.mock.calls[0] ?? [];
		expect(String(url)).toBe(`https://app.rocketadmin.com${path}`);
		expect(options?.method).toBe(method);
		expect(new Headers(options?.headers).get('x-api-key')).toBe(key);
		expect(options?.redirect).toBe('error');
		if (body !== undefined)
			expect(JSON.parse(String(options?.body))).toEqual(body);
		else expect(options?.body).toBeUndefined();
	});

	it('pages through a filtered result and sends a documented nested filter by POST', async () => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({
					rows: [row.row],
					pagination: { currentPage: 1, lastPage: 2, perPage: 1, total: 2 },
				}),
			)
			.mockResolvedValueOnce(
				Response.json({
					rows: [{ id: 28, quantity: 11 }],
					pagination: { currentPage: 2, lastPage: 2, perPage: 1, total: 2 },
				}),
			);
		const api = setup();
		const filters = { quantity: { gt: 8, lt: 20 } };
		const args = {
			...table,
			page: 1,
			perPage: 1,
			sort_by: 'quantity',
			sort_order: 'ASC' as const,
			filters,
		};
		const result = await api.rows.list(args);
		expect(result).toHaveProperty('pagination.lastPage', 2);
		const next =
			'pagination' in result ? (result.pagination?.currentPage ?? 0) + 1 : 0;
		await expect(
			api.rows.list({ ...args, page: next }),
		).resolves.toHaveProperty('rows.0.id', 28);
		expect(String(fetcher.mock.calls[0]?.[0])).toBe(
			`https://app.rocketadmin.com/api/table/rows/find/${connectionId}?tableName=inventory&page=1&perPage=1&sort_by=quantity&sort_order=ASC`,
		);
		expect(String(fetcher.mock.calls[1]?.[0])).toContain('page=2');
		expect(fetcher.mock.calls[0]?.[1]?.method).toBe('POST');
		expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual({
			filters: { quantity: { gt: 8, lt: 20 } },
		});
	});

	it('imports a multipart CSV through the documented file field', async () => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ success: true }, { status: 201 }));
		await expect(
			setup().rows.importCsv({
				...table,
				file: { base64: 'aWQscXVhbnRpdHkKMjcsOQo=', filename: 'inventory.csv' },
			}),
		).resolves.toEqual({ success: true });
		const [url, options] = fetcher.mock.calls[0] ?? [];
		expect(String(url)).toBe(
			`https://app.rocketadmin.com/api/table/csv/import/${connectionId}?tableName=inventory`,
		);
		expect(options?.method).toBe('POST');
		const file = (options?.body as FormData).get('file') as File;
		expect(file.type).toBe('text/csv');
		expect(await file.text()).toBe('id,quantity\n27,9\n');
	});

	it('uses saved values before default options for a key, origin, and master password', async () => {
		const plugin = rocketadmin({
			key,
			baseUrl: 'https://dashboard.example.net/console',
			masterPassword: 'mock-default-master',
		});
		const build = plugin.keyBuilder as
			| ((
					ctx: KeyBuilderContext<
						RocketadminPluginOptions,
						typeof rocketadminAuthConfig
					>,
					source: 'endpoint',
			  ) => Promise<string>)
			| undefined;
		if (!build) throw new Error('Missing key builder');
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(structure))
			.mockResolvedValueOnce(Response.json(structure))
			.mockResolvedValueOnce(Response.json(structure));
		for (const [
			index,
			tenantId,
			storedKey,
			origin,
			storedMaster,
			expectedUrl,
		] of [
			[0, 'default', key, null, null, 'https://dashboard.example.net/console'],
			[
				1,
				'named',
				'mock-other-key',
				'https://other.example.net',
				'mock-other-master',
				'https://other.example.net',
			],
			[2, 'default', null, null, null, 'https://dashboard.example.net/console'],
		] as const) {
			const ctx = {
				tenantId,
				options: plugin.options,
				keys: {
					get_api_key: async () => storedKey,
					get_base_url: async () => origin,
					get_master_password: async () => storedMaster,
				},
			} as unknown as RocketadminContext;
			const resolved = await build(
				ctx as unknown as KeyBuilderContext<
					RocketadminPluginOptions,
					typeof rocketadminAuthConfig
				>,
				'endpoint',
			);
			await rocketadminEndpoints.tables.getStructure(
				{ ...ctx, key: resolved },
				table,
			);
			expect(String(fetcher.mock.calls[index]?.[0])).toBe(
				`${expectedUrl}/api/table/structure/${connectionId}?tableName=inventory`,
			);
			const headers = new Headers(fetcher.mock.calls[index]?.[1]?.headers);
			expect(headers.get('x-api-key')).toBe(storedKey ?? key);
			expect(headers.get('masterpwd')).toBe(
				storedMaster ?? 'mock-default-master',
			);
		}
	});

	it('keeps the provider error and redacts a punctuation-only stored master password and blank sent values', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json(
				{
					message: 'No authorization keys found. ***',
					statusCode: 401,
					path: '/connections',
				},
				{ status: 401 },
			),
		);
		const api = createCorsair({
			plugins: [rocketadmin({ key, masterPassword: '***' })],
		}).rocketadmin.api;
		await expect(api.rows.list({ ...table, search: '' })).rejects.toThrow(
			'Rocketadmin API 401: No authorization keys found. [REDACTED]',
		);
	});

	it('blocks incomplete pagination pairs, credential filters, and empty primary-key lists before fetch', async () => {
		const api = setup();
		await expect(api.rows.list({ ...table, page: 4 })).rejects.toThrow(
			'Pass page and perPage together',
		);
		await expect(
			api.rows.list({ ...table, filters: { password: { eq: 'secret' } } }),
		).rejects.toThrow('Credential and reserved column names are excluded');
		await expect(
			api.rows.deleteMany({ ...table, primaryKeys: [] }),
		).rejects.toThrow('primaryKeys');
	});

	it('projects connection credentials and masks echoed tokens on an unexpected accepted write', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({
					connections: [
						{
							...connections.connections[0],
							connection: {
								...connections.connections[0]?.connection,
								token: 'hidden',
								signing_key: 'hidden',
								cert: 'hidden',
							},
						},
					],
					connectionsCount: 1,
				}),
			)
			.mockResolvedValueOnce(
				Response.json(
					{ token: 'hidden', message: 'person@example.net' },
					{ status: 201 },
				),
			);
		const api = setup();
		await expect(api.connections.list({})).resolves.toEqual(connections);
		await expect(
			api.rows.create({ ...table, values: { quantity: 9 } }),
		).resolves.toEqual({
			ok: true,
			status: 201,
			responseVerified: false,
			response: { message: '[REDACTED]' },
		});
	});

	it('reports a long vendor Retry-After without waiting or attempting again', async () => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ message: 'Too Many Requests' },
					{ status: 429, headers: { 'Retry-After': '120' } },
				),
			);
		await expect(setup().connections.list({})).rejects.toMatchObject({
			status: 429,
			retryAfter: 120_000,
		});
		expect(fetcher).toHaveBeenCalledTimes(1);
	});
});

it('bounds oversized error text and preserves unrelated numeric IDs', () => {
	expect(scrubErrorText('A'.repeat(80_000), [])).toBe('[REDACTED]');
	expect(scrubOutput({ echoed: 120304, id: 120305 }, ['120304'])).toEqual({
		echoed: '[REDACTED]',
		id: 120305,
	});
	expect(
		scrubErrorText('Rejected 120304 and !!!', [
			{ value: '120304', secret: true },
			{ value: '!!!', secret: true },
		]),
	).toBe('Rejected [REDACTED] and [REDACTED]');
});

it('rejects oversized inline CSV input before contacting Rocketadmin', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	const base64 = 'QUFB'.repeat(9_000_000);
	await expect(
		setup().rows.importCsv({
			...table,
			file: { base64, filename: 'inventory.csv' },
		}),
	).rejects.toThrow(/limit|large|exceed/i);
	expect(fetcher).not.toHaveBeenCalled();
});
