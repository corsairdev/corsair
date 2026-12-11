// Literal requests and responses for Podio's API: routes, bodies and fields from the
// API reference (developers.podio.com/doc), "Authentication" (app authentication,
// server-side flow, refreshing tokens), "API overview" (booleans in GET parameters,
// date formats) and "Rate limits", and the request and error handling of Podio's PHP
// client (podio-community/podio-php, lib/PodioClient.php). No Podio account was used
// (build-only batch), so the payloads are the documented shapes, trimmed to the fields
// each test reads.
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { PODIO_TOKEN_URL } from './auth';
import { isPodioSecretField, withoutRequestData } from './client';
import { createPodioOperation } from './endpoints';
import { PODIO_BULK_FILTERS } from './endpoints/operations';
import { errorHandlers } from './error-handlers';
import type { PodioContext } from './index';
import { podio } from './index';

// Not real credentials: shaped like the values Podio shows (podio.com/settings/api and an
// app's Developer settings).
const APP_ID = '26394110';
const APP_TOKEN = '9f2c6a0b1e4d47c8a3b5e6f708192a3b';
const CLIENT_ID = 'acme-sales-sync';
const CLIENT_SECRET = 'Q7vXk2PzR9tLm4WcY8bNs3HdJ6fGa1Ue5oKiTw0rVyEqBnZxCuMl';
const ACCESS_TOKEN = 'c1b5a9e4f2d84b7e9a6c3d0f1e2b4a57';
const OTHER_ACCESS_TOKEN = 'e7d3c2b1a0f94e8d7c6b5a4f3e2d1c0b';

type Sent = { url: string; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

/** Answers every call with the next reply ([status, body, headers]). */
function respond(replies: Array<[number, unknown, Record<string, string>?]>) {
	let call = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const request = input instanceof Request ? input : undefined;
		sent.push({
			url: String(request?.url ?? input),
			method: String(init?.method ?? request?.method ?? 'GET'),
			headers: new Headers(init?.headers ?? request?.headers),
			body: init?.body,
		});
		const [status, body, headers] = replies[
			Math.min(call++, replies.length - 1)
		] ?? [200, undefined];
		if (body === undefined) return new Response(null, { status, headers });
		if (body instanceof Uint8Array || typeof body === 'string') {
			return new Response(body, { status, headers });
		}
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json', ...headers },
		});
	});
}

beforeEach(() => {
	sent = [];
});
afterEach(() => {
	jest.restoreAllMocks();
});

// `unknown` because the key builder is read off the plugin object without its generics.
type KeyBuilder = (ctx: unknown, source: string) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof podio>): KeyBuilder {
	return plugin.keyBuilder as unknown as KeyBuilder;
}

type Stored = Partial<
	Record<'api_key' | 'app_id' | 'client_id' | 'client_secret', string>
>;

/** A key-builder context whose stored values are `stored`. */
function keysOf(stored: Stored, tenantId?: string, authType = 'api_key') {
	const get = (name: keyof Stored) => async () => stored[name] ?? null;
	return {
		authType,
		...(tenantId ? { tenantId } : {}),
		keys: {
			get_api_key: get('api_key'),
			get_app_id: get('app_id'),
			get_client_id: get('client_id'),
			get_client_secret: get('client_secret'),
		},
	};
}

function context(key: string, extra: Record<string, unknown> = {}) {
	return {
		key,
		options: {},
		db: {},
		$getAccountId: async () => '',
		...extra,
	} as unknown as PodioContext;
}

/** The token answer from "Authentication" (app authentication). */
function tokenAnswer(accessToken = ACCESS_TOKEN) {
	return {
		access_token: accessToken,
		token_type: 'bearer',
		expires_in: 28800,
		refresh_token: 'd2a4f6b8c0e1f3a5b7c9d1e3f5a7b9c1',
		scope: 'app:26394110',
		ref: { type: 'app', id: 26394110 },
	};
}

/** Podio's error body (podio-php PodioError), with the request it echoes. */
function podioError(
	error: string,
	description: string,
	request: { url: string; method: string; query_string?: string },
	extra: Record<string, unknown> = {},
) {
	return {
		error,
		error_description: description,
		error_detail: null,
		error_parameters: {},
		error_propagate: false,
		request: { query_string: '', ...request },
		...extra,
	};
}

function formOf(body: unknown): Record<string, string> {
	return Object.fromEntries(new URLSearchParams(String(body)));
}

function appAuthPlugin() {
	return podio({
		appId: APP_ID,
		appToken: APP_TOKEN,
		clientId: CLIENT_ID,
		clientSecret: CLIENT_SECRET,
	});
}

describe('Podio app authentication', () => {
	it('exchanges the app id and token with the client id and secret as a form, then sends `OAuth2 <token>`', async () => {
		respond([
			[200, tokenAnswer()],
			[200, { item_id: 2148306524, title: 'Acme renewal' }],
		]);
		const token = await keyBuilderOf(appAuthPlugin())(keysOf({}), 'endpoint');
		expect(token).toBe(ACCESS_TOKEN);
		expect(sent[0]?.url).toBe(PODIO_TOKEN_URL);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.headers.get('content-type')).toBe(
			'application/x-www-form-urlencoded',
		);
		expect(formOf(sent[0]?.body)).toEqual({
			grant_type: 'app',
			app_id: APP_ID,
			app_token: APP_TOKEN,
			client_id: CLIENT_ID,
			client_secret: CLIENT_SECRET,
		});
		await createPodioOperation('items.get')(context(token), {
			item_id: 2148306524,
		});
		expect(sent[1]?.url).toBe('https://api.podio.com/item/2148306524');
		expect(sent[1]?.headers.get('authorization')).toBe(
			`OAuth2 ${ACCESS_TOKEN}`,
		);
	});

	it('keeps the token per account and mints a new one five minutes before its 8 hours end', async () => {
		respond([
			[200, tokenAnswer()],
			[200, tokenAnswer(OTHER_ACCESS_TOKEN)],
		]);
		const now = Date.now();
		const clock = jest.spyOn(Date, 'now').mockReturnValue(now);
		const build = keyBuilderOf(appAuthPlugin());
		await expect(build(keysOf({}), 'endpoint')).resolves.toBe(ACCESS_TOKEN);
		clock.mockReturnValue(now + (28_800 - 301) * 1000);
		await expect(build(keysOf({}), 'endpoint')).resolves.toBe(ACCESS_TOKEN);
		expect(sent).toHaveLength(1);
		clock.mockReturnValue(now + (28_800 - 299) * 1000);
		await expect(build(keysOf({}), 'endpoint')).resolves.toBe(
			OTHER_ACCESS_TOKEN,
		);
		expect(sent).toHaveLength(2);
	});

	it('reads the stored app token, app id, client id and secret on another tenant, never the options', async () => {
		respond([[200, tokenAnswer(OTHER_ACCESS_TOKEN)]]);
		const token = await keyBuilderOf(appAuthPlugin())(
			keysOf(
				{
					api_key: 'b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3',
					app_id: '26394111',
					client_id: 'northwind-sync',
					client_secret: 'n0rthw1ndS3cr3tV4lu3',
				},
				'tenant-northwind',
			),
			'endpoint',
		);
		expect(token).toBe(OTHER_ACCESS_TOKEN);
		expect(formOf(sent[0]?.body)).toMatchObject({
			app_id: '26394111',
			app_token: 'b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3',
			client_id: 'northwind-sync',
		});
	});

	it('sends a stored access token as is when no app id, client id and secret are stored', async () => {
		const token = await keyBuilderOf(podio())(
			keysOf({ api_key: ACCESS_TOKEN }),
			'endpoint',
		);
		expect(token).toBe(ACCESS_TOKEN);
		expect(sent).toHaveLength(0);
	});

	it('asks to connect, without calling Podio, when the options hold part of a credential', async () => {
		await expect(
			keyBuilderOf(podio({ appId: APP_ID, appToken: APP_TOKEN }))(
				keysOf({ api_key: ACCESS_TOKEN }),
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(sent).toHaveLength(0);
	});

	it('asks for new credentials with the reason when Podio refuses the app token, never repeating it', async () => {
		respond([
			[
				400,
				podioError(
					'invalid_grant',
					`Invalid app token ${APP_TOKEN} for client ${CLIENT_ID}`,
					{ url: 'http://api.podio.com/oauth/token', method: 'POST' },
				),
			],
		]);
		const error = (await keyBuilderOf(appAuthPlugin())(
			keysOf({}),
			'endpoint',
		).catch((caught: unknown) => caught)) as AuthMissingError;
		expect(error).toBeInstanceOf(AuthMissingError);
		expect(error.reason).toBe('revoked');
		expect(error.message).toBe(
			'Podio token exchange 400: Invalid app token [REDACTED] for client [REDACTED] (invalid_grant)',
		);
		expect(error.message).not.toContain(APP_TOKEN);
		expect(error.message).not.toContain(CLIENT_SECRET);
	});

	it("keeps a rate-limited exchange apart from bad credentials (420), with Podio's wait", async () => {
		respond([
			[
				420,
				podioError(
					'rate_limit',
					'You have hit the rate limit. Please wait 300 seconds before trying again',
					{ url: 'http://api.podio.com/oauth/token', method: 'POST' },
				),
			],
		]);
		const error = (await keyBuilderOf(appAuthPlugin())(
			keysOf({}),
			'endpoint',
		).catch((caught: unknown) => caught)) as Error;
		expect(error).not.toBeInstanceOf(AuthMissingError);
		expect(error.message).toBe(
			'Podio token exchange 420: You have hit the rate limit. Please wait 300 seconds before trying again (rate_limit)',
		);
	});
});

describe('Podio refused tokens (Y94)', () => {
	it('mints a new token and sends a write once more after a 401 expired_token, never twice', async () => {
		respond([
			[200, tokenAnswer()],
			[
				401,
				podioError('invalid_token', 'expired_token', {
					url: 'http://api.podio.com/item/2148306524',
					method: 'PUT',
				}),
			],
			[200, tokenAnswer(OTHER_ACCESS_TOKEN)],
			[200, { revision: 4, title: 'Acme renewal' }],
		]);
		const ctx = { ...keysOf({}) } as Record<string, unknown>;
		const key = await keyBuilderOf(appAuthPlugin())(ctx, 'endpoint');
		const result = await createPodioOperation('items.update')(
			context(key, { _refreshAuth: ctx._refreshAuth }),
			{ item_id: 2148306524, fields: { stage: 3 } },
		);
		expect(result).toEqual({ revision: 4, title: 'Acme renewal' });
		expect(sent.map((call) => [call.method, call.url])).toEqual([
			['POST', PODIO_TOKEN_URL],
			['PUT', 'https://api.podio.com/item/2148306524'],
			['POST', PODIO_TOKEN_URL],
			['PUT', 'https://api.podio.com/item/2148306524'],
		]);
		expect(sent[3]?.headers.get('authorization')).toBe(
			`OAuth2 ${OTHER_ACCESS_TOKEN}`,
		);
		expect(JSON.parse(String(sent[3]?.body))).toEqual({ fields: { stage: 3 } });
	});

	it('fails with the second 401 instead of minting again', async () => {
		const refused = podioError('invalid_token', 'invalid_token', {
			url: 'http://api.podio.com/item/2148306524',
			method: 'GET',
		});
		respond([
			[401, refused],
			[401, refused],
		]);
		const refresh = jest.fn(async () => OTHER_ACCESS_TOKEN);
		const error = (await createPodioOperation('items.get')(
			context(ACCESS_TOKEN, { _refreshAuth: refresh }),
			{ item_id: 2148306524 },
		).catch((caught: unknown) => caught)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(401);
		expect(refresh).toHaveBeenCalledTimes(1);
		expect(sent).toHaveLength(2);
	});

	it('leaves a 401 that is not a token refusal (no access to the app) alone', async () => {
		respond([
			[
				401,
				podioError('unauthorized', 'Not authorized to access this app', {
					url: 'http://api.podio.com/app/26394110',
					method: 'GET',
				}),
			],
		]);
		const refresh = jest.fn(async () => OTHER_ACCESS_TOKEN);
		await expect(
			createPodioOperation('apps.get')(
				context(ACCESS_TOKEN, { _refreshAuth: refresh }),
				{ app_id: 26394110 },
			),
		).rejects.toThrow(
			'Podio 401: Not authorized to access this app (unauthorized)',
		);
		expect(refresh).not.toHaveBeenCalled();
	});
});

describe('Podio requests', () => {
	it('filters items with the documented body and reads the filtered page', async () => {
		respond([
			[
				200,
				{
					total: 54,
					filtered: 2,
					items: [
						{ item_id: 2148306524, title: 'Acme renewal' },
						{ item_id: 2148306525, title: 'Northwind expansion' },
					],
				},
			],
		]);
		const result = await createPodioOperation('items.filter')(
			context(ACCESS_TOKEN),
			{
				app_id: 26394110,
				filters: { stage: [2] },
				sort_by: 'created_on',
				sort_desc: true,
				limit: 20,
			},
		);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			'https://api.podio.com/item/app/26394110/filter/',
		);
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			filters: { stage: [2] },
			sort_by: 'created_on',
			sort_desc: true,
			limit: 20,
		});
		expect(result).toMatchObject({ total: 54, filtered: 2 });
	});

	it('sends the app id of Import app items in the path and in the body, as the page lists it (Y99)', async () => {
		respond([[200, { batch_id: 30981172 }]]);
		await createPodioOperation('importer.importItems')(context(ACCESS_TOKEN), {
			file_id: 1638029911,
			app_id: 26394110,
			mappings: [{ field_id: 238541176, unique: false, value: 2 }],
		});
		expect(sent[0]?.url).toBe(
			'https://api.podio.com/importer/1638029911/item/app/26394110',
		);
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			app_id: 26394110,
			mappings: [{ field_id: 238541176, unique: false, value: 2 }],
		});
	});

	it('sends booleans in the query as 1 and 0 ("API overview")', async () => {
		respond([[200, { item_id: 2148306524 }]]);
		await createPodioOperation('items.create')(context(ACCESS_TOKEN), {
			app_id: 26394110,
			hook: false,
			silent: true,
			fields: { title: 'Acme renewal' },
		});
		const url = new URL(String(sent[0]?.url));
		expect(url.searchParams.get('hook')).toBe('0');
		expect(url.searchParams.get('silent')).toBe('1');
	});

	it('downloads a file from files.podio.com with the same token', async () => {
		respond([
			[
				200,
				new TextEncoder().encode('%PDF-1.4 contract'),
				{ 'content-type': 'application/pdf' },
			],
		]);
		const file = (await createPodioOperation('files.download')(
			context(ACCESS_TOKEN),
			{ file_id: 1638029911 },
		)) as { contentType?: string; filename?: string };
		expect(sent[0]?.url).toBe('https://files.podio.com/1638029911');
		expect(sent[0]?.headers.get('authorization')).toBe(
			`OAuth2 ${ACCESS_TOKEN}`,
		);
		expect(file.contentType).toBe('application/pdf');
		expect(file.filename).toBe('podio-files-download.pdf');
	});

	it('uploads a file as multipart `source` and `filename` and reads the new file', async () => {
		respond([[200, { file_id: 1638029911, name: 'acme-contract.pdf' }]]);
		const result = await createPodioOperation('files.upload')(
			context(ACCESS_TOKEN),
			{
				source: {
					base64: 'JVBERi0xLjQK',
					filename: 'acme-contract.pdf',
					contentType: 'application/pdf',
				},
				filename: 'acme-contract.pdf',
			},
		);
		expect(sent[0]?.url).toBe('https://api.podio.com/file/');
		const form = sent[0]?.body as FormData;
		expect(form).toBeInstanceOf(FormData);
		expect(form.get('filename')).toBe('acme-contract.pdf');
		expect((form.get('source') as File).name).toBe('acme-contract.pdf');
		expect(result).toEqual({ file_id: 1638029911, name: 'acme-contract.pdf' });
	});

	it('reads a route whose page documents no answer, with or without a body', async () => {
		respond([[200, { flow_id: 9214583, name: 'Notify sales' }]]);
		await expect(
			createPodioOperation('flows.get')(context(ACCESS_TOKEN), {
				flow_id: 9214583,
			}),
		).resolves.toEqual({ flow_id: 9214583, name: 'Notify sales' });
		respond([[204, undefined]]);
		await expect(
			createPodioOperation('notifications.markAllViewed')(
				context(ACCESS_TOKEN),
				{},
			),
		).resolves.toEqual({ success: true });
	});

	it("never passes on an app's token or a user's calendar code (Y84)", async () => {
		respond([
			[
				200,
				{
					app_id: 26394110,
					token: APP_TOKEN,
					config: { name: 'Deals', item_name: 'Deal' },
				},
			],
		]);
		const app = await createPodioOperation('apps.get')(context(ACCESS_TOKEN), {
			app_id: 26394110,
		});
		expect(app).toEqual({
			app_id: 26394110,
			config: { name: 'Deals', item_name: 'Deal' },
		});
		respond([
			[
				200,
				{
					user: { user_id: 5129873, status: 'active' },
					calendar_code: 'f3e2d1c0b9a8',
					inbox_new: 2,
				},
			],
		]);
		const status = await createPodioOperation('users.getStatus')(
			context(ACCESS_TOKEN),
			{},
		);
		expect(JSON.stringify(status)).not.toContain('f3e2d1c0b9a8');
		expect(status).toEqual({
			user: { user_id: 5129873, status: 'active' },
			inbox_new: 2,
		});
	});
});

describe('Podio errors', () => {
	it('keeps the reason and code of a 404 and drops the request Podio echoes and the id sent', async () => {
		respond([
			[
				404,
				podioError('not_found', 'Item not found', {
					url: 'http://api.podio.com/item/2148306524?mark_as_viewed=0',
					method: 'GET',
					query_string: 'mark_as_viewed=0',
				}),
			],
		]);
		const error = (await createPodioOperation('items.get')(
			context(ACCESS_TOKEN),
			{ item_id: 2148306524, mark_as_viewed: false },
		).catch((caught: unknown) => caught)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(404);
		expect(error.message).toBe('Podio 404: Item not found (not_found)');
		expect(error.url).toBe('https://api.podio.com/item/{item_id}?[REDACTED]');
		expect(error.body).not.toHaveProperty('request');
		expect(JSON.stringify(error)).not.toContain('2148306524');
		expect(JSON.stringify(error)).not.toContain(ACCESS_TOKEN);
		expect(errorHandlers.NOT_FOUND_ERROR.match(error)).toBe(true);
	});

	it("sends a call once on Podio's 420 and keeps its wait in the message (Rate limits)", async () => {
		respond([
			[
				420,
				podioError(
					'rate_limit',
					'You have hit the rate limit. Please wait 300 seconds before trying again',
					{ url: 'http://api.podio.com/item/2148306524', method: 'GET' },
				),
				{ 'X-Rate-Limit-Limit': '250', 'X-Rate-Limit-Remaining': '0' },
			],
		]);
		const error = (await createPodioOperation('items.get')(
			context(ACCESS_TOKEN),
			{ item_id: 2148306524 },
		).catch((caught: unknown) => caught)) as ApiError;
		expect(sent).toHaveLength(1);
		expect(error.status).toBe(420);
		expect(error.message).toBe(
			'Podio 420: You have hit the rate limit. Please wait 300 seconds before trying again (rate_limit)',
		);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('names the field Podio refused, without the value sent', async () => {
		respond([
			[
				400,
				podioError(
					'invalid_value',
					'Invalid value "Acme renewal (Q4)" for field',
					{ url: 'http://api.podio.com/item/app/26394110/', method: 'POST' },
					{
						error_detail: 'The value must be a number',
						error_parameters: { field: 'deal-value' },
					},
				),
			],
		]);
		await expect(
			createPodioOperation('items.create')(context(ACCESS_TOKEN), {
				app_id: 26394110,
				fields: { 'deal-value': 'Acme renewal (Q4)' },
			}),
		).rejects.toThrow(
			'Podio 400: Invalid value "[REDACTED]" for field: The value must be a number (field: [REDACTED]) (invalid_value)',
		);
	});
});

describe('Podio scrub keeps its own words', () => {
	it('returns with the reason intact when a secret-named and a plain field are empty (Y91)', async () => {
		respond([
			[
				400,
				podioError(
					'invalid_value',
					'Invalid value',
					{ url: 'http://api.podio.com/item/app/26394110/', method: 'POST' },
					{ error_detail: 'The value cannot be empty' },
				),
			],
		]);
		const error = (await createPodioOperation('items.create')(
			context(ACCESS_TOKEN),
			{ app_id: 26394110, external_id: '', fields: { phone: '' } },
		).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(
			'Podio 400: Invalid value: The value cannot be empty (invalid_value)',
		);
	});

	it('never scrubs an empty value, sent under a secret-named or a plain field (Y91)', () => {
		const error = withoutRequestData(
			new ApiError(
				{
					method: 'POST',
					url: '/contact/space/{space_id}/',
					body: { phone: [''], mail: [''], name: '', note: '' },
					query: { silent: '' },
				},
				{
					url: 'https://api.podio.com/contact/space/7413206/',
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: {
						error: 'invalid_value',
						error_description: 'Invalid value',
						// Quotes and a full stop: an empty match would land between them.
						error_detail: 'The name of a contact cannot be "" (empty).',
					},
				},
				'Bad Request',
			),
		);
		expect(error.message).toBe(
			'Podio 400: Invalid value: The name of a contact cannot be "" (empty). (invalid_value)',
		);
	});

	it("keeps Podio's help link and support address when a sent word is part of them (Y97)", () => {
		const error = withoutRequestData(
			new ApiError(
				{
					method: 'POST',
					url: '/hook/{ref_type}/{ref_id}/',
					body: { url: 'https://acme.podio.com/sales', label: 'podio' },
				},
				{
					url: 'https://api.podio.com/hook/app/26394110/',
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: {
						error: 'invalid_value',
						error_description:
							'https://acme.podio.com/sales is not a valid hook URL. See https://help.podio.com/hc/en-us/articles/201019278 or write to support@podio.com',
					},
				},
				'Bad Request',
			),
		);
		expect(error.message).toBe(
			'Podio 400: [REDACTED] is not a valid hook URL. See https://help.podio.com/hc/en-us/articles/201019278 or write to support@podio.com (invalid_value)',
		);
	});

	it('keeps plain numbers and scrubs a number sent as an id or a secret (Y98)', () => {
		const error = withoutRequestData(
			new ApiError(
				{
					method: 'POST',
					url: '/item/app/{app_id}/filter/',
					body: { limit: 500, view_id: 77, code: 4821 },
				},
				{
					url: 'https://api.podio.com/item/app/26394110/filter/',
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: {
						error: 'invalid_value',
						error_description:
							'limit 500 is above the 500 maximum for view 77 (code 4821)',
					},
				},
				'Bad Request',
			),
		);
		expect(error.message).toBe(
			'Podio 400: limit 500 is above the 500 maximum for view [REDACTED] (code [REDACTED]) (invalid_value)',
		);
	});

	it('matches secret and personal field names on whole segments only (Y100)', () => {
		for (const name of [
			'app_token',
			'calendar_code',
			'client_secret',
			'password',
			'mail',
			'mails',
			'phone',
			'address',
			'zip',
			'birthdate',
			'skype',
		]) {
			expect([name, isPodioSecretField(name)]).toEqual([name, true]);
		}
		for (const name of ['keyword', 'zipped', 'codec', 'title', 'external_id']) {
			expect([name, isPodioSecretField(name)]).toEqual([name, false]);
		}
	});
});

describe('Podio bulk delete refuses an empty filter (Y92)', () => {
	it('names Bulk delete items with its three filters', () => {
		expect(PODIO_BULK_FILTERS).toEqual({
			'items.deleteMany': ['item_ids', 'view_id', 'filters'],
		});
	});

	it.each([
		['no filter', {}],
		['an empty id list', { item_ids: [] }],
		['an empty filter object', { filters: {} }],
	])('refuses %s before sending', async (_, filter) => {
		await expect(
			createPodioOperation('items.deleteMany')(context(ACCESS_TOKEN), {
				app_id: 26394110,
				...filter,
			}),
		).rejects.toThrow(
			'Invalid input for podio items.deleteMany: give `item_ids`, `view_id`, `filters` (not empty); an empty filter matches every item',
		);
		expect(sent).toHaveLength(0);
	});

	it('sends a saved view as the filter', async () => {
		respond([[200, { pending: 0, deleted: 12 }]]);
		await createPodioOperation('items.deleteMany')(context(ACCESS_TOKEN), {
			app_id: 26394110,
			view_id: 51840027,
		});
		expect(sent[0]?.url).toBe('https://api.podio.com/item/app/26394110/delete');
		expect(JSON.parse(String(sent[0]?.body))).toEqual({ view_id: 51840027 });
	});
});

describe('a landed write is never thrown (Y90)', () => {
	it('returns an HTML page or a body where none is documented as it came', async () => {
		respond([
			[200, '<html><body>Saved</body></html>', { 'content-type': 'text/html' }],
		]);
		await expect(
			createPodioOperation('items.update')(context(ACCESS_TOKEN), {
				item_id: 2148306524,
				fields: { stage: 3 },
			}),
		).resolves.toBe('<html><body>Saved</body></html>');
		respond([[200, { tags: ['renewal', 'q4'] }]]);
		await expect(
			createPodioOperation('tags.create')(context(ACCESS_TOKEN), {
				ref_type: 'item',
				ref_id: 2148306524,
				body: ['renewal', 'q4'],
			}),
		).resolves.toEqual({ success: true, answer: { tags: ['renewal', 'q4'] } });
	});

	it('still refuses an HTML page on a read, a POST filter included', async () => {
		respond([
			[
				200,
				'<html><body>Log in</body></html>',
				{ 'content-type': 'text/html' },
			],
		]);
		await expect(
			createPodioOperation('items.get')(context(ACCESS_TOKEN), {
				item_id: 2148306524,
			}),
		).rejects.toThrow('Podio items.get answered with an HTML page, not JSON');
		await expect(
			createPodioOperation('items.filter')(context(ACCESS_TOKEN), {
				app_id: 26394110,
			}),
		).rejects.toThrow(
			'Podio items.filter answered with an HTML page, not JSON',
		);
	});
});
