import { ApiError } from 'corsair/http';
import { createKintoneOperation } from './endpoints';
import type { KintoneContext } from './index';

// Hand-written contract tests: literal methods, URLs, bodies and response
// bodies from Kintone's REST API reference (kintone.dev/en/docs/kintone/rest-api/),
// sent through the real client and core transport with only fetch faked.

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
			headers: { 'content-type': 'application/json' },
		});
	});
}

const TOKEN = 'mBRvt4u9YhZ5L8sxQkGc3XPm2nDwAJfEt6Vqb7Ha';

function ctx(key = TOKEN, domain = 'corsair-test.kintone.com'): KintoneContext {
	return {
		key,
		options: {},
		tenantId: 'acme',
		keys: {
			get_api_key: () => Promise.resolve(key),
			get_domain: () => Promise.resolve(domain),
		},
		db: {},
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		// `unknown` because a test context fills only the fields endpoints read.
	} as unknown as KintoneContext;
}

beforeEach(() => {
	sent = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

it('lists records on the stored domain with the API token and Kintone list encoding', async () => {
	// GET /k/v1/records.json, "Get Records" sample response.
	answer({
		status: 200,
		body: {
			records: [
				{
					$id: { type: '__ID__', value: '2' },
					Title: { type: 'SINGLE_LINE_TEXT', value: 'Renew support contract' },
					Status: { type: 'STATUS', value: 'Open' },
				},
				{
					$id: { type: '__ID__', value: '1' },
					Title: { type: 'SINGLE_LINE_TEXT', value: 'Order laptops' },
					Status: { type: 'STATUS', value: 'Open' },
				},
			],
			totalCount: '2',
		},
	});
	const page = await createKintoneOperation('records.list')(ctx(), {
		app: 12,
		query: 'Status in ("Open") order by $id desc limit 2 offset 0',
		fields: ['$id', 'Title', 'Status'],
		totalCount: 'true',
	});
	expect(sent).toHaveLength(1);
	expect(sent[0]?.method).toBe('GET');
	const url = new URL(String(sent[0]?.url));
	expect(url.origin + url.pathname).toBe(
		'https://corsair-test.kintone.com/k/v1/records.json',
	);
	expect([...url.searchParams]).toEqual([
		['app', '12'],
		['query', 'Status in ("Open") order by $id desc limit 2 offset 0'],
		['fields[0]', '$id'],
		['fields[1]', 'Title'],
		['fields[2]', 'Status'],
		['totalCount', 'true'],
	]);
	expect(sent[0]?.headers['x-cybozu-api-token']).toBe(TOKEN);
	expect(sent[0]?.headers['x-cybozu-authorization']).toBeUndefined();
	expect(page.totalCount).toBe('2');
	expect(page.records).toHaveLength(2);
});

it('pages past 10,000 records with a cursor until next is false', async () => {
	// POST /k/v1/records/cursor.json, then GET until "next": false.
	answer(
		{
			status: 200,
			body: { id: '9a9716fe-1394-4677-a1c7-2199a5d28215', totalCount: '3' },
		},
		{
			status: 200,
			body: {
				records: [
					{ $id: { type: '__ID__', value: '3' } },
					{ $id: { type: '__ID__', value: '2' } },
				],
				next: true,
			},
		},
		{
			status: 200,
			body: { records: [{ $id: { type: '__ID__', value: '1' } }], next: false },
		},
	);
	const cursor = await createKintoneOperation('cursors.create')(ctx(), {
		app: 12,
		fields: ['$id'],
		query: 'order by $id desc',
		size: 2,
	});
	expect(sent[0]?.method).toBe('POST');
	expect(sent[0]?.url).toBe(
		'https://corsair-test.kintone.com/k/v1/records/cursor.json',
	);
	expect(JSON.parse(String(sent[0]?.body))).toEqual({
		app: 12,
		fields: ['$id'],
		query: 'order by $id desc',
		size: 2,
	});
	const ids: string[] = [];
	for (;;) {
		const page = await createKintoneOperation('cursors.getRecords')(ctx(), {
			id: String(cursor.id),
		});
		for (const record of page.records ?? []) {
			ids.push(String((record.$id as { value: string }).value));
		}
		if (!page.next) break;
	}
	expect(ids).toEqual(['3', '2', '1']);
	expect(sent.slice(1).map((call) => call.url)).toEqual([
		'https://corsair-test.kintone.com/k/v1/records/cursor.json?id=9a9716fe-1394-4677-a1c7-2199a5d28215',
		'https://corsair-test.kintone.com/k/v1/records/cursor.json?id=9a9716fe-1394-4677-a1c7-2199a5d28215',
	]);
});

it('adds a record with the exact body Kintone documents', async () => {
	// POST /k/v1/record.json, "Add Record" sample request and response.
	answer({ status: 200, body: { id: '100', revision: '1' } });
	const created = await createKintoneOperation('records.create')(ctx(), {
		app: 12,
		record: {
			Title: { value: 'Renew support contract' },
			Due: { value: '2026-12-31' },
			Owner: { value: [{ code: 'sato' }] },
		},
	});
	expect(sent[0]?.method).toBe('POST');
	expect(sent[0]?.url).toBe(
		'https://corsair-test.kintone.com/k/v1/record.json',
	);
	expect(sent[0]?.headers['content-type']).toBe('application/json');
	expect(JSON.parse(String(sent[0]?.body))).toEqual({
		app: 12,
		record: {
			Title: { value: 'Renew support contract' },
			Due: { value: '2026-12-31' },
			Owner: { value: [{ code: 'sato' }] },
		},
	});
	expect(created).toEqual({ id: '100', revision: '1' });
});

it('deletes records with a JSON body on DELETE, checking revisions', async () => {
	// DELETE /k/v1/records.json takes app, ids and revisions in the body.
	answer({ status: 200, body: {} });
	const result = await createKintoneOperation('records.deleteMany')(ctx(), {
		app: 12,
		ids: [100, 101],
		revisions: [3, -1],
	});
	expect(sent[0]?.method).toBe('DELETE');
	expect(sent[0]?.url).toBe(
		'https://corsair-test.kintone.com/k/v1/records.json',
	);
	expect(JSON.parse(String(sent[0]?.body))).toEqual({
		app: 12,
		ids: [100, 101],
		revisions: [3, -1],
	});
	expect(result).toEqual({});
});

it('sends login:password as X-Cybozu-Authorization and several tokens comma-joined', async () => {
	answer({ status: 200, body: { id: '4', name: 'Sales', isGuest: false } });
	await createKintoneOperation('spaces.get')(ctx('sato:p@ss:word'), { id: 4 });
	expect(sent[0]?.headers['x-cybozu-authorization']).toBe(
		Buffer.from('sato:p@ss:word').toString('base64'),
	);
	expect(sent[0]?.headers['x-cybozu-api-token']).toBeUndefined();
	await createKintoneOperation('spaces.get')(
		ctx(`${TOKEN},Zx9Lk3Qw8Rt2Yp6Mn4Bv7Cd1Fg5Hj0Ks3La8Pe2Ur`),
		{ id: 4 },
	);
	expect(sent[1]?.headers['x-cybozu-api-token']).toBe(
		`${TOKEN},Zx9Lk3Qw8Rt2Yp6Mn4Bv7Cd1Fg5Hj0Ks3La8Pe2Ur`,
	);
});

it('sends a guest space call to /k/guest/<id>/v1/ without a guestSpaceId parameter', async () => {
	answer({
		status: 200,
		body: { id: '4', name: 'Vendor portal', isGuest: true },
	});
	await createKintoneOperation('spaces.get')(ctx(), { id: 4, guestSpaceId: 3 });
	expect(sent[0]?.url).toBe(
		'https://corsair-test.kintone.com/k/guest/3/v1/space.json?id=4',
	);
});

it('keeps the Kintone code, message and field errors without the values sent', async () => {
	// A CB_VA01 validation error as Kintone sends it.
	answer({
		status: 400,
		body: {
			code: 'CB_VA01',
			id: 'k3hGqrZ1xXtYwF0pTzDm',
			message: 'Missing or invalid input.',
			errors: {
				'record.Due.value': {
					messages: ['Invalid date format: Renew support contract'],
				},
			},
		},
	});
	const result = createKintoneOperation('records.create')(ctx(), {
		app: 12,
		record: { Due: { value: 'Renew support contract' } },
	});
	await expect(result).rejects.toBeInstanceOf(ApiError);
	const error = (await result.catch((e: unknown) => e)) as ApiError;
	expect(error.status).toBe(400);
	// Field codes are keys the caller chose, so they are scrubbed like the values.
	expect(error.message).toBe(
		'Kintone 400 CB_VA01: Missing or invalid input. ([REDACTED]#0: Invalid date format: [REDACTED])',
	);
	expect(JSON.stringify(error)).not.toContain(TOKEN);
	expect(error.url).toBe('https://corsair-test.kintone.com/k/v1/record.json');
});

it("sends a named tenant's call to its stored domain, not the factory option", async () => {
	// GET /k/v1/apps.json, "Get Apps" sample response (trimmed).
	answer({ status: 200, body: { apps: [] } });
	const tenant = {
		...ctx(),
		options: { domain: 'factory-default.kintone.com' },
		// `unknown` because a test context fills only the fields endpoints read.
	} as unknown as KintoneContext;
	await createKintoneOperation('apps.list')(tenant, { limit: 1 });
	expect(String(sent[0]?.url)).toBe(
		'https://corsair-test.kintone.com/k/v1/apps.json?limit=1',
	);
});

it('refuses a domain that is not a Kintone host before sending the key', async () => {
	answer({ status: 200, body: {} });
	await expect(
		createKintoneOperation('spaces.get')(ctx(TOKEN, 'kintone.attacker.test'), {
			id: 4,
		}),
	).rejects.toThrow('Kintone hostname');
	expect(sent).toHaveLength(0);
});

it('keeps each of several comma-separated tokens out of an error', async () => {
	const second = 'Zx9Lk3Qw8Rt2Yp6Mn4Bv7Cd1Fg5Hj0Ks3La8Pe2Ur';
	// A GAIA_IA02 answer that quotes one of the tokens sent.
	answer({
		status: 403,
		body: {
			code: 'GAIA_IA02',
			id: 'k3hGqrZ1xXtYwF0pTzDm',
			message: `The specified API token (${second}) does not match the API token generated via the app.`,
		},
	});
	const error = (await createKintoneOperation('records.list')(
		ctx(`${TOKEN}, ${second}`),
		{ app: 12 },
	).catch((e: unknown) => e)) as ApiError;
	expect(error).toBeInstanceOf(ApiError);
	expect(error.status).toBe(403);
	expect(error.message).toContain('GAIA_IA02');
	expect(JSON.stringify(error)).not.toContain(second);
	expect(String(error.message)).not.toContain(second);
});

it('downloads an HTML attachment as a file, like any other type', async () => {
	// files.download is documented as */*: an attachment may be an HTML page.
	const page = '<!DOCTYPE html><html><body><h1>Q3 report</h1></body></html>';
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			async () =>
				new Response(page, {
					status: 200,
					headers: { 'content-type': 'text/html; charset=UTF-8' },
				}),
		)
		.mockImplementationOnce(
			async () =>
				new Response('%PDF-1.7', {
					status: 200,
					headers: { 'content-type': 'application/pdf' },
				}),
		);
	const download = createKintoneOperation('files.download');
	await expect(
		download(ctx(), {
			fileKey: '201202061155587E339F9067544F1A92C743460E3D12B3297',
		}),
	).resolves.toMatchObject({
		contentType: 'text/html',
		byteLength: page.length,
	});
	await expect(
		download(ctx(), {
			fileKey: '201202061155587E339F9067544F1A92C743460E3D12B3298',
		}),
	).resolves.toMatchObject({ contentType: 'application/pdf', byteLength: 8 });
});
