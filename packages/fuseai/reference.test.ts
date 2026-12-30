import { performance } from 'node:perf_hooks';
import { createCorsair } from 'corsair/core';
import { downloadPublicFile } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { fuseai } from './index';
import { errorRedactor } from './privacy';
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
	const [groupName, name] = row.name.split('.');
	// Provider JSON fixtures select their route at runtime. Check the callable
	// endpoint before passing fixture input to its Zod validation.
	const group: unknown = Reflect.get(api(), groupName ?? '');
	if (!group || typeof group !== 'object')
		throw new Error(`Unknown Fuse AI fixture group: ${groupName}`);
	const call: unknown = Reflect.get(group, name ?? '');
	if (typeof call !== 'function')
		throw new Error(`Unknown Fuse AI fixture operation: ${row.name}`);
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
	const result = await call(row.args);
	if (row.status === 204) expect(result).toEqual({ ok: true, status: 204 });
	else if ('download' in row)
		expect(result).toMatchObject({ contentType: 'text/csv' });
	else if ('upload' in row && row.upload)
		expect(result).toEqual({ importId: 'a'.repeat(24), uploaded: true });
	else expect(result).toEqual(row.response);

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
	expect(performance.now() - before).toBeLessThan(1_000);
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

it('redacts a mailbox app password even when it appears inside an error token', () => {
	const scrub = errorRedactor([], { body: { appPassword: 'q9' } });
	expect(scrub('Invalid mailbox token: prefixq9suffix')).toBe(
		'Invalid mailbox token: prefix[REDACTED]suffix',
	);
});

it('fails an import when the presigned URL is unsafe or storage rejects the upload', async () => {
	const body = {
		filename: 'leads.csv',
		contentType: 'text/csv' as const,
		file: {
			base64: 'YSxiCjEsMgo=',
			filename: 'leads.csv',
			contentType: 'text/csv',
		},
	};
	const presign = (uploadUrl: string) =>
		Response.json(
			{
				upload: { importId: 'mock-import', uploadUrl },
			},
			{ status: 201 },
		);
	mockFetch()
		.mockResolvedValueOnce(presign('https://files.example.com/import.csv'))
		.mockResolvedValueOnce(
			presign('https://unit-bucket.s3.us-east-1.amazonaws.com/import.csv'),
		)
		.mockResolvedValueOnce(new Response(null, { status: 403 }));
	await expect(api().imports.uploadLarge({ body })).rejects.toThrow(
		'unexpected import storage URL',
	);
	expect(fetch).toHaveBeenCalledTimes(1);
	await expect(api().imports.uploadLarge({ body })).rejects.toThrow(
		'storage rejected the upload (HTTP 403)',
	);
	expect(fetch).toHaveBeenCalledTimes(3);
});

it('preserves the filename and decodes a CSV served as generic binary', async () => {
	const csv = 'name\n' + 'Example\n'.repeat(125_000);
	mockFetch().mockResolvedValueOnce(
		Response.json({
			exportJob: { downloadUrl: 'https://files.example.com/demo' },
		}),
	);
	jest.mocked(downloadPublicFile).mockResolvedValueOnce({
		url: 'https://files.example.com/demo',
		bytes: new TextEncoder().encode(csv),
		filename: 'notes.csv',
		contentType: 'application/octet-stream',
	});
	const file = await api().exports.download({ jobId: 'a'.repeat(24) });
	expect(file.filename).toBe('notes.csv');
	expect(file.text?.length).toBe(csv.length);
});

it('returns named template fields and omits unrelated credential fields', async () => {
	const signature = 'Regards, the example team';
	const token = '{{first_name}}';
	mockFetch()
		.mockResolvedValueOnce(
			Response.json({
				channel: 'email',
				account: {
					id: 'example',
					signature,
					appPassword: 'unit-credential',
					token: 'unit-credential',
				},
				signature: 'unit-secret',
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				variables: [
					{ name: 'First name', token, access_token: 'unit-credential' },
				],
				token: 'unit-credential',
			}),
		);
	const client = api();
	await expect(
		client.accounts.getSendingAccount({
			channel: 'email',
			accountId: 'example',
		}),
	).resolves.toEqual({
		channel: 'email',
		account: { id: 'example', signature },
	});
	await expect(
		client.campaigns.listCampaignVariables({ campaignId: 'a'.repeat(24) }),
	).resolves.toEqual({
		variables: [{ name: 'First name', token }],
	});
});

it('omits signed URLs from export and attachment metadata reads', async () => {
	const downloadUrl =
		'https://files.example.com/artifact?signature=unit-credential';
	const jobId = 'a'.repeat(24);
	const filename = 'report.pdf';
	mockFetch()
		.mockResolvedValueOnce(
			Response.json({ exportJob: { jobId, status: 'completed', downloadUrl } }),
		)
		.mockResolvedValueOnce(
			Response.json({ attachment: { filename, downloadUrl } }),
		);
	const client = api();
	await expect(client.exports.get({ jobId })).resolves.toEqual({
		exportJob: { jobId, status: 'completed' },
	});
	await expect(
		client.knowledgeHubs.getKnowledgeHubAttachment({
			hubId: 'example',
			noteId: 'example',
		}),
	).resolves.toEqual({ attachment: { filename } });
});

it('keeps import column headers and removes unrelated HTTP headers', async () => {
	const headers = ['Given name', 'Company'];
	mockFetch().mockResolvedValueOnce(
		Response.json({
			import: { headers, suggestedMapping: { 'Given name': 'First Name' } },
			headers: { Authorization: 'unit-credential' },
		}),
	);
	await expect(
		api().imports.create({ body: { importId: 'example-import' } }),
	).resolves.toEqual({
		import: { headers, suggestedMapping: { 'Given name': 'First Name' } },
	});
});

it('saves a company search result without forwarding display-only fields', async () => {
	const company = {
		preferred_name: 'Example',
		domains: ['example.test'],
		location_consensus: { country: 'US' },
	};
	const second = { domains: ['another.example.test'] };
	mockFetch()
		.mockResolvedValueOnce(
			Response.json({
				companies: [
					{ ...company, isSaved: false },
					{
						...second,
						preferred_name: null,
						employee_count_consensus: null,
						isSaved: true,
					},
				],
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				listId: 'example-list',
				companyIds: ['first', 'second'],
			}),
		);
	const client = api();
	const result = await client.companies.searchCompanies({
		body: { query: 'Example companies' },
	});
	if (!('companies' in result) || !result.companies)
		throw new Error('Missing company search results');
	await expect(
		client.companies.saveSelectedCompaniesToList({
			body: {
				companies: result.companies,
				listName: 'Example companies',
			},
		}),
	).resolves.toMatchObject({ companyIds: ['first', 'second'] });
	expect(JSON.parse(String(mockFetch().mock.lastCall?.[1]?.body))).toEqual({
		companies: [company, second],
		listName: 'Example companies',
	});
});
