import { ApiError } from 'corsair/http';
import { stackbyEndpointsNested as endpoints } from './endpoints/catalog';
import { getStackbyOutputSchema } from './endpoints/openapi-schema';
import type { StackbyContext } from './index';
import examples from './response-examples.json';

const BASE = 'https://stackby.com/api/v1';
const KEY = 'synthetic-stackby-credential';
const TABLE = { stackId: 'stk123abc', tableId: 'tbl456def' };
const ROW = { ...TABLE, rowId: 'row_abc001' };
const WORKSPACE = { workspaceId: 'ws178057332398207d384' };
const context = { key: KEY } as StackbyContext;

type Expected = { method: string; path: string; body?: unknown };

function queue(
	expected: Expected,
	result: unknown,
	status = 200,
	extraHeaders = {},
) {
	const assertion = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			expect(String(input)).toBe(BASE + expected.path);
			expect(init?.method).toBe(expected.method);
			expect(new Headers(init?.headers).get('api-key')).toBe(KEY);
			expect(init?.redirect).toBe('manual');
			if (expected.body === undefined) expect(init?.body).toBeUndefined();
			else expect(JSON.parse(String(init?.body))).toEqual(expected.body);
			return new Response(
				result === undefined ? null : JSON.stringify(result),
				{
					status,
					headers: { 'Content-Type': 'application/json', ...extraHeaders },
				},
			);
		});
	return assertion;
}

describe('Stackby v1 wire contract', () => {
	it('lists rows, then follows the offset from the first page', async () => {
		queue(
			{ method: 'GET', path: '/rowlist/stk123abc/tbl456def?maxRecord=50' },
			examples['rows.list'],
		);
		const first = await endpoints.rows.list(context, {
			...TABLE,
			maxRecord: 50,
		});
		if (!('offset' in first) || !first.offset)
			throw new Error('Missing next-page cursor');
		expect(first.data?.[0]?.rowId).toBe('row_abc001');
		queue(
			{
				method: 'GET',
				path: '/rowlist/stk123abc/tbl456def?maxRecord=50&offset=row_abc050',
			},
			{ data: [], status: 'ok' },
		);
		await expect(
			endpoints.rows.list(context, {
				...TABLE,
				maxRecord: 50,
				offset: first.offset,
			}),
		).resolves.toEqual({ data: [], status: 'ok' });
	});

	it('encodes row ID arrays and indexed sort parameters', async () => {
		queue(
			{
				method: 'GET',
				path: '/rowlist/stk123abc/tbl456def?viewId=vw_002&rowIds%5B%5D=row_abc001&rowIds%5B%5D=row_abc002&sort%5B0%5D%5Bfield%5D=Status&sort%5B0%5D%5Bdirection%5D=asc&sort%5B1%5D%5Bfield%5D=Revenue&sort%5B1%5D%5Bdirection%5D=desc',
			},
			examples['rows.list'],
		);
		await expect(
			endpoints.rows.list(context, {
				...TABLE,
				rowIds: ['row_abc001', 'row_abc002'],
				sort: [
					{ field: 'Status', direction: 'asc' },
					{ field: 'Revenue', direction: 'desc' },
				],
				viewId: 'vw_002',
			}),
		).resolves.toMatchObject({ status: 'ok' });
	});

	it('retrieves an individual row and the newest entries in a view', async () => {
		queue(
			{ method: 'GET', path: '/row/stk123abc/tbl456def/row_abc001' },
			examples['rows.get'],
		);
		await expect(endpoints.rows.get(context, ROW)).resolves.toMatchObject({
			data: { rowId: 'row_abc001', fields: { Revenue: 125000 } },
		});
		queue(
			{
				method: 'GET',
				path: '/newrows/stqYn5AvM8wJP1pfjw/tbmtIz6IUXZ1ogNJeB/vw1693302001816506de2?maxRecord=1',
			},
			[examples['rows.list'].data[0]],
		);
		await expect(
			endpoints.rows.listRecent(context, {
				stackId: 'stqYn5AvM8wJP1pfjw',
				tableId: 'tbmtIz6IUXZ1ogNJeB',
				viewId: 'vw1693302001816506de2',
				maxRecord: 1,
			}),
		).resolves.toMatchObject([{ rowId: 'row_abc001' }]);
	});

	it('sends row creates, single-cell clearing, and bulk updates', async () => {
		const rows = [
			{ fields: { Name: 'New Company', Status: 'Active', Revenue: 50000 } },
		];
		queue(
			{
				method: 'POST',
				path: '/rowcreate/stk123abc/tbl456def',
				body: { rows },
			},
			examples['rows.createMany'],
			201,
		);
		await expect(
			endpoints.rows.createMany(context, { ...TABLE, rows }),
		).resolves.toMatchObject({
			data: { rows: [{ rowId: 'row_newXYZ' }] },
		});
		queue(
			{
				method: 'PATCH',
				path: '/rowupdate/stk123abc/tbl456def/row_abc001',
				body: { fields: { Status: null, Revenue: 130000 } },
			},
			examples['rows.update'],
		);
		await expect(
			endpoints.rows.update(context, {
				...ROW,
				fields: { Status: null, Revenue: 130000 },
			}),
		).resolves.toMatchObject({ data: { rowId: 'row_abc001' } });
		const records = [
			{ id: 'rw17054017479362efee7', field: { Name: 'New Test Row' } },
		];
		queue(
			{
				method: 'PATCH',
				path: '/rowupdate/stk123abc/tbl456def',
				body: { records },
			},
			undefined,
			204,
		);
		await expect(
			endpoints.rows.updateMany(context, { ...TABLE, records }),
		).resolves.toEqual({ ok: true, status: 204 });
	});

	it('deletes explicit row IDs with the single and bulk routes', async () => {
		queue(
			{ method: 'DELETE', path: '/rowdelete/stk123abc/tbl456def/row_abc001' },
			examples['rows.delete'],
		);
		await expect(endpoints.rows.delete(context, ROW)).resolves.toMatchObject({
			data: { rowId: 'row_abc001', deleted: true },
		});
		queue(
			{
				method: 'DELETE',
				path: '/rowdelete/stk123abc/tbl456def?rowIds%5B%5D=rw15628240845663015b8&rowIds%5B%5D=rw158108273052769fbf5',
			},
			undefined,
			204,
		);
		await expect(
			endpoints.rows.deleteMany(context, {
				...TABLE,
				rowIds: ['rw15628240845663015b8', 'rw158108273052769fbf5'],
			}),
		).resolves.toEqual({ ok: true, status: 204 });
	});

	it('lists, inspects, and creates workspaces', async () => {
		queue(
			{ method: 'GET', path: '/workspaceAct/list?workspaceName=marketing' },
			examples['workspaces.list'],
		);
		await expect(
			endpoints.workspaces.list(context, { workspaceName: 'marketing' }),
		).resolves.toMatchObject({
			data: [{ name: 'Marketing Team' }, { name: 'Marketing Campaigns' }],
		});
		queue(
			{
				method: 'GET',
				path: '/workspaceAct/detail?workspaceId=ws178057332398207d384',
			},
			examples['workspaces.get'],
		);
		await expect(
			endpoints.workspaces.get(context, WORKSPACE),
		).resolves.toMatchObject({ data: { allowedUsersCount: '5' } });
		queue(
			{
				method: 'POST',
				path: '/workspaceAct/create',
				body: { name: 'My New Workspace' },
			},
			examples['workspaces.create'],
		);
		await expect(
			endpoints.workspaces.create(context, { name: 'My New Workspace' }),
		).resolves.toMatchObject({ data: { name: 'My New Workspace' } });
	});

	it('lists, creates, and deletes stacks', async () => {
		queue(
			{ method: 'POST', path: '/stackList', body: WORKSPACE },
			examples['stacks.list'],
		);
		await expect(
			endpoints.stacks.list(context, WORKSPACE),
		).resolves.toMatchObject({ data: [{ stackName: 'Untitled stack' }] });
		const body = {
			name: 'My Stack',
			color: '#4F46E5',
			icon: '📊',
			...WORKSPACE,
			skipDefaultColumns: 'True',
		} as const;
		queue(
			{ method: 'POST', path: '/stack/create', body },
			examples['stacks.create'],
		);
		await expect(endpoints.stacks.create(context, body)).resolves.toMatchObject(
			{ stack: [{ stackName: 'My Stack' }] },
		);
		queue(
			{ method: 'DELETE', path: '/stackDelete/st123abc' },
			examples['stacks.delete'],
		);
		const deleted = await endpoints.stacks.delete(context, {
			stackId: 'st123abc',
		});
		expect(deleted).toHaveProperty('stackId', 'st177943020476875622e');
		expect(deleted).not.toHaveProperty('shareId');
	});

	it('lists, creates, and deletes tables', async () => {
		queue(
			{ method: 'GET', path: '/tableList/stk123abc' },
			examples['tables.list'],
		);
		await expect(
			endpoints.tables.list(context, { stackId: TABLE.stackId }),
		).resolves.toMatchObject([{ name: 'Table 1' }]);
		const body = {
			name: 'Tasks',
			type: 'default',
			data: '',
			copyTableData: false,
			copyTable: false,
		} as const;
		queue(
			{ method: 'POST', path: '/tableCreate/stabc123', body },
			examples['tables.create'],
		);
		await expect(
			endpoints.tables.create(context, { stackId: 'stabc123', ...body }),
		).resolves.toMatchObject({ tableId: 'tbl1779429037404b8e386' });
		queue(
			{
				method: 'DELETE',
				path: '/tableDelete/stkIDmXrWsPZFlErFg/tbl1779429037404b8e386',
			},
			examples['tables.delete'],
		);
		await expect(
			endpoints.tables.delete(context, {
				stackId: 'stkIDmXrWsPZFlErFg',
				tableId: 'tbl1779429037404b8e386',
			}),
		).resolves.toMatchObject({ isVisible: 0 });
	});

	it('lists, creates, and deletes fields and reads saved views', async () => {
		queue(
			{ method: 'GET', path: '/columnsList/stk123abc/tbl456def' },
			examples['fields.list'],
		);
		await expect(endpoints.fields.list(context, TABLE)).resolves.toMatchObject([
			{ type: 'text' },
			{ type: 'multilineText' },
			{ type: 'multipleAttachment' },
		]);
		const body = {
			name: 'Column 1',
			stackId: 'stkIDmXrWsPZFlErFg',
			tableId: 'tb48VYD41baB46wTmQ',
			viewId: 'vw1779101907067c8ece0',
		};
		queue(
			{ method: 'POST', path: '/columnCreate/shortText', body },
			examples['fields.create'],
		);
		await expect(
			endpoints.fields.create(context, { ...body, type: 'shortText' }),
		).resolves.toMatchObject({ columnId: 'cl17794287777385f2bee' });
		const identifiers = {
			tableId: body.tableId,
			viewId: body.viewId,
			columnId: 'cl1779425789893d819d4',
		};
		queue(
			{ method: 'DELETE', path: '/columnDelete/st123abc', body: identifiers },
			examples['fields.delete'],
		);
		await expect(
			endpoints.fields.delete(context, { stackId: 'st123abc', ...identifiers }),
		).resolves.toMatchObject([{ columnId: identifiers.columnId }]);
		queue(
			{ method: 'GET', path: '/viewlist/stk123abc/tbl456def' },
			examples['views.list'],
		);
		await expect(endpoints.views.list(context, TABLE)).resolves.toMatchObject({
			data: {
				views: [
					{ type: 'grid' },
					{ type: 'grid' },
					{ type: 'kanban' },
					{ type: 'gantt' },
				],
			},
		});
	});

	it('uploads a file as a multipart file part and keeps its usable attachment URL', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementationOnce(async (input, init) => {
				expect(String(input)).toBe(
					'https://stackby.com/api/v1/uploadfile/stk123abc/tbl456def',
				);
				expect(init?.method).toBe('POST');
				expect(new Headers(init?.headers).get('api-key')).toBe(KEY);
				expect(init?.body).toBeInstanceOf(FormData);
				const file = (init?.body as FormData).get('file') as File;
				expect(file.name).toBe('document.txt');
				expect(file.type).toBe('text/plain');
				expect(await file.text()).toBe('New Company\n');
				return Response.json(examples['files.upload'], { status: 201 });
			});
		await expect(
			endpoints.files.upload(context, {
				...TABLE,
				file: {
					base64: 'TmV3IENvbXBhbnkK',
					filename: 'document.txt',
					contentType: 'text/plain',
				},
			}),
		).resolves.toMatchObject({
			data: {
				fileId: 'file_xyz789',
				url: 'https://stackby.com/files/stk123abc/file_xyz789/document.pdf',
			},
		});
		expect(fetch).toHaveBeenCalledTimes(1);
	});

	it.each(Object.entries(examples))(
		'parses the provider response for %s',
		(operation, response) => {
			expect(
				getStackbyOutputSchema(operation).safeParse(response).success,
			).toBe(true);
		},
	);
});

describe('Stackby error and validation contract', () => {
	it('retains the row-not-found reason and machine code without the request ID', async () => {
		queue(
			{ method: 'GET', path: '/row/stk123abc/tbl456def/row_abc001' },
			{
				error: {
					code: 'ROW_NOT_FOUND',
					message:
						"Row with ID 'row_abc001' does not exist or has already been deleted.",
				},
			},
			404,
		);
		await expect(endpoints.rows.get(context, ROW)).rejects.toMatchObject({
			status: 404,
			message:
				"Stackby 404: Row with ID '[REDACTED]' does not exist or has already been deleted. (ROW_NOT_FOUND)",
		});
	});

	it('rejects nested unknown keys and an unconfigured option field before fetch', async () => {
		await expect(
			endpoints.rows.createMany(context, {
				...TABLE,
				rows: [{ fields: { Name: 'New Company' }, typo: true }] as never,
			}),
		).rejects.toThrow('rows.0: 1 unknown field');
		await expect(
			endpoints.fields.create(context, {
				...TABLE,
				name: 'Column 1',
				type: 'singleOption',
				viewId: 'vw_002',
			}),
		).rejects.toThrow('Stackby field requires options');
	});

	it('keeps a write successful when its reply is unrecognized, with secrets removed', async () => {
		queue(
			{
				method: 'POST',
				path: '/workspaceAct/create',
				body: { name: 'My New Workspace' },
			},
			[
				{
					id: 'ws178057332398207d384',
					api_key: KEY,
					download: 'https://stackby.com/file?token=private',
				},
			],
			201,
		);
		await expect(
			endpoints.workspaces.create(context, { name: 'My New Workspace' }),
		).resolves.toEqual({
			ok: true,
			status: 201,
			response: [{ id: 'ws178057332398207d384', download: '[REDACTED]' }],
		});
	});

	it('accepts an empty body on a successful read', async () => {
		queue({ method: 'GET', path: '/workspaceAct/list' }, undefined, 200);
		await expect(endpoints.workspaces.list(context, {})).resolves.toEqual({
			ok: true,
			status: 200,
		});
	});

	it('keeps the provider message when credential and ordinary cells both contain empty strings', async () => {
		const fields = { 'API Key': '', Notes: '' };
		queue(
			{
				method: 'PATCH',
				path: '/rowupdate/stk123abc/tbl456def/row_abc001',
				body: { fields },
			},
			{
				error: {
					code: 'INVALID_FIELD_VALUE',
					message: 'Invalid value: "" (empty).',
				},
			},
			422,
		);
		await expect(
			endpoints.rows.update(context, { ...ROW, fields }),
		).rejects.toThrow(
			'Stackby 422: Invalid value: "" (empty). (INVALID_FIELD_VALUE)',
		);
	});

	it('redacts punctuation credentials and contacts while keeping Stackby support text', async () => {
		const fields = { 'API Key': '?!', Notes: 'Stackby support@stackby.com' };
		const fetch = queue(
			{
				method: 'PATCH',
				path: '/rowupdate/stk123abc/tbl456def/row_abc001',
				body: { fields },
			},
			{
				error: {
					code: 'INVALID_FIELD_VALUE',
					message:
						'Value ?! rejected. Stackby support@stackby.com. Owner admin@acme.com, +14155550100.',
				},
			},
			422,
		);
		await expect(
			endpoints.rows.update(context, { ...ROW, fields }),
		).rejects.toThrow(
			'Value [REDACTED] rejected. [REDACTED]support@stackby.com. Owner [REDACTED], [REDACTED].',
		);
		expect(fetch).toHaveBeenCalledTimes(1);
	});

	it('retains the rate-limit reset and refuses a wait over the budget', async () => {
		const reset = Math.trunc(Date.now() / 1000) + 90;
		const fetch = queue(
			{ method: 'GET', path: '/workspaceAct/list' },
			{
				error: { code: 'RATE_LIMIT_EXCEEDED', message: 'Rate limit exceeded' },
			},
			429,
			{ 'Retry-After': '90', 'X-RateLimit-Reset': String(reset) },
		);
		const result = await endpoints.workspaces
			.list(context, {})
			.catch((error: unknown) => error);
		expect(result).toBeInstanceOf(ApiError);
		expect(result).toMatchObject({
			retryAfter: 90000,
			rateLimitReset: reset * 1000,
			status: 429,
		});
		expect(fetch).toHaveBeenCalledTimes(1);
	});

	it('retries a 429 when the documented Retry-After fits the budget', async () => {
		const target = { method: 'GET', path: '/workspaceAct/list' };
		const fetch = queue(
			target,
			{ error: { message: 'Rate limit exceeded' } },
			429,
			{ 'Retry-After': '0' },
		);
		queue(target, examples['workspaces.list']);
		await expect(endpoints.workspaces.list(context, {})).resolves.toMatchObject(
			{ data: expect.any(Array) },
		);
		expect(fetch).toHaveBeenCalledTimes(2);
	});
});

it('redacts a numeric PIN in error text and structured diagnostics', async () => {
	const fields = { PIN: 862451, Revenue: 130000 };
	queue(
		{
			method: 'PATCH',
			path: '/rowupdate/stk123abc/tbl456def/row_abc001',
			body: { fields },
		},
		{
			error: {
				code: 'INVALID_FIELD_VALUE',
				message: 'Invalid PIN 862451. Revenue must be under 130000.',
			},
			diagnostics: { submitted: 862451 },
		},
		422,
	);
	await expect(
		endpoints.rows.update(context, { ...ROW, fields }),
	).rejects.toMatchObject({
		message:
			'Stackby 422: Invalid PIN [REDACTED]. Revenue must be under 130000. (INVALID_FIELD_VALUE)',
		body: { diagnostics: { submitted: '[REDACTED]' } },
	});
});
