// Literal Clio wire tests: method, URL, headers and bodies written out by hand from Clio's API
// reference (docs.developers.clio.com/clio-manage/api-reference), never rebuilt from the manifest.
import { ApiError } from 'corsair/http';
import { createClioOperation } from './endpoints';
import type { ClioContext } from './index';

const TOKEN = 'clio-test-token-58ae21';

type Sent = {
	url: string;
	method: string;
	headers: Record<string, string>;
	body: unknown;
	redirect?: string;
};
let sent: Sent[] = [];

function answers(
	...list: {
		status: number;
		body?: unknown;
		headers?: Record<string, string>;
		bytes?: Uint8Array;
	}[]
) {
	const spy = jest.spyOn(globalThis, 'fetch');
	for (const item of list) {
		spy.mockImplementationOnce(async (input, init) => {
			const headers: Record<string, string> = {};
			new Headers(init?.headers).forEach((value, key) => {
				headers[key] = value;
			});
			sent.push({
				url: String(input),
				method: init?.method ?? 'GET',
				headers,
				body: init?.body,
				redirect: init?.redirect,
			});
			if (item.bytes) {
				return new Response(item.bytes, {
					status: item.status,
					headers: item.headers,
				});
			}
			return new Response(
				item.body === undefined ? null : JSON.stringify(item.body),
				{
					status: item.status,
					headers: {
						...(item.body === undefined
							? {}
							: { 'content-type': 'application/json; charset=utf-8' }),
						...(item.headers ?? {}),
					},
				},
			);
		});
	}
}

function context(
	stored: { region?: string; webhook_signature?: string } = {},
	options: Record<string, string> = {},
	tenantId = 'default',
	saved: string[] = [],
): ClioContext {
	return {
		key: TOKEN,
		tenantId,
		options,
		keys: {
			get_region: async () => stored.region ?? null,
			get_webhook_signature: async () => stored.webhook_signature ?? null,
			set_webhook_signature: async (value: string) => {
				saved.push(value);
			},
		},
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as ClioContext;
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

describe('Clio wire', () => {
	it('lists open matters with the fields to return and a Rails id list', async () => {
		answers({
			status: 200,
			body: {
				data: [{ id: 8, display_number: '00008-Harbor', status: 'open' }],
				meta: {
					paging: {
						next: 'https://app.clio.com/api/v4/matters.json?page_token=BAh7',
					},
					records: 1,
				},
			},
		});
		const page = await createClioOperation('matters.list')(context(), {
			status: 'open',
			fields: 'id,display_number,status',
			ids: [8, 9],
			limit: 50,
		});
		expect(sent[0]?.method).toBe('GET');
		expect(sent[0]?.url).toBe(
			'https://app.clio.com/api/v4/matters.json?fields=id%2Cdisplay_number%2Cstatus&ids%5B%5D=8&ids%5B%5D=9&limit=50&status=open',
		);
		expect(sent[0]?.headers.authorization).toBe(`Bearer ${TOKEN}`);
		expect(page.meta?.paging?.next).toContain('page_token=BAh7');
	});

	it('creates a contact with the body wrapped in data', async () => {
		answers({ status: 201, body: { data: { id: 42, etag: '"9a10"' } } });
		await createClioOperation('contacts.create')(context(), {
			data: { name: 'Harbor Law LLP', type: 'Company' },
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe('https://app.clio.com/api/v4/contacts.json');
		expect(sent[0]?.headers['content-type']).toBe('application/json');
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			data: { name: 'Harbor Law LLP', type: 'Company' },
		});
	});

	it('sends if_match as the IF-MATCH header on an update', async () => {
		answers({ status: 200, body: { data: { id: 42, etag: '"9d9e"' } } });
		await createClioOperation('contacts.update')(context(), {
			id: 42,
			if_match: '"9a10"',
			data: { name: 'Harbor Law LLP (West)' },
		});
		expect(sent[0]?.method).toBe('PATCH');
		expect(sent[0]?.url).toBe('https://app.clio.com/api/v4/contacts/42.json');
		expect(sent[0]?.headers['if-match']).toBe('"9a10"');
	});

	it("uses a stored token's region for a named tenant, and the option for every OAuth tenant", async () => {
		answers(
			{ status: 200, body: { data: { id: 1 } } },
			{ status: 200, body: { data: { id: 1 } } },
		);
		await createClioOperation('users.whoAmI')(
			context({ region: 'eu' }, { region: 'ca' }, 'harbor'),
			{},
		);
		await createClioOperation('users.whoAmI')(
			context(
				{ region: 'eu' },
				{ region: 'au', authType: 'oauth_2' },
				'harbor',
			),
			{},
		);
		expect(sent[0]?.url).toBe(
			'https://eu.app.clio.com/api/v4/users/who_am_i.json',
		);
		expect(sent[1]?.url).toBe(
			'https://au.app.clio.com/api/v4/users/who_am_i.json',
		);
	});

	it("downloads a document, following Clio's 303 to the file", async () => {
		answers({
			status: 200,
			bytes: new Uint8Array([37, 80, 68, 70]),
			headers: { 'content-type': 'application/pdf' },
		});
		const file = await createClioOperation('documents.download')(context(), {
			id: 3001,
		});
		expect(sent[0]?.url).toBe(
			'https://app.clio.com/api/v4/documents/3001/download.json',
		);
		expect(sent[0]?.redirect).toBe('follow');
		expect(file).toMatchObject({
			contentType: 'application/pdf',
			byteLength: 4,
		});
	});

	it('creates a webhook, keeps its shared secret on the account, confirms it, and masks it', async () => {
		answers(
			{
				status: 201,
				body: {
					data: {
						id: 77,
						url: 'https://hooks.harbor-law.test/clio/receive',
						model: 'matter',
						events: ['created'],
						status: 'pending',
						shared_secret: 'b1f0c3e9a2d84d57',
					},
				},
			},
			{ status: 200, body: { data: { id: 77, status: 'enabled' } } },
		);
		const saved: string[] = [];
		const result = await createClioOperation('webhooks.create')(
			context({ webhook_signature: 'older-hook-secret' }, {}, 'default', saved),
			{
				fields: 'url,status',
				data: {
					url: 'https://hooks.harbor-law.test/clio/receive',
					model: 'matter',
					fields: 'id,etag',
					events: ['created'],
				},
			},
		);
		expect(sent[0]?.url).toBe(
			'https://app.clio.com/api/v4/webhooks.json?fields=url%2Cstatus%2Cid%2Cshared_secret',
		);
		expect(saved).toEqual(['older-hook-secret\nb1f0c3e9a2d84d57']);
		expect(sent[1]?.method).toBe('PUT');
		expect(sent[1]?.url).toBe(
			'https://app.clio.com/api/v4/webhooks/77/activate',
		);
		expect(sent[1]?.headers['x-hook-secret']).toBe('b1f0c3e9a2d84d57');
		expect(JSON.stringify(result)).not.toContain('b1f0c3e9a2d84d57');
		expect(result.data?.url).toBe('https://hooks.harbor-law.test/[REDACTED]');
	});
});

describe('Clio rate limits', () => {
	it('waits the Retry-After and retries', async () => {
		answers(
			{
				status: 429,
				body: {
					error: { type: 'RateLimited', message: 'Rate limit exceeded' },
				},
				headers: {
					'Retry-After': '1',
					'X-RateLimit-Limit': '50',
					'X-RateLimit-Remaining': '0',
				},
			},
			{ status: 200, body: { data: { id: 1 } } },
		);
		const started = Date.now();
		await createClioOperation('users.whoAmI')(context(), {});
		expect(sent).toHaveLength(2);
		expect(Date.now() - started).toBeGreaterThanOrEqual(990);
	}, 10_000);

	it('gives up when the waits of one call would pass a minute', async () => {
		answers({
			status: 429,
			body: { error: { type: 'RateLimited', message: 'Rate limit exceeded' } },
			headers: { 'Retry-After': '75' },
		});
		const error = await createClioOperation('users.whoAmI')(
			context(),
			{},
		).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(429);
		expect((error as ApiError).message).toBe(
			'Clio 429: Rate limit exceeded (RateLimited)',
		);
		expect(sent).toHaveLength(1);
	});
});

describe('review 7', () => {
	it('masks a meeting password and an upload URL outside the upload routes', async () => {
		answers(
			{
				status: 200,
				body: {
					data: {
						id: 5,
						conference_meeting: { conference_password: 'zoom-4417' },
					},
				},
			},
			{
				status: 200,
				body: {
					data: {
						id: 3001,
						latest_document_version: {
							put_url: 'https://s3.amazonaws.com/clio/doc?X-Amz-Signature=abc',
						},
					},
				},
			},
			{
				status: 201,
				body: {
					data: {
						id: 3002,
						latest_document_version: {
							put_url: 'https://s3.amazonaws.com/clio/new?X-Amz-Signature=def',
						},
					},
				},
			},
		);
		const entry = await createClioOperation('calendarEntries.get')(context(), {
			id: 5,
			fields: 'id,conference_meeting',
		});
		const doc = await createClioOperation('documents.get')(context(), {
			id: 3001,
			fields: 'id,latest_document_version',
		});
		const created = await createClioOperation('documents.create')(context(), {
			fields: 'id,latest_document_version',
			data: {
				name: 'Engagement letter.pdf',
				parent: { id: 17, type: 'Folder' },
			},
		} as never);
		expect(JSON.stringify(entry)).not.toContain('zoom-4417');
		expect(JSON.stringify(doc)).not.toContain('X-Amz-Signature=abc');
		expect(JSON.stringify(created)).toContain('X-Amz-Signature=def');
	});

	it('takes date filters as an ISO date with a comparison, sent as Rails list keys', async () => {
		answers({
			status: 200,
			body: { data: [], meta: { paging: {}, records: 0 } },
		});
		await createClioOperation('matters.list')(context(), {
			close_date: ['>=2026-01-01', '<2026-12-31'],
		});
		expect(sent[0]?.url).toBe(
			'https://app.clio.com/api/v4/matters.json?close_date%5B%5D=%3E%3D2026-01-01&close_date%5B%5D=%3C2026-12-31',
		);
	});

	it('sends custom field filters as custom_field_values[<id>]=<op><value>', async () => {
		answers({
			status: 200,
			body: { data: [], meta: { paging: {}, records: 0 } },
		});
		await createClioOperation('contacts.list')(context(), {
			custom_field_values: [
				{ id: 105, op: '>=', value: 105.4 },
				{ id: 106, value: 'Harbor' },
			],
		});
		expect(sent[0]?.url).toBe(
			'https://app.clio.com/api/v4/contacts.json?custom_field_values%5B105%5D=%3E%3D105.4&custom_field_values%5B106%5D=%3DHarbor',
		);
	});
});
