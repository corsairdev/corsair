import { ApiError } from 'corsair/http';
import { createSmartsheetOperation } from './endpoints';
import type { SmartsheetContext } from './index';

// Hand-written contract tests: literal methods, URLs, bodies and response
// bodies from Smartsheet's reference pages
// (developers.smartsheet.com/api/smartsheet/openapi), sent through the real
// client and core transport with only fetch faked.

type Sent = {
	url: string;
	method: string;
	headers: Record<string, string>;
	body: string | undefined;
};

let sent: Sent[] = [];

function answer(
	...replies: Array<{
		status: number;
		// `unknown` because each reply is a literal JSON body from the docs.
		body: unknown;
		headers?: Record<string, string>;
	}>
) {
	let i = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		sent.push({
			url: String(input),
			method: init?.method ?? 'GET',
			headers,
			body: typeof init?.body === 'string' ? init.body : undefined,
		});
		const reply = replies[Math.min(i++, replies.length - 1)];
		return new Response(JSON.stringify(reply?.body), {
			status: reply?.status ?? 200,
			headers: { 'content-type': 'application/json', ...reply?.headers },
		});
	});
}

function ctx(
	options: Record<string, string> = {},
	tenantId?: string,
	storedRegion?: string,
): SmartsheetContext {
	return {
		key: 'ss-token-123',
		options,
		...(tenantId ? { tenantId } : {}),
		keys: {
			get_api_key: () => Promise.resolve('ss-token-123'),
			get_region: () => Promise.resolve(storedRegion ?? null),
		},
		db: {},
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		// `unknown` because a test context fills only the fields endpoints read.
	} as unknown as SmartsheetContext;
}

beforeEach(() => {
	sent = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

it('lists sheets with the Bearer token and follows page numbers', async () => {
	// GET /sheets, "List sheets" response example.
	answer(
		{
			status: 200,
			body: {
				pageNumber: 1,
				pageSize: 1,
				totalPages: 2,
				totalCount: 2,
				data: [
					{
						id: 6141831453927300,
						name: 'My first sheet',
						accessLevel: 'OWNER',
						permalink:
							'https://app.smartsheet.com/b/home?lx=8enlO7GkdYSz-cHHVus33A',
						createdAt: '2023-09-25T17:38:02Z',
						modifiedAt: '2023-09-25T17:38:09Z',
					},
				],
			},
		},
		{
			status: 200,
			body: {
				pageNumber: 2,
				pageSize: 1,
				totalPages: 2,
				totalCount: 2,
				data: [
					{ id: 4583173393803140, name: 'Q3 plan', accessLevel: 'EDITOR' },
				],
			},
		},
	);
	const list = createSmartsheetOperation('sheets.list');
	const first = await list(ctx(), { page: 1, pageSize: 1 });
	expect(sent[0]?.method).toBe('GET');
	expect(sent[0]?.url).toBe(
		'https://api.smartsheet.com/2.0/sheets?page=1&pageSize=1',
	);
	expect(sent[0]?.headers.authorization).toBe('Bearer ss-token-123');
	expect(first.totalPages).toBe(2);
	expect(first.data?.[0]?.name).toBe('My first sheet');

	const next = await list(ctx(), {
		page: (first.pageNumber ?? 0) + 1,
		pageSize: 1,
	});
	expect(sent[1]?.url).toBe(
		'https://api.smartsheet.com/2.0/sheets?page=2&pageSize=1',
	);
	expect(next.data?.[0]?.id).toBe(4583173393803140);
});

it('adds a row with the exact JSON array body', async () => {
	// POST /sheets/{sheetId}/rows, "Add rows" request and response examples.
	answer({
		status: 200,
		body: {
			message: 'SUCCESS',
			resultCode: 0,
			version: 7,
			result: [
				{
					id: 7670198317672324,
					sheetId: 4583173393803140,
					rowNumber: 1,
					expanded: true,
					createdAt: '2026-04-09T10:00:00Z',
					modifiedAt: '2026-04-09T10:00:00Z',
					cells: [
						{
							columnId: 7960873114331012,
							value: 'In progress',
							displayValue: 'In progress',
						},
					],
				},
			],
		},
	});
	const result = await createSmartsheetOperation('rows.add')(ctx(), {
		sheetId: 4583173393803140,
		body: [
			{
				toBottom: true,
				cells: [{ columnId: 7960873114331012, value: 'In progress' }],
			},
		],
	});
	expect(sent[0]?.method).toBe('POST');
	expect(sent[0]?.url).toBe(
		'https://api.smartsheet.com/2.0/sheets/4583173393803140/rows',
	);
	expect(sent[0]?.headers['content-type']).toBe('application/json');
	expect(JSON.parse(sent[0]?.body ?? 'null')).toEqual([
		{
			toBottom: true,
			cells: [{ columnId: 7960873114331012, value: 'In progress' }],
		},
	]);
	expect(result.result?.[0]?.id).toBe(7670198317672324);
});

it('deletes rows by id list with the documented query', async () => {
	// DELETE /sheets/{sheetId}/rows?ids=...&ignoreRowsNotFound=true
	answer({
		status: 200,
		body: {
			message: 'SUCCESS',
			resultCode: 0,
			result: [207098194749316, 2361756178769796],
		},
	});
	const result = await createSmartsheetOperation('rows.deleteMany')(ctx(), {
		sheetId: '4583173393803140',
		ids: '207098194749316,2361756178769796',
		ignoreRowsNotFound: true,
	});
	expect(sent[0]?.method).toBe('DELETE');
	expect(sent[0]?.url).toBe(
		'https://api.smartsheet.com/2.0/sheets/4583173393803140/rows?ids=207098194749316%2C2361756178769796&ignoreRowsNotFound=true',
	);
	expect(sent[0]?.body).toBeUndefined();
	expect(result.result).toEqual([207098194749316, 2361756178769796]);
});

it('keeps Smartsheet error message and errorCode on a 404', async () => {
	// Error object: { errorCode, message, refId } (Error Code List: 1006 Not Found).
	answer({
		status: 404,
		body: { errorCode: 1006, message: 'Not Found', refId: '1ab2c3d4e5f6' },
	});
	const error = await createSmartsheetOperation('sheets.get')(ctx(), {
		sheetId: 4583173393803140,
	}).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(ApiError);
	expect((error as ApiError).status).toBe(404);
	expect((error as ApiError).message).toBe(
		'Smartsheet 404: Not Found (errorCode 1006)',
	);
	// The path id the call sent stays out of the error.
	expect(JSON.stringify((error as ApiError).body)).not.toContain(
		'4583173393803140',
	);
});

it('returns a rate-limited call at once with the documented wait', async () => {
	// Smartsheet's 429: errorCode 4003 "Rate limit exceeded.", no Retry-After.
	answer({
		status: 429,
		body: { errorCode: 4003, message: 'Rate limit exceeded.' },
	});
	const error = await createSmartsheetOperation('users.getMe')(ctx(), {}).catch(
		(e: unknown) => e,
	);
	expect((error as ApiError).status).toBe(429);
	expect((error as ApiError).message).toBe(
		'Smartsheet 429: Rate limit exceeded. (errorCode 4003) Smartsheet allows 300 requests per minute per API token (30 for attachments and cell history); wait at least 60 seconds before retrying.',
	);
	// Retrying inside the same minute would only spend more of the limit.
	expect(sent).toHaveLength(1);
});

it('sends EU and AU accounts to their own region', async () => {
	answer({
		status: 200,
		body: { id: 48569348493401200, email: 'jane@example.com' },
	});
	await createSmartsheetOperation('users.getMe')(ctx({ region: 'eu' }), {});
	expect(sent[0]?.url).toBe('https://api.smartsheet.eu/2.0/users/me');
	// A non-default tenant ignores the plugin option and uses its stored region.
	await createSmartsheetOperation('users.getMe')(
		ctx({ region: 'eu' }, 'acme', 'au'),
		{},
	);
	expect(sent[1]?.url).toBe('https://api.smartsheet.au/2.0/users/me');
});

it('uploads an attachment with its name in Content-Disposition', async () => {
	// POST /sheets/{sheetId}/attachments with the file as the body.
	answer({
		status: 200,
		body: {
			message: 'SUCCESS',
			resultCode: 0,
			result: {
				id: 4583173393803140,
				name: 'q3-budget.csv',
				attachmentType: 'FILE',
				mimeType: 'text/csv',
				sizeInKb: 1,
			},
		},
	});
	const result = await createSmartsheetOperation('attachments.attachToSheet')(
		ctx(),
		{
			sheetId: 4583173393803140,
			file: {
				base64: 'TmFtZSxTdGF0dXMKQnVkZ2V0LERvbmUK',
				filename: 'q3 budget.csv',
				contentType: 'text/csv',
			},
		},
	);
	expect(sent[0]?.url).toBe(
		'https://api.smartsheet.com/2.0/sheets/4583173393803140/attachments',
	);
	expect(sent[0]?.headers['content-type']).toBe('text/csv');
	expect(sent[0]?.headers['content-disposition']).toBe(
		'attachment; filename="q3%20budget.csv"',
	);
	expect(result.result?.name).toBe('q3-budget.csv');
});
