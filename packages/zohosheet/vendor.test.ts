import { createCorsair } from 'corsair';
import { errorHandlers } from './error-handlers';
import { zohosheet } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const api = () =>
	createCorsair({ plugins: [zohosheet({ key: 'fixture-access-token' })] })
		.zohosheet.api;
const id = 'aaaaabbbbbccccdddddeeeee';

afterEach(() => jest.restoreAllMocks());

test('advances the workbook start index using resource_end_index', async () => {
	const firstPage = {
		workbooks: [{ workbook_name: 'Test workbook', resource_id: id }],
		method: 'workbook.list',
		resource_start_index: 345,
		resource_end_index: 346,
		resource_count: 390,
		status: 'success',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(firstPage))
		.mockResolvedValueOnce(
			Response.json({
				...firstPage,
				workbooks: [],
				resource_start_index: 347,
				resource_end_index: 348,
			}),
		);
	const page = await api().workbooks.list({ start_index: 345, count: 2 });
	expect(page).toEqual(firstPage);
	await api().workbooks.list({
		start_index: (page.resource_end_index ?? 0) + 1,
		count: 2,
	});
	expect(
		fetch.mock.calls.map(([url, request]) => [url, request?.method]),
	).toEqual([
		[
			'https://sheet.zoho.com/api/v2/workbooks?method=workbook.list&start_index=345&count=2',
			'GET',
		],
		[
			'https://sheet.zoho.com/api/v2/workbooks?method=workbook.list&start_index=347&count=2',
			'GET',
		],
	]);
});

test('maps a documented missing-workbook error from an HTTP 200 response', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json({
			error_code: 2862,
			error_message: 'No such workbook',
			status: 'failure',
		}),
	);
	const error = await api()
		.worksheets.list({ resource_id: id })
		.catch((reason: Error) => reason);
	expect(error).toMatchObject({
		status: 404,
		message: expect.stringContaining('No such workbook'),
	});
	expect(
		error instanceof Error && errorHandlers.NOT_FOUND_ERROR.match(error),
	).toBe(true);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://sheet.zoho.com/api/v2/aaaaabbbbbccccdddddeeeee?method=worksheet.list',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('GET');
});

test('creates a workbook with the vendor URL-encoded form', async () => {
	const result = {
		status: 'success',
		method: 'workbook.create',
		resource_id: id,
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result));
	await expect(
		api().workbooks.create({ workbook_name: 'Quarterly budget' }),
	).resolves.toEqual(result);
	expect(fetch.mock.calls[0]?.[0]).toBe('https://sheet.zoho.com/api/v2/create');
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('POST');
	expect(new URLSearchParams(String(fetch.mock.calls[0]?.[1]?.body))).toEqual(
		new URLSearchParams(
			'method=workbook.create&workbook_name=Quarterly+budget',
		),
	);
});

test('selects the permanent delete method and encodes the workbook IDs', async () => {
	const result = { status: 'success', method: 'workbook.delete' };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result));
	await expect(
		api().workbooks.deleteMany({ resource_ids: [id] }),
	).resolves.toEqual(result);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://sheet.zoho.com/api/v2/delete?method=workbook.delete',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('POST');
	expect(
		new URLSearchParams(String(fetch.mock.calls[0]?.[1]?.body)).get(
			'resource_ids',
		),
	).toBe('["aaaaabbbbbccccdddddeeeee"]');
});

test('uses the EU token endpoint and the Sheet authorization header', async () => {
	const plugin = zohosheet({ key: 'fixture-access-token', region: 'eu' });
	expect(plugin.oauthConfig?.tokenUrl).toBe(
		'https://accounts.zoho.eu/oauth/v2/token',
	);
	expect(plugin.oauthConfig?.authParams).toMatchObject({
		access_type: 'offline',
	});
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ status: 'success', workbooks: [] }));
	await createCorsair({ plugins: [plugin] }).zohosheet.api.workbooks.list({});
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://sheet.zoho.eu/api/v2/workbooks?method=workbook.list',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('GET');
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Zoho-oauthtoken fixture-access-token');
});

test('encodes pivot filters as one JSON parameter', async () => {
	const pairs = [
		{ field: 'Region', item: 'East' },
		{ field: 'Product', item: 'Laptop' },
	];
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ status: 'success' }));
	await api().pivotTables.getPivotData({
		resource_id: id,
		pivot_name: 'PivotTable1',
		data_field: 'Sum of Sales',
		field_item_pairs: pairs,
	});
	const url = new URL(String(fetch.mock.calls[0]?.[0]));
	expect(url.searchParams.getAll('field_item_pairs')).toEqual([
		JSON.stringify(pairs),
	]);
});

test('encodes PDF settings as one JSON parameter', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			new Response('%PDF', { headers: { 'content-type': 'application/pdf' } }),
		);
	await api().workbooks.download({
		resource_id: id,
		format: 'pdf',
		page_settings: { orientation: 1 },
	});
	const url = new URL(String(fetch.mock.calls[0]?.[0]));
	expect(url.searchParams.getAll('page_settings')).toEqual([
		'{"orientation":1}',
	]);
});

test('uploads images under their named multipart keys', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ status: 'success' }));
	const image_json = [
		{
			row: 1,
			column: 1,
			worksheet_name: 'Expenses',
			image_file_name: 'logo.png',
		},
		{
			row: 2,
			column: 1,
			worksheet_name: 'Expenses',
			image_id: 'saved-image-id',
		},
	];
	await api().workbooks.images.insert({
		resource_id: id,
		image_json,
		imagefiles: [
			{ filename: 'local.png', contentType: 'image/png', base64: 'aW1hZ2U=' },
		],
	});
	const request = fetch.mock.calls[0]?.[1];
	expect(request?.method).toBe('POST');
	const form = request?.body as FormData;
	expect(JSON.parse(String(form.get('image_json')))).toEqual(image_json);
	expect((form.get('logo.png') as File)?.name).toBe('logo.png');
	expect(form.get('imagefiles')).toBeNull();
	expect(form.get('saved-image-id')).toBeNull();
});
