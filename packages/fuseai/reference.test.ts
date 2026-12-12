import { performance } from 'node:perf_hooks';
import { createCorsair } from 'corsair/core';
import { downloadPublicFile } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { fuseai } from './index';
import { cleanVendorOutput, errorRedactor } from './privacy';
import fixtures from './wire-fixtures.json';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	downloadPublicFile: jest.fn(),
}));

const key = 'unit-fuse-key';
const auth = (credential: string) =>
	`Basic ${Buffer.from(`${credential}:`).toString('base64')}`;
const api = (credential = key) =>
	createCorsair({ plugins: [fuseai({ key: credential })] }).fuseai.api;
const mockFetch = () => jest.mocked(fetch);

it.each(fixtures)('uses the published route for $name', async (row) => {
	const [group, name] = row.name.split('.');
	const bound = api() as unknown as Record<
		string,
		Record<string, (args: unknown) => Promise<unknown>>
	>;
	const call = bound[group!]?.[name!];
	expect(call).toBeDefined();
	mockFetch().mockResolvedValueOnce(
		row.status === 204
			? new Response(null, { status: 204 })
			: Response.json(row.response, { status: row.status }),
	);
	if ('download' in row) {
		jest.mocked(downloadPublicFile).mockResolvedValueOnce({
			url: 'https://files.example.com/demo',
			bytes: Uint8Array.from([1, 2, 3]),
			contentType: 'text/csv',
		});
	}
	if ('upload' in row && row.upload)
		mockFetch().mockResolvedValueOnce(new Response(null, { status: 200 }));
	const result = await call!(row.args);
	if (row.status === 204) expect(result).toEqual({ ok: true, status: 204 });
	else if ('download' in row)
		expect(result).toMatchObject({ contentType: 'text/csv' });
	else if ('upload' in row && row.upload)
		expect(result).toEqual({ importId: 'a'.repeat(24), uploaded: true });
	else expect(result).toEqual(cleanVendorOutput(row.response));

	const [url, request] = mockFetch().mock.calls[0]!;
	const sent = new URL(String(url));
	expect(sent.origin).toBe('https://api.tryfuse.ai');
	expect(sent.pathname).toBe(`/api/v1${row.path}`);
	for (const [name, value] of Object.entries(row.query))
		expect(sent.searchParams.getAll(name)).toEqual(
			Array.isArray(value) ? value : [value],
		);
	expect([...new Set(sent.searchParams.keys())].sort()).toEqual(
		Object.keys(row.query).sort(),
	);
	expect(request?.method).toBe(row.method);
	expect(request?.redirect).toBe('manual');
	const headers = new Headers(request?.headers);
	expect(headers.get('Authorization')).toBe(auth(key));
	expect(headers.get('X-Idempotency-Key')).toBe(
		'idempotencyKey' in row.args ? row.args.idempotencyKey : null,
	);
	if ('upload' in row && row.upload) {
		const [uploadUrl, upload] = mockFetch().mock.calls[1]!;
		expect(new URL(String(uploadUrl)).hostname).toBe(
			'unit-bucket.s3.us-east-1.amazonaws.com',
		);
		expect(upload?.method).toBe('PUT');
		expect(new Headers(upload?.headers).get('Authorization')).toBeNull();
		expect(new Headers(upload?.headers).get('Content-Type')).toBe('text/csv');
		expect(JSON.parse(String(request?.body))).toEqual({
			filename: 'leads.csv',
			contentType: 'text/csv',
		});
	} else if ('multipart' in row && row.multipart) {
		const file = (request?.body as FormData).get('file') as File;
		expect(file.type).toBe('text/csv');
		expect(await file.text()).toBe('a,b\n1,2\n');
	} else if ('body' in row.args) {
		expect(JSON.parse(String(request?.body))).toEqual(row.args.body);
	} else {
		expect(request?.body).toBeUndefined();
	}
});

it('uses approval metadata for external sends, list enrichment, and agent activation', () => {
	const endpoints = fuseai().endpointMeta;
	expect(endpoints?.['messages.sendMessage']?.riskLevel).toBe('destructive');
	expect(endpoints?.['lists.enrichList']?.riskLevel).toBe('destructive');
	expect(endpoints?.['agents.activateAgent']?.riskLevel).toBe('destructive');
});

it.each(['42', '!@#'])(
	'scrubs both API key representations for digit or punctuation only keys',
	async (credential) => {
		const encoded = Buffer.from(`${credential}:`).toString('base64');
		mockFetch().mockResolvedValueOnce(
			Response.json(
				{
					error: {
						code: 'UNAUTHORIZED',
						message: `Rejected ${credential} or ${encoded}`,
					},
				},
				{ status: 401 },
			),
		);
		await expect(api(credential).account.getMe({})).rejects.toThrow(
			'Rejected [REDACTED] or [REDACTED]',
		);
	},
);

it('keeps a numeric output equal to the key and rejects an empty read', async () => {
	mockFetch()
		.mockResolvedValueOnce(Response.json({ user: { counter: 42 } }))
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	await expect(api('42').account.getMe({})).resolves.toEqual({
		user: { counter: 42 },
	});
	await expect(api('42').account.getMe({})).rejects.toThrow(
		'empty response for a read',
	);
});

it('keeps the documented error code, reason and trace ID and does not scrub an empty string', async () => {
	mockFetch().mockResolvedValueOnce(
		Response.json(
			{
				error: {
					code: 'LIST_NOT_FOUND',
					message: 'The requested list was not found.',
					request_id: 'req_example_trace',
				},
			},
			{ status: 404 },
		),
	);
	await expect(api().lists.get({ listId: 'a'.repeat(24) })).rejects.toThrow(
		'(LIST_NOT_FOUND) The requested list was not found. Request ID req_example_trace',
	);
	expect(
		errorRedactor([''], { password: '', name: '' })('Required list name'),
	).toBe('Required list name');
});

it('scans 80,000 characters without an email separator within budget', () => {
	const long = 'a'.repeat(80_000);
	const before = performance.now();
	expect(errorRedactor([], {})(long)).toBe(long);
	expect(performance.now() - before).toBeLessThan(100);
});

it('prefers a stored API key and falls back to a default option', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'fuseai', 'default');
		const app = createCorsair({
			plugins: [fuseai({ key })],
			database: db,
			kek: Buffer.alloc(32, 6).toString('base64'),
		});
		await app.keys.fuseai.issue_new_dek();
		mockFetch().mockImplementation(async () => Response.json({ user: {} }));
		await app.fuseai.api.account.getMe({});
		expect(
			new Headers(mockFetch().mock.lastCall?.[1]?.headers).get('Authorization'),
		).toBe(auth(key));
		await app.fuseai.keys.issue_new_dek();
		await app.fuseai.keys.set_api_key('unit-stored-key');
		await app.fuseai.api.account.getMe({});
		expect(
			new Headers(mockFetch().mock.lastCall?.[1]?.headers).get('Authorization'),
		).toBe(auth('unit-stored-key'));
	} finally {
		cleanup();
	}
});

it('redacts a complete credential before truncating the vendor error text', async () => {
	const credential = 'unit-redaction-boundary-key-1234567890';
	const message = 'a'.repeat(4_065) + ' ' + credential;
	mockFetch().mockResolvedValueOnce(
		Response.json({ error: { message } }, { status: 400 }),
	);
	await expect(api(credential).account.getMe({})).rejects.toThrow('[REDACTED]');
});
