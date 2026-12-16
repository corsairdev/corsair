import { createCorsair } from 'corsair/core';
import { ApiError, downloadPublicFile } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { zendesksellErrorMessage } from './client';
import { zendesksellEndpointsNested } from './endpoints/catalog';
import { getZendeskSellOutputSchema } from './endpoints/openapi-schema';
import type { ZendeskSellContext } from './index';
import { zendesksell } from './index';
import fixtures from './reference-fixtures.json';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	downloadPublicFile: jest.fn(),
}));

const key = 'unit-sell-access';
const ctx = { key, options: {} } as ZendeskSellContext;

function endpoint(id: string) {
	let node: unknown = zendesksellEndpointsNested;
	for (const part of id.split('.'))
		node = (node as Record<string, unknown>)[part];
	if (typeof node !== 'function') throw new Error('No endpoint ' + id);
	return node as (
		context: ZendeskSellContext,
		args: unknown,
	) => Promise<unknown>;
}

function response(
	body: unknown,
	status = 200,
	headers?: Record<string, string>,
) {
	return new Response(body === null ? null : JSON.stringify(body), {
		status,
		headers,
	});
}

describe('Zendesk Sell reference contracts', () => {
	it.each(fixtures)(
		'$id uses the published method, route, and request envelope',
		async (testCase) => {
			const [status, body] = testCase.response[0] ?? [];
			const fetchMock = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(response(body, Number(status)));
			const result = await endpoint(testCase.id)(ctx, testCase.args);
			expect(fetchMock).toHaveBeenCalledTimes(1);
			const [url, init] = fetchMock.mock.calls[0] ?? [];
			expect(url).toBe(testCase.url);
			expect(init?.method).toBe(testCase.method);
			expect(new Headers(init?.headers).get('authorization')).toBe(
				'Bearer ' + key,
			);
			expect(
				init?.body === undefined ? undefined : JSON.parse(String(init.body)),
			).toEqual(
				testCase.args.data === undefined
					? undefined
					: { data: testCase.args.data },
			);
			if (body === null) expect(result).toEqual({ ok: true, status });
			else
				expect(
					getZendeskSellOutputSchema(testCase.id).safeParse(result).success,
				).toBe(true);
		},
	);

	it.each(fixtures)(
		'$id accepts its documented success payloads',
		({ id, response: examples }) => {
			expect(examples.length).toBeGreaterThan(0);
			for (const [, body] of examples) {
				if (body !== null)
					expect(getZendeskSellOutputSchema(id).safeParse(body).success).toBe(
						true,
					);
			}
		},
	);
});

function api() {
	return createCorsair({ plugins: [zendesksell({ key })] }).zendesksell.api;
}

function vendorError(message: string, code: string, details?: string) {
	return {
		errors: [
			{
				error: {
					resource: 'Contact',
					field: '/data/last_name',
					code,
					message,
					details,
				},
			},
		],
		meta: { type: 'errors', http_status: '422 Unprocessable Entity' },
	};
}

it('follows page numbers and keeps the documented pagination links', async () => {
	const list = api().leads.list;
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response({
				items: [{ data: { id: 1 } }],
				meta: {
					type: 'collection',
					links: {
						next: 'https://api.getbase.com/v2/leads?page=2&per_page=25',
					},
				},
			}),
		)
		.mockResolvedValueOnce(
			response({
				items: [{ data: { id: 2 } }],
				meta: { type: 'collection', links: {} },
			}),
		);
	const first = await list({ page: 1, per_page: 25 });
	expect(first).toHaveProperty(
		'meta.links.next',
		'https://api.getbase.com/v2/leads?page=2&per_page=25',
	);
	const second = await list({ page: 2, per_page: 25 });
	expect(second).toHaveProperty('items.0.data.id', 2);
	expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([
		'https://api.getbase.com/v2/leads?page=1&per_page=25',
		'https://api.getbase.com/v2/leads?page=2&per_page=25',
	]);
});

it('uses the bearer token and sends the required data wrapper on a create', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response(
				{ data: { id: 1, last_name: 'Johnson' }, meta: { type: 'lead' } },
				201,
			),
		);
	await api().leads.create({
		data: { first_name: 'Mark', last_name: 'Johnson' },
	});
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe('https://api.getbase.com/v2/leads');
	expect(init?.method).toBe('POST');
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		data: { first_name: 'Mark', last_name: 'Johnson' },
	});
});

it('deletes one note and handles 204', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(null, 204));
	await expect(api().notes.delete({ id: 1 })).resolves.toEqual({
		ok: true,
		status: 204,
	});
	expect(fetchMock.mock.calls[0]?.[0]).toBe(
		'https://api.getbase.com/v2/notes/1',
	);
	expect(fetchMock.mock.calls[0]?.[1]?.method).toBe('DELETE');
});

it('keeps the documented validation field, message, details, and code', async () => {
	const detail =
		"The attribute '/data/last_name' can't be blank (neither null nor empty).";
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response(vendorError("attribute can't be blank", 'blank', detail), 422),
		);
	await expect(
		endpoint('contacts.update')(ctx, { id: 1, data: { last_name: '' } }),
	).rejects.toThrow(
		"ZendeskSell 422: Contact /data/last_name attribute can't be blank " +
			detail +
			' (blank)',
	);
});

it.each(['', ' '])(
	'leaves error punctuation alone with a blank identifier and name (%j)',
	async (text) => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				response(vendorError('Invalid value: "" (empty).', 'blank'), 422),
			);
		await expect(
			endpoint('calls.update')(ctx, {
				id: 1,
				data: { external_id: text, summary: text },
			}),
		).rejects.toThrow(
			'ZendeskSell 422: Contact /data/last_name Invalid value: "" (empty). (blank)',
		);
	},
);

it('preserves enum vocabulary and removes unrelated contact data from errors', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response(
				vendorError(
					'Allowed: lead, contact. Ask erin@example.org at (415) 555-0100.',
					'incorrect_value',
				),
				422,
			),
		);
	await expect(
		endpoint('calls.create')(ctx, {
			data: { phone_number: '', resource_type: 'lead', resource_id: 7 },
		}),
	).rejects.toThrow(
		'ZendeskSell 422: Contact /data/last_name Allowed: lead, contact. Ask [REDACTED] at [REDACTED]. (incorrect_value)',
	);
});

it('returns a long quota refusal once and keeps the retry hint', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response(
			{
				errors: [
					{
						error: {
							code: 'rate_limit_exceeded',
							message: 'The api rate limit was exceeded.',
						},
					},
				],
			},
			429,
			{ 'Retry-After': '3600' },
		),
	);
	await expect(endpoint('account.get')(ctx, {})).rejects.toMatchObject({
		status: 429,
		retryAfter: 3_600_000,
		message:
			'ZendeskSell 429: The api rate limit was exceeded. (rate_limit_exceeded)',
	});
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('reports errors returned by the OAuth server', () => {
	expect(
		zendesksellErrorMessage(400, 'Bad Request', {
			error: 'invalid_grant',
			error_description: 'Authorization code expired',
		}),
	).toBe('ZendeskSell 400: Authorization code expired (invalid_grant)');
});

it('rejects unknown nested fields before sending a write', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	await expect(
		endpoint('leads.create')(ctx, {
			data: { last_name: 'Johnson', ownerID: 2 },
		}),
	).rejects.toThrow(/data.*unknown field/);
	expect(fetchMock).not.toHaveBeenCalled();
});

it('rejects an empty 200 read and acknowledges an empty 201 write', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(null))
		.mockResolvedValueOnce(response(null, 201));
	await expect(endpoint('leads.list')(ctx, {})).rejects.toThrow(
		'no readable response',
	);
	await expect(
		endpoint('leads.create')(ctx, { data: { last_name: 'Johnson' } }),
	).resolves.toEqual({ ok: true, status: 201 });
});

it('masks credentials even when the write returns an unexpected body', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response(
			[
				{
					accessToken: 'hidden-token',
					download_url: 'https://storage.example.org/x?Signature=hidden',
					id: 1,
				},
			],
			201,
		),
	);
	await expect(
		endpoint('leads.create')(ctx, { data: { last_name: 'Johnson' } }),
	).resolves.toEqual({ ok: true, status: 201, raw: [{ id: 1 }] });
});

it('makes exactly one attempt when a write returns a 500', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response(
			{
				errors: [
					{
						error: { code: 'server_error', message: 'Server is unavailable' },
					},
				],
			},
			500,
		),
	);
	const error = await api()
		.leads.create({ data: { last_name: 'Johnson' } })
		.catch((err: unknown) => err);
	expect(error).toBeInstanceOf(ApiError);
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('downloads call audio using the documented authenticated route', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(new Uint8Array([73, 68, 51]), {
			headers: { 'Content-Type': 'audio/mpeg' },
		}),
	);
	await expect(
		endpoint('calls.downloadRecording')(ctx, { id: 140173744 }),
	).resolves.toMatchObject({
		filename: 'recording.mp3',
		contentType: 'audio/mpeg',
		byteLength: 3,
	});
	expect(fetchMock.mock.calls[0]?.[0]).toBe(
		'https://api.getbase.com/v2/calls/140173744/recording.mp3',
	);
	expect(
		new Headers(fetchMock.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Bearer ' + key);
});

it('looks up a new document link, fetches the contents, and keeps the signed URL out of the result', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	const download = jest.mocked(downloadPublicFile);
	const href =
		'https://s3.amazonaws.com/uploads.futuresimple.com/file.pdf?AWSAccessKeyId=XXX&Expires=1525786253&Signature=ZZZ';
	fetchMock.mockResolvedValueOnce(
		response({
			data: { id: 1, name: 'My Fancy File.pdf', download_url: href },
		}),
	);
	download.mockResolvedValueOnce({
		url: href,
		bytes: new Uint8Array([37, 80, 68, 70]),
		contentType: 'application/pdf',
	});
	const result = await endpoint('documents.download')(ctx, { document_id: 1 });
	expect(fetchMock.mock.calls[0]?.[0]).toBe(
		'https://api.getbase.com/v2/documents/1',
	);
	expect(download).toHaveBeenCalledWith(href);
	expect(result).toMatchObject({
		filename: 'My Fancy File.pdf',
		byteLength: 4,
	});
	expect(JSON.stringify(result)).not.toContain('Signature');
});

it('returns document metadata without its AWS download credentials', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response({
			data: {
				id: 1,
				name: 'My Fancy File.pdf',
				download_url: 'https://s3.amazonaws.com/file.pdf?AWSAccessKeyId=XXX',
				mirror: 'https://s3.amazonaws.com/file.pdf?Signature=ZZZ',
			},
		}),
	);
	await expect(endpoint('documents.get')(ctx, { id: 1 })).resolves.toEqual({
		data: { id: 1, name: 'My Fancy File.pdf', mirror: '[REDACTED]' },
	});
});

it('rejects an upsert without a matching filter', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	await expect(
		endpoint('leads.upsert')(ctx, {
			inclusive: true,
			custom_fields: {},
			data: { last_name: 'Johnson' },
		}),
	).rejects.toThrow(/requires at least one matching filter/);
	expect(fetchMock).not.toHaveBeenCalled();
});

it.each(['contacts.list', 'leads.list', 'deals.list'])(
	'encodes %s custom field queries with bracket keys',
	async (id) => {
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response({ items: [] }));
		await endpoint(id)(ctx, { custom_fields: { external_id: 'SKU01' } });
		expect(
			new URL(String(mock.mock.calls[0]?.[0])).searchParams.get(
				'custom_fields[external_id]',
			),
		).toBe('SKU01');
	},
);

it('preserves the status and retry delay when an error response body fails', async () => {
	const body = new ReadableStream({
		start(controller) {
			controller.error(new Error('stream failed'));
		},
	});
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(body, { status: 429, headers: { 'Retry-After': '9' } }),
		);
	await expect(endpoint('contacts.list')(ctx, {})).rejects.toMatchObject({
		status: 429,
		retryAfter: 9000,
	});
});

it('uses the inline key for an empty default account and prefers its stored key', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'zendesksell', 'default');
		const corsair = createCorsair({
			plugins: [
				zendesksell({
					key: 'mock-inline',
					baseUrl: 'https://override.example.com',
				}),
			],
			database: db.db,
			kek: Buffer.alloc(32, 51).toString('base64'),
		});
		await corsair.keys.zendesksell.issue_new_dek();
		const account = corsair.zendesksell;
		await account.keys.issue_new_dek();

		expect(await account.keys.get_api_key()).toBeNull();
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json({ items: [] }));
		await account.api.leads.list({});
		await account.keys.set_api_key('mock-stored');
		await account.api.leads.list({});
		expect(
			mock.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('authorization'),
			),
		).toEqual(['Bearer mock-inline', 'Bearer mock-stored']);
		expect(
			mock.mock.calls
				.map(([url]) => new URL(String(url)))
				.map((url) => url.origin),
		).toEqual(['https://override.example.com', 'https://override.example.com']);
	} finally {
		db.cleanup();
	}
});

it.each(['Welcome offer', 1])(
	'sends the sequence name substring %s',
	async (name) => {
		const corsair = createCorsair({
			plugins: [zendesksell({ key: 'mock-access' })],
		});
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response({ items: [] }));
		await corsair.zendesksell.api.sequences.list({ name });
		const url = new URL(String(mock.mock.calls[0]?.[0]));
		expect(url.searchParams.get('name')).toBe(String(name));
	},
);
