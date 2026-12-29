// Literal requests and responses for RingCentral's REST API: routes, bodies and fields from
// RingCentral's API reference (developers.ringcentral.com/api-reference, the rc-platform.yml
// spec it is built from) and its guides: "JWT authentication flow", "Authorization code
// flow", "Rate limits", "Errors" and "Working with media content". No RingCentral account
// was used (build-only batch), so the payloads are the documented shapes, trimmed to the
// fields each test reads.
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	createRingCentralTokenResolver,
	RINGCENTRAL_JWT_GRANT,
	RINGCENTRAL_TOKEN_URL,
} from './auth';
import { isRingCentralSecretField, withoutRequestData } from './client';
import { createRingCentralOperation } from './endpoints';
import { ringcentralEndpointMeta } from './endpoints/catalog';
import { queryOf } from './endpoints/operations';
import type { RingCentralContext } from './index';
import { ringcentral } from './index';

// Not real credentials: shaped like the values the Developer Console shows.
const JWT =
	'eyJraWQiOiI4NzYyZjU5OGQwNTk0NGRiODZiZjVjYTk3ODA0NzYwOCIsInR5cCI6IkpXVCIsImFsZyI6IlJTMjU2In0.eyJhdWQiOiJodHRwczovL3BsYXRmb3JtLnJpbmdjZW50cmFsLmNvbSJ9.c2lnbmF0dXJl';
const OTHER_JWT =
	'eyJraWQiOiI4NzYyZjU5OGQwNTk0NGRiODZiZjVjYTk3ODA0NzYwOCIsInR5cCI6IkpXVCIsImFsZyI6IlJTMjU2In0.eyJhdWQiOiJvdGhlciJ9.b3RoZXI';
const CLIENT_ID = 'aBcDeFgHiJkLmNoPqRsTuV';
const CLIENT_SECRET = 'zYxWvUtSrQpOnMlKjIhGfEdCbA0123456789zYxWvUtS';
const ACCESS_TOKEN = 'U1BCMDFUMDRKV1MwMXxzLFSvXdw5PHMsVLEn_MrtcyxUsw';
const OTHER_ACCESS_TOKEN = 'U1BCMDFUMDRKV1MwMXxzLFL4ec6A0XMsUv9wLriecyxS_w';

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
		if (body instanceof Uint8Array) {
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
	jest.useRealTimers();
});

// `unknown` because the key builder is read off the plugin object without its generics.
type KeyBuilder = (ctx: unknown, source: string) => Promise<string>;

type Stored = Partial<
	Record<
		| 'api_key'
		| 'client_id'
		| 'client_secret'
		| 'webhook_signature'
		| 'owner_id',
		string
	>
>;

/** A key-builder context whose stored values are `stored` (`owner_id` can be written). */
function keysOf(stored: Stored, tenantId?: string, authType = 'api_key') {
	const get = (name: keyof Stored) => async () => stored[name] ?? null;
	return {
		authType,
		...(tenantId ? { tenantId } : {}),
		keys: {
			get_api_key: get('api_key'),
			get_client_id: get('client_id'),
			get_client_secret: get('client_secret'),
			get_webhook_signature: get('webhook_signature'),
			get_owner_id: get('owner_id'),
			set_owner_id: async (value: string | null) => {
				if (value === null) stored.owner_id = undefined;
				else stored.owner_id = value;
			},
		},
	};
}

function keyBuilderOf(plugin: ReturnType<typeof ringcentral>): KeyBuilder {
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function context(key: string): RingCentralContext {
	return {
		key,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as RingCentralContext;
}

/** The token answer from the JWT guide's sample response. */
function tokenAnswer(accessToken = ACCESS_TOKEN) {
	return {
		access_token: accessToken,
		token_type: 'bearer',
		expires_in: 3600,
		refresh_token: 'U1BCMDFUMDRKV1MwMXxzLFL4ec6A0XMsUv9wLriecyxS_w',
		refresh_token_expires_in: 604800,
		scope: 'ReadMessages SMS ReadCallLog',
		owner_id: '256440016',
	};
}

describe('RingCentral sign-in', () => {
	it('exchanges the JWT credential at the token URL with HTTP Basic, then sends the token', async () => {
		respond([
			[200, tokenAnswer()],
			[
				200,
				{
					uri: 'https://platform.ringcentral.com/restapi/v1.0/account/37439510/extension/256440016',
					id: 256440016,
					extensionNumber: '101',
					name: 'Maria Lopez',
					type: 'User',
					status: 'Enabled',
				},
			],
		]);
		const key = await keyBuilderOf(ringcentral())(
			keysOf({
				api_key: JWT,
				client_id: CLIENT_ID,
				client_secret: CLIENT_SECRET,
			}),
			'endpoint',
		);
		expect(key).toBe(ACCESS_TOKEN);
		expect(sent[0]?.url).toBe(RINGCENTRAL_TOKEN_URL);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.headers.get('authorization')).toBe(
			`Basic ${Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64')}`,
		);
		expect(sent[0]?.headers.get('content-type')).toBe(
			'application/x-www-form-urlencoded',
		);
		const form = new URLSearchParams(String(sent[0]?.body));
		expect(Object.fromEntries(form)).toEqual({
			grant_type: RINGCENTRAL_JWT_GRANT,
			assertion: JWT,
		});
		expect(RINGCENTRAL_JWT_GRANT).toBe(
			'urn:ietf:params:oauth:grant-type:jwt-bearer',
		);

		const me = await createRingCentralOperation('extensions.get')(
			context(key),
			{
				accountId: '~',
				extensionId: '~',
			},
		);
		expect(sent[1]?.url).toBe(
			'https://platform.ringcentral.com/restapi/v1.0/account/~/extension/~',
		);
		expect(sent[1]?.headers.get('authorization')).toBe(
			`Bearer ${ACCESS_TOKEN}`,
		);
		expect(me).toMatchObject({ id: 256440016, name: 'Maria Lopez' });
	});

	it('keeps the token for the tenant and mints a new one a minute before it expires', async () => {
		jest.useFakeTimers({ now: new Date('2026-12-09T10:00:00Z') });
		respond([
			[200, tokenAnswer()],
			[200, tokenAnswer(OTHER_ACCESS_TOKEN)],
		]);
		const build = keyBuilderOf(ringcentral());
		const stored = keysOf({
			api_key: JWT,
			client_id: CLIENT_ID,
			client_secret: CLIENT_SECRET,
		});
		const [first, second] = await Promise.all([
			build(stored, 'endpoint'),
			build(stored, 'endpoint'),
		]);
		expect([first, second]).toEqual([ACCESS_TOKEN, ACCESS_TOKEN]);
		expect(sent).toHaveLength(1);

		jest.setSystemTime(new Date('2026-12-09T10:58:30Z'));
		await expect(build(stored, 'endpoint')).resolves.toBe(ACCESS_TOKEN);
		expect(sent).toHaveLength(1);

		jest.setSystemTime(new Date('2026-12-09T10:59:30Z'));
		await expect(build(stored, 'endpoint')).resolves.toBe(OTHER_ACCESS_TOKEN);
		expect(sent).toHaveLength(2);
	});

	const STORED = {
		api_key: JWT,
		client_id: CLIENT_ID,
		client_secret: CLIENT_SECRET,
	};

	/** The keyBuilder's failure for one token-endpoint answer. */
	async function refusal(
		status: number,
		body: unknown,
		headers?: Record<string, string>,
	): Promise<Error> {
		respond([[status, body, headers]]);
		const failure = await keyBuilderOf(ringcentral())(
			keysOf({ ...STORED }),
			'endpoint',
		).then(
			() => undefined,
			(error: unknown) => error,
		);
		if (!(failure instanceof Error)) throw new Error('the exchange passed');
		return failure;
	}

	it('asks for new credentials with the reason when the JWT is refused (400 invalid_grant, OAU-213)', async () => {
		const error = await refusal(400, {
			error: 'invalid_grant',
			errors: [{ errorCode: 'OAU-213', message: 'Token not found' }],
			error_description: 'Token not found',
		});
		expect(error).toBeInstanceOf(AuthMissingError);
		expect((error as AuthMissingError).reason).toBe('revoked');
		expect(error.message).toBe(
			'RingCentral token exchange 400: OAU-213 Token not found (invalid_grant)',
		);
	});

	it('asks for new credentials with the reason when the client id or secret is wrong (401 invalid_client, OAU-140)', async () => {
		const error = await refusal(401, {
			error: 'invalid_client',
			errors: [
				{
					errorCode: 'OAU-140',
					message: 'Invalid resource owner credentials.',
				},
			],
			error_description: 'Invalid resource owner credentials.',
		});
		expect(error).toBeInstanceOf(AuthMissingError);
		expect((error as AuthMissingError).reason).toBeUndefined();
		expect(error.message).toBe(
			'RingCentral token exchange 401: OAU-140 Invalid resource owner credentials. (invalid_client)',
		);
	});

	it("says the app must allow the JWT grant when it can't use it (400 unauthorized_client, OAU-251), without asking to connect again", async () => {
		// The body RingCentral answers (stackoverflow.com/questions/47679082).
		const error = await refusal(400, {
			error: 'unauthorized_client',
			error_description: 'Unauthorized for this grant type',
			errors: [
				{ errorCode: 'OAU-251', message: 'Unauthorized for this grant type' },
			],
		});
		expect(error).not.toBeInstanceOf(AuthMissingError);
		expect(error.message).toBe(
			"RingCentral token exchange 400: OAU-251 Unauthorized for this grant type (unauthorized_client). The app must allow the JWT grant (Developer Console: the app's Auth settings)",
		);
	});

	it('keeps a locked account apart from bad credentials (400 OAU-147)', async () => {
		const error = await refusal(400, {
			error: 'invalid_request',
			errors: [
				{
					errorCode: 'OAU-147',
					message:
						'The account is locked out due to multiple unsuccessful logon attempts.',
				},
			],
			error_description:
				'The account is locked out due to multiple unsuccessful logon attempts.',
		});
		expect(error).not.toBeInstanceOf(AuthMissingError);
		expect(error.message).toBe(
			'RingCentral token exchange 400: OAU-147 The account is locked out due to multiple unsuccessful logon attempts. (invalid_request)',
		);
	});

	it('says when to try again after a rate-limited exchange (429, Auth group)', async () => {
		const error = await refusal(
			429,
			{
				errorCode: 'CMN-301',
				message: 'Request rate exceeded',
				errors: [{ errorCode: 'CMN-301', message: 'Request rate exceeded' }],
			},
			{ 'retry-after': '60' },
		);
		expect(error).not.toBeInstanceOf(AuthMissingError);
		expect(error.message).toBe(
			'RingCentral token exchange 429: CMN-301 Request rate exceeded; retry after 60 seconds (Auth group: 5 requests a minute)',
		);
	});

	it('never repeats the JWT or client secret RingCentral quotes back', async () => {
		const error = await refusal(400, {
			error: 'invalid_grant',
			error_description: `JWT ${JWT} was issued for client ${CLIENT_ID} (secret ${CLIENT_SECRET})`,
		});
		expect(error.message).not.toContain(JWT);
		expect(error.message).not.toContain(CLIENT_SECRET);
		expect(error.message).not.toContain(CLIENT_ID);
		expect(error.message).toBe(
			'RingCentral token exchange 400: JWT [REDACTED] was issued for client [REDACTED] (secret [REDACTED]) (invalid_grant)',
		);
	});

	it("stores the token's owner_id on a JWT account, once, so its webhooks route (X48)", async () => {
		respond([[200, tokenAnswer()]]);
		const stored: Stored = { ...STORED };
		const build = keyBuilderOf(ringcentral());
		const writes = jest.fn();
		const ctx = keysOf(stored, 'acme');
		const setOwner = ctx.keys.set_owner_id;
		ctx.keys.set_owner_id = async (value) => {
			writes(value);
			await setOwner(value);
		};
		await expect(build(ctx, 'endpoint')).resolves.toBe(ACCESS_TOKEN);
		await expect(build(ctx, 'endpoint')).resolves.toBe(ACCESS_TOKEN);
		expect(stored.owner_id).toBe('256440016');
		expect(writes).toHaveBeenCalledTimes(1);
	});

	it('replaces a stored owner_id that names another extension (a new JWT for another user)', async () => {
		respond([[200, tokenAnswer()]]);
		const stored: Stored = { ...STORED, owner_id: '11111111' };
		await keyBuilderOf(ringcentral())(keysOf(stored, 'acme'), 'endpoint');
		expect(stored.owner_id).toBe('256440016');
	});

	it("doesn't fail the call when the owner_id can't be stored", async () => {
		respond([[200, tokenAnswer()]]);
		const ctx = keysOf({ ...STORED }, 'acme');
		ctx.keys.set_owner_id = async () => {
			throw new Error('database is read-only');
		};
		await expect(keyBuilderOf(ringcentral())(ctx, 'endpoint')).resolves.toBe(
			ACCESS_TOKEN,
		);
	});

	it('applies options to the default tenant only (X19)', async () => {
		respond([
			[200, tokenAnswer()],
			[200, tokenAnswer(OTHER_ACCESS_TOKEN)],
		]);
		const build = keyBuilderOf(
			ringcentral({
				jwt: JWT,
				clientId: CLIENT_ID,
				clientSecret: CLIENT_SECRET,
			}),
		);
		await expect(build(keysOf({}), 'endpoint')).resolves.toBe(ACCESS_TOKEN);
		expect(
			Object.fromEntries(new URLSearchParams(String(sent[0]?.body))),
		).toEqual({ grant_type: RINGCENTRAL_JWT_GRANT, assertion: JWT });

		// Another tenant gets its own stored credential, never the options.
		await expect(
			build(
				keysOf(
					{
						api_key: OTHER_JWT,
						client_id: CLIENT_ID,
						client_secret: CLIENT_SECRET,
					},
					'tenant-b',
				),
				'endpoint',
			),
		).resolves.toBe(OTHER_ACCESS_TOKEN);
		expect(new URLSearchParams(String(sent[1]?.body)).get('assertion')).toBe(
			OTHER_JWT,
		);
		await expect(
			build(keysOf({}, 'tenant-c'), 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);

		// The webhook secret option is the default tenant's too.
		const withSecret = keyBuilderOf(
			ringcentral({ webhookSecret: 'opt-token' }),
		);
		await expect(withSecret(keysOf({}), 'webhook')).resolves.toBe('opt-token');
		await expect(
			withSecret(
				keysOf({ webhook_signature: 'tenant-token' }, 'tenant-b'),
				'webhook',
			),
		).resolves.toBe('tenant-token');
	});

	it('sends a stored access token as is when no client id and secret are stored', async () => {
		await expect(
			keyBuilderOf(ringcentral())(
				keysOf({ api_key: ACCESS_TOKEN }),
				'endpoint',
			),
		).resolves.toBe(ACCESS_TOKEN);
	});

	it('signs in with OAuth at the authorize and token URLs, client id and secret as HTTP Basic', () => {
		const plugin = ringcentral({ authType: 'oauth_2' });
		expect(plugin.oauthConfig).toEqual({
			providerName: 'RingCentral',
			authUrl: 'https://platform.ringcentral.com/restapi/oauth/authorize',
			tokenUrl: 'https://platform.ringcentral.com/restapi/oauth/token',
			scopes: [],
			tokenAuthMethod: 'basic',
		});
		expect(plugin.oauthWebhookTenantLinkResolver?.(tokenAnswer())).toEqual({
			linkType: 'owner_id',
			externalId: '256440016',
		});
	});
});

describe('RingCentral requests', () => {
	it('lists SMS messages a page at a time and returns the next page link', async () => {
		const base =
			'https://platform.ringcentral.com/restapi/v1.0/account/37439510/extension/256440016/message-store';
		respond([
			[
				200,
				{
					uri: `${base}?messageType=SMS&page=2&perPage=2`,
					records: [
						{
							uri: `${base}/1724099032020`,
							id: 1724099032020,
							to: [{ phoneNumber: '+16505550100' }],
							from: { phoneNumber: '+14155550123' },
							type: 'SMS',
							creationTime: '2026-12-01T16:00:00.000Z',
							readStatus: 'Read',
							direction: 'Inbound',
							availability: 'Alive',
							subject: 'Is the 3 PM slot still free?',
							messageStatus: 'Received',
						},
					],
					paging: {
						page: 2,
						totalPages: 4,
						perPage: 2,
						totalElements: 8,
						pageStart: 2,
						pageEnd: 3,
					},
					navigation: {
						firstPage: { uri: `${base}?messageType=SMS&page=1&perPage=2` },
						previousPage: { uri: `${base}?messageType=SMS&page=1&perPage=2` },
						nextPage: { uri: `${base}?messageType=SMS&page=3&perPage=2` },
						lastPage: { uri: `${base}?messageType=SMS&page=4&perPage=2` },
					},
				},
			],
		]);
		const page = await createRingCentralOperation('messages.list')(
			context(ACCESS_TOKEN),
			{
				accountId: '~',
				extensionId: '~',
				messageType: ['SMS'],
				page: 2,
				perPage: 2,
			},
		);
		const url = new URL(String(sent[0]?.url));
		expect(url.origin + url.pathname).toBe(
			'https://platform.ringcentral.com/restapi/v1.0/account/~/extension/~/message-store',
		);
		expect(url.searchParams.getAll('messageType')).toEqual(['SMS']);
		expect(url.searchParams.get('page')).toBe('2');
		expect(url.searchParams.get('perPage')).toBe('2');
		expect(page?.records?.[0]?.subject).toBe('Is the 3 PM slot still free?');
		expect(page?.paging?.totalPages).toBe(4);
		expect(page?.navigation?.nextPage?.uri).toBe(
			`${base}?messageType=SMS&page=3&perPage=2`,
		);
	});

	it('sends an SMS with the documented JSON body', async () => {
		respond([
			[
				200,
				{
					id: 1724099032021,
					uri: 'https://platform.ringcentral.com/restapi/v1.0/account/37439510/extension/256440016/message-store/1724099032021',
					type: 'SMS',
					direction: 'Outbound',
					messageStatus: 'Queued',
					from: { phoneNumber: '+16505550100' },
					to: [{ phoneNumber: '+14155550123' }],
					subject: 'Your appointment is confirmed for 3 PM.',
				},
			],
		]);
		const result = await createRingCentralOperation('sms.send')(
			context(ACCESS_TOKEN),
			{
				accountId: '~',
				extensionId: '~',
				from: { phoneNumber: '+16505550100' },
				to: [{ phoneNumber: '+14155550123' }],
				text: 'Your appointment is confirmed for 3 PM.',
			},
		);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			'https://platform.ringcentral.com/restapi/v1.0/account/~/extension/~/sms',
		);
		expect(sent[0]?.headers.get('content-type')).toBe('application/json');
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			from: { phoneNumber: '+16505550100' },
			to: [{ phoneNumber: '+14155550123' }],
			text: 'Your appointment is confirmed for 3 PM.',
		});
		expect(result?.messageStatus).toBe('Queued');
		expect(ringcentralEndpointMeta['sms.send'].riskLevel).toBe('destructive');
	});

	it('deletes a message for good with purge and reads the 204', async () => {
		respond([[204, undefined]]);
		const result = await createRingCentralOperation('messages.delete')(
			context(ACCESS_TOKEN),
			{
				accountId: '~',
				extensionId: '~',
				messageId: '1724099032020',
				purge: true,
			},
		);
		expect(sent[0]?.method).toBe('DELETE');
		expect(sent[0]?.url).toBe(
			'https://platform.ringcentral.com/restapi/v1.0/account/~/extension/~/message-store/1724099032020?purge=true',
		);
		expect(sent[0]?.body).toBeUndefined();
		expect(result).toEqual({ success: true });
		expect(ringcentralEndpointMeta['messages.delete'].riskLevel).toBe(
			'destructive',
		);
	});

	it('downloads a call recording from the media host', async () => {
		respond([
			[
				200,
				new Uint8Array([0x49, 0x44, 0x33, 0x04, 0x00]),
				{ 'content-type': 'audio/mpeg' },
			],
		]);
		const file = await createRingCentralOperation('callRecordings.download')(
			context(ACCESS_TOKEN),
			{ accountId: '~', recordingId: '1724280101' },
		);
		expect(sent[0]?.url).toBe(
			'https://media.ringcentral.com/restapi/v1.0/account/~/recording/1724280101/content',
		);
		expect(sent[0]?.headers.get('authorization')).toBe(
			`Bearer ${ACCESS_TOKEN}`,
		);
		expect(file).toMatchObject({ contentType: 'audio/mpeg' });
	});

	it('encodes path values so an id cannot reach another route', async () => {
		respond([[200, { id: 1 }]]);
		await createRingCentralOperation('extensions.get')(context(ACCESS_TOKEN), {
			accountId: '~',
			extensionId: '../../account/~/extension',
		});
		expect(sent[0]?.url).toBe(
			'https://platform.ringcentral.com/restapi/v1.0/account/~/extension/..%2F..%2Faccount%2F~%2Fextension',
		);
	});
});

// RingCentral's SDK (ringcentral-extensible c579ea7, packages/core/src/Utils.ts:48-88,
// `getFormData`) sends every non-file field as JSON in one leading part named
// `request.json` (filename request.json, application/json) and each file as its own
// part named after its field. The fax guides ("Sending faxes", "Fax multipart
// formats") describe the same layout: a JSON root part, then the documents.
type Part = { name: string; filename: string; type: string; text: string };

async function partsOf(body: unknown): Promise<Part[]> {
	expect(body).toBeInstanceOf(FormData);
	const parts: Part[] = [];
	for (const [name, value] of (body as FormData).entries()) {
		if (typeof value === 'string') {
			parts.push({ name, filename: '', type: 'text/plain', text: value });
		} else {
			parts.push({
				name,
				filename: (value as File).name,
				type: value.type,
				text: await value.text(),
			});
		}
	}
	return parts;
}

function base64(text: string): string {
	return Buffer.from(text).toString('base64');
}

describe('RingCentral uploads (multipart, as the SDK builds them)', () => {
	it('sends a fax as a request.json part, then the document', async () => {
		// The JSON root and the attachment are the "Send a Fax Using multipart/mixed" example
		// of the "Fax multipart formats" guide. The spec has no response example; the body uses
		// FaxResponse fields with the values the "Sending faxes" guide reads (id, "Queued").
		respond([
			[
				200,
				{
					id: 1724099032040,
					uri: 'https://platform.ringcentral.com/restapi/v1.0/account/11112222/extension/22223333/message-store/1724099032040',
					type: 'Fax',
					direction: 'Outbound',
					messageStatus: 'Queued',
					faxResolution: 'High',
					to: [{ phoneNumber: '18005554567' }],
				},
			],
		]);
		const result = await createRingCentralOperation('fax.send')(
			context(ACCESS_TOKEN),
			{
				accountId: '11112222',
				extensionId: '22223333',
				to: [{ phoneNumber: '18005554567' }],
				faxResolution: 'High',
				sendTime: '2013-02-26T09:31:20.882Z',
				attachment: {
					base64: base64('Hello, World!'),
					filename: 'fax.txt',
					contentType: 'text/plain',
				},
			},
		);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			'https://platform.ringcentral.com/restapi/v1.0/account/11112222/extension/22223333/fax',
		);
		const parts = await partsOf(sent[0]?.body);
		expect(parts.map((part) => [part.name, part.filename, part.type])).toEqual([
			['request.json', 'request.json', 'application/json'],
			['attachment', 'fax.txt', 'text/plain'],
		]);
		expect(JSON.parse(parts[0]?.text ?? '')).toEqual({
			to: [{ phoneNumber: '18005554567' }],
			faxResolution: 'High',
			sendTime: '2013-02-26T09:31:20.882Z',
		});
		expect(parts[1]?.text).toBe('Hello, World!');
		expect(result?.messageStatus).toBe('Queued');
	});

	it('sends an MMS with the message fields as JSON and one part per image', async () => {
		respond([
			[
				200,
				{
					id: 1724099032050,
					type: 'SMS',
					direction: 'Outbound',
					messageStatus: 'Queued',
					from: { phoneNumber: '+16505550100' },
					to: [{ phoneNumber: '+14155550123' }],
				},
			],
		]);
		await createRingCentralOperation('sms.sendMms')(context(ACCESS_TOKEN), {
			accountId: '~',
			extensionId: '~',
			from: { phoneNumber: '+16505550100' },
			to: [{ phoneNumber: '+14155550123' }],
			text: 'Here is the floor plan.',
			attachments: [
				{
					base64: base64('first'),
					filename: 'floor-1.png',
					contentType: 'image/png',
				},
				{
					base64: base64('second'),
					filename: 'floor-2.png',
					contentType: 'image/png',
				},
			],
		});
		expect(sent[0]?.url).toBe(
			'https://platform.ringcentral.com/restapi/v1.0/account/~/extension/~/mms',
		);
		const parts = await partsOf(sent[0]?.body);
		expect(parts.map((part) => [part.name, part.filename])).toEqual([
			['request.json', 'request.json'],
			['attachments', 'floor-1.png'],
			['attachments', 'floor-2.png'],
		]);
		expect(JSON.parse(parts[0]?.text ?? '')).toEqual({
			from: { phoneNumber: '+16505550100' },
			to: [{ phoneNumber: '+14155550123' }],
			text: 'Here is the floor plan.',
		});
		expect(parts.slice(1).map((part) => part.text)).toEqual([
			'first',
			'second',
		]);
	});

	it('uploads a company greeting: type as JSON, the audio as `binary`', async () => {
		respond([
			[
				200,
				{
					uri: 'https://platform.ringcentral.com/restapi/v1.0/account/37439510/greeting/1306488004',
					id: '1306488004',
					type: 'Company',
					contentType: 'audio/wav',
					contentUri:
						'https://media.ringcentral.com/restapi/v1.0/account/37439510/greeting/1306488004/content',
				},
			],
		]);
		const result = await createRingCentralOperation('companyGreetings.upload')(
			context(ACCESS_TOKEN),
			{
				accountId: '~',
				type: 'Company',
				binary: {
					base64: base64('RIFF'),
					filename: 'main-menu.wav',
					contentType: 'audio/wav',
				},
			},
		);
		expect(sent[0]?.url).toBe(
			'https://platform.ringcentral.com/restapi/v1.0/account/~/greeting',
		);
		const parts = await partsOf(sent[0]?.body);
		expect(parts.map((part) => [part.name, part.filename, part.type])).toEqual([
			['request.json', 'request.json', 'application/json'],
			['binary', 'main-menu.wav', 'audio/wav'],
		]);
		expect(JSON.parse(parts[0]?.text ?? '')).toEqual({ type: 'Company' });
		expect(result?.id).toBe('1306488004');
	});

	it('uploads a user greeting for an answering rule, `apply` in the query', async () => {
		respond([
			[
				200,
				{
					uri: 'https://platform.ringcentral.com/restapi/v1.0/account/37439510/extension/256440016/greeting/1306488010',
					id: '1306488010',
					type: 'Voicemail',
					contentType: 'audio/wav',
				},
			],
		]);
		await createRingCentralOperation('userGreetings.upload')(
			context(ACCESS_TOKEN),
			{
				accountId: '~',
				extensionId: '~',
				apply: true,
				type: 'Voicemail',
				answeringRuleId: 'business-hours-rule',
				binary: {
					base64: base64('RIFF'),
					filename: 'voicemail.wav',
					contentType: 'audio/wav',
				},
			},
		);
		expect(sent[0]?.url).toBe(
			'https://platform.ringcentral.com/restapi/v1.0/account/~/extension/~/greeting?apply=true',
		);
		const parts = await partsOf(sent[0]?.body);
		expect(parts.map((part) => part.name)).toEqual(['request.json', 'binary']);
		expect(JSON.parse(parts[0]?.text ?? '')).toEqual({
			type: 'Voicemail',
			answeringRuleId: 'business-hours-rule',
		});
	});

	it('uploads an IVR prompt: name as JSON, the audio as `attachment`', async () => {
		respond([
			[
				200,
				{
					uri: 'https://platform.ringcentral.com/restapi/v1.0/account/37439510/ivr-prompts/1306489012',
					id: '1306489012',
					contentType: 'audio/mpeg',
					filename: 'welcome.mp3',
				},
			],
		]);
		await createRingCentralOperation('ivrPrompts.upload')(
			context(ACCESS_TOKEN),
			{
				accountId: '~',
				name: 'Welcome prompt',
				attachment: {
					base64: base64('ID3'),
					filename: 'welcome.mp3',
					contentType: 'audio/mpeg',
				},
			},
		);
		const parts = await partsOf(sent[0]?.body);
		expect(parts.map((part) => [part.name, part.filename])).toEqual([
			['request.json', 'request.json'],
			['attachment', 'welcome.mp3'],
		]);
		expect(JSON.parse(parts[0]?.text ?? '')).toEqual({
			name: 'Welcome prompt',
		});
	});

	it.each([
		['profileImage.upload', 'POST'],
		['profileImage.update', 'PUT'],
	] as const)(
		'%s sends the image as its only part and reads the 204',
		async (id, method) => {
			respond([[204, undefined]]);
			const result = await createRingCentralOperation(id)(
				context(ACCESS_TOKEN),
				{
					accountId: '~',
					extensionId: '~',
					image: {
						base64: base64('PNG'),
						filename: 'avatar.png',
						contentType: 'image/png',
					},
				},
			);
			expect(sent[0]?.method).toBe(method);
			expect(sent[0]?.url).toBe(
				'https://platform.ringcentral.com/restapi/v1.0/account/~/extension/~/profile-image',
			);
			const parts = await partsOf(sent[0]?.body);
			expect(
				parts.map((part) => [part.name, part.filename, part.type]),
			).toEqual([['image', 'avatar.png', 'image/png']]);
			expect(result).toEqual({ success: true });
		},
	);

	it('uploads a Team Messaging file with name and chat in the query and reads the list answer', async () => {
		// Query values and the answer are the "Posting a file to a chat" guide's sample
		// (developers.ringcentral.com/guide/team-messaging/posting/file-uploads): RingCentral
		// answers with a list, as the SDK's TMAddFile[] says, not the one object the spec shows.
		respond([
			[
				200,
				[
					{
						id: '100500',
						contentUri: 'http://somestorage.com/somefile.wav',
						name: 'My_music',
					},
				],
			],
		]);
		const result = await createRingCentralOperation('files.upload')(
			context(ACCESS_TOKEN),
			{
				name: 'cats.png',
				groupId: 367050754,
				body: {
					base64: base64('PNG'),
					filename: 'cats.png',
					contentType: 'image/png',
				},
			},
		);
		expect(sent[0]?.url).toBe(
			'https://platform.ringcentral.com/team-messaging/v1/files?groupId=367050754&name=cats.png',
		);
		const parts = await partsOf(sent[0]?.body);
		expect(parts.map((part) => [part.name, part.filename])).toEqual([
			['body', 'cats.png'],
		]);
		expect(result).toEqual([
			{
				id: '100500',
				contentUri: 'http://somestorage.com/somefile.wav',
				name: 'My_music',
			},
		]);
	});
});

describe('RingCentral errors', () => {
	it('keeps the error code and reason of a 404 (CMN-102) and drops the id sent', async () => {
		respond([
			[
				404,
				{
					errorCode: 'CMN-102',
					message: 'Resource for parameter [messageId] is not found',
					errors: [
						{
							errorCode: 'CMN-102',
							message: 'Resource for parameter [messageId] is not found',
							parameterName: 'messageId',
							parameterValue: '1724099039999',
						},
					],
				},
			],
		]);
		const error = await createRingCentralOperation('messages.get')(
			context(ACCESS_TOKEN),
			{ accountId: '~', extensionId: '~', messageId: '1724099039999' },
		).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		const apiError = error as ApiError;
		expect(apiError.status).toBe(404);
		expect(apiError.message).toBe(
			'RingCentral 404: CMN-102 Resource for parameter [messageId] is not found',
		);
		expect(JSON.stringify(apiError.body)).not.toContain('1724099039999');
		expect(JSON.stringify(apiError)).not.toContain(ACCESS_TOKEN);
	});

	it('retries a 429 (CMN-301) after Retry-After, then succeeds', async () => {
		jest.useFakeTimers({ doNotFake: ['nextTick', 'setImmediate'] });
		respond([
			[
				429,
				{
					errorCode: 'CMN-301',
					message: 'Request rate exceeded',
					errors: [{ errorCode: 'CMN-301', message: 'Request rate exceeded' }],
				},
				{ 'retry-after': '60', 'x-rate-limit-group': 'heavy' },
			],
			[200, { uri: 'x', records: [], paging: { page: 1 }, navigation: {} }],
		]);
		const call = createRingCentralOperation('callLog.list')(
			context(ACCESS_TOKEN),
			{ accountId: '~', extensionId: '~' },
		);
		await jest.advanceTimersByTimeAsync(59_000);
		expect(sent).toHaveLength(1);
		await jest.advanceTimersByTimeAsync(1_000);
		const result = await call;
		expect(sent).toHaveLength(2);
		expect(result?.records).toEqual([]);
	});

	it('stops retrying 429s after a minute of waiting in all, keeping the last retryAfter', async () => {
		jest.useFakeTimers({ doNotFake: ['nextTick', 'setImmediate'] });
		const limited: [number, unknown, Record<string, string>] = [
			429,
			{ errorCode: 'CMN-301', message: 'Request rate exceeded' },
			{ 'retry-after': '40' },
		];
		respond([limited, limited, limited]);
		const call = createRingCentralOperation('callLog.list')(
			context(ACCESS_TOKEN),
			{ accountId: '~', extensionId: '~' },
		).catch((error: unknown) => error);
		await jest.advanceTimersByTimeAsync(40_000);
		const error = await call;
		expect(sent).toHaveLength(2);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(429);
		expect((error as ApiError).retryAfter).toBe(40_000);
	});

	it('retries a 503 on a read after its Retry-After (errors guide), then succeeds', async () => {
		jest.useFakeTimers({ doNotFake: ['nextTick', 'setImmediate'] });
		respond([
			[
				503,
				{ errorCode: 'CMN-201', message: 'Service Temporary Unavailable' },
				{ 'retry-after': '5' },
			],
			[200, { uri: 'x', records: [], paging: { page: 1 }, navigation: {} }],
		]);
		const call = createRingCentralOperation('callLog.list')(
			context(ACCESS_TOKEN),
			{ accountId: '~', extensionId: '~' },
		);
		await jest.advanceTimersByTimeAsync(4_000);
		expect(sent).toHaveLength(1);
		await jest.advanceTimersByTimeAsync(1_000);
		await expect(call).resolves.toMatchObject({ records: [] });
		expect(sent).toHaveLength(2);
	});

	it('never resends an SMS after a 503, whatever Retry-After says (it may have gone out)', async () => {
		respond([
			[
				503,
				{ errorCode: 'CMN-201', message: 'Service Temporary Unavailable' },
				{ 'retry-after': '5' },
			],
		]);
		const error = await createRingCentralOperation('sms.send')(
			context(ACCESS_TOKEN),
			{
				accountId: '~',
				extensionId: '~',
				from: { phoneNumber: '+16505550100' },
				to: [{ phoneNumber: '+14155550123' }],
				text: 'Your appointment is confirmed for 3 PM.',
			},
		).catch((caught: unknown) => caught);
		expect(sent).toHaveLength(1);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(503);
		expect((error as ApiError).retryAfter).toBe(5_000);
	});
});

describe('RingCentral tokens per account, and the owner they store', () => {
	const STORED = {
		api_key: JWT,
		client_id: CLIENT_ID,
		client_secret: CLIENT_SECRET,
	};

	it('mints a new token from the same JWT after a 401 on a read, for core to retry with', async () => {
		respond([
			[200, tokenAnswer(ACCESS_TOKEN)],
			[200, tokenAnswer(OTHER_ACCESS_TOKEN)],
		]);
		const ctx = keysOf({ ...STORED }, 'acme');
		const build = keyBuilderOf(ringcentral());
		await expect(build(ctx, 'endpoint')).resolves.toBe(ACCESS_TOKEN);
		// Core calls this after a 401 on a read (a session ended before the token expired).
		const refresh = (ctx as unknown as { _refreshAuth: () => Promise<string> })
			._refreshAuth;
		await expect(refresh()).resolves.toBe(OTHER_ACCESS_TOKEN);
		// The refused token is gone; the new one is kept.
		await expect(build(ctx, 'endpoint')).resolves.toBe(OTHER_ACCESS_TOKEN);
		expect(sent).toHaveLength(2);
		expect(sent.every((call) => call.url === RINGCENTRAL_TOKEN_URL)).toBe(true);
	});

	it('keeps one token per account when two accounts of a tenant take turns', async () => {
		respond([
			[200, tokenAnswer(ACCESS_TOKEN)],
			[200, tokenAnswer(OTHER_ACCESS_TOKEN)],
		]);
		const build = keyBuilderOf(ringcentral());
		const first = keysOf({ ...STORED }, 'acme');
		const second = keysOf({ ...STORED, api_key: OTHER_JWT }, 'acme');
		await expect(build(first, 'endpoint')).resolves.toBe(ACCESS_TOKEN);
		await expect(build(second, 'endpoint')).resolves.toBe(OTHER_ACCESS_TOKEN);
		await expect(build(first, 'endpoint')).resolves.toBe(ACCESS_TOKEN);
		await expect(build(second, 'endpoint')).resolves.toBe(OTHER_ACCESS_TOKEN);
		expect(sent).toHaveLength(2);
	});

	it('stores the current owner when an account moves to another JWT and back', async () => {
		respond([
			[200, tokenAnswer(ACCESS_TOKEN)],
			[200, { ...tokenAnswer(OTHER_ACCESS_TOKEN), owner_id: '400131426008' }],
		]);
		const stored: Stored = { ...STORED };
		const ctx = keysOf(stored, 'acme');
		const build = keyBuilderOf(ringcentral());
		await build(ctx, 'endpoint');
		expect(stored.owner_id).toBe('256440016');
		stored.api_key = OTHER_JWT;
		await build(ctx, 'endpoint');
		expect(stored.owner_id).toBe('400131426008');
		// Back to the first JWT: its token is still cached, and its owner is stored again.
		stored.api_key = JWT;
		await build(ctx, 'endpoint');
		expect(stored.owner_id).toBe('256440016');
		expect(sent).toHaveLength(2);
	});

	it('tries the owner again after a failed write, and a failed read never fails the call', async () => {
		respond([[200, tokenAnswer()]]);
		const stored: Stored = { ...STORED };
		const ctx = keysOf(stored, 'acme');
		const write = ctx.keys.set_owner_id;
		let failures = 1;
		ctx.keys.set_owner_id = async (value) => {
			if (failures-- > 0) throw new Error('database is read-only');
			await write(value);
		};
		const build = keyBuilderOf(ringcentral());
		await expect(build(ctx, 'endpoint')).resolves.toBe(ACCESS_TOKEN);
		expect(stored.owner_id).toBeUndefined();
		await expect(build(ctx, 'endpoint')).resolves.toBe(ACCESS_TOKEN);
		expect(stored.owner_id).toBe('256440016');

		const reading = keysOf({ ...STORED }, 'globex');
		reading.keys.get_owner_id = async () => {
			throw new Error('connection reset');
		};
		await expect(build(reading, 'endpoint')).resolves.toBe(ACCESS_TOKEN);
	});

	it('leaves no part of a long JWT in the message when RingCentral quotes it back', async () => {
		const longJwt = `${JWT}.${'x'.repeat(640)}`;
		respond([
			[
				400,
				{
					error: 'invalid_grant',
					error_description: `Assertion ${longJwt} is expired`,
				},
			],
		]);
		const error = (await keyBuilderOf(ringcentral())(
			keysOf({ ...STORED, api_key: longJwt }),
			'endpoint',
		).catch((caught: unknown) => caught)) as Error;
		expect(error).toBeInstanceOf(AuthMissingError);
		expect(error.message).not.toContain(JWT.slice(0, 24));
		expect(error.message).toBe(
			'RingCentral token exchange 400: Assertion [REDACTED] is expired (invalid_grant)',
		);
	});
});

describe('RingCentral rate-limit penalties shared by a group', () => {
	const LIST = { accountId: '~', extensionId: '~' };
	const PAGE = { uri: 'x', records: [], paging: { page: 1 }, navigation: {} };
	const LIMITED = { errorCode: 'CMN-301', message: 'Request rate exceeded' };

	it('holds a second call in the same group until the penalty ends, and leaves other groups alone', async () => {
		jest.useFakeTimers({ doNotFake: ['nextTick', 'setImmediate'] });
		respond([
			[429, LIMITED, { 'retry-after': '30' }],
			[200, { id: 1 }],
			[200, PAGE],
			[200, PAGE],
		]);
		// callLog.list is in the Heavy group; account.get in Light.
		const first = createRingCentralOperation('callLog.list')(
			context(ACCESS_TOKEN),
			LIST,
		);
		await jest.advanceTimersByTimeAsync(10_000);
		const second = createRingCentralOperation('callLog.list')(
			context(ACCESS_TOKEN),
			LIST,
		);
		await createRingCentralOperation('account.get')(context(ACCESS_TOKEN), {
			accountId: '~',
		});
		await jest.advanceTimersByTimeAsync(19_000);
		// The 429 and the Light call; the Heavy call waits, so it can't restart the penalty.
		expect(sent).toHaveLength(2);
		await jest.advanceTimersByTimeAsync(1_000);
		await expect(first).resolves.toMatchObject({ records: [] });
		await expect(second).resolves.toMatchObject({ records: [] });
		expect(sent).toHaveLength(4);
	});

	it('fails without sending when the penalty is longer than the call may wait', async () => {
		// The clock stands still, so the 90 seconds left are exact (no runner pause can make it 89).
		jest.useFakeTimers({ doNotFake: ['nextTick', 'setImmediate'] });
		respond([[429, LIMITED, { 'retry-after': '90' }]]);
		const first = (await createRingCentralOperation('callLog.list')(
			context(ACCESS_TOKEN),
			LIST,
		).catch((caught: unknown) => caught)) as ApiError;
		expect(first.retryAfter).toBe(90_000);
		const second = (await createRingCentralOperation('callLog.list')(
			context(ACCESS_TOKEN),
			LIST,
		).catch((caught: unknown) => caught)) as ApiError;
		expect(sent).toHaveLength(1);
		expect(second).toBeInstanceOf(ApiError);
		expect(second.status).toBe(429);
		expect(second.message).toBe(
			'RingCentral 429: not sent; the Heavy rate-limit group is in its penalty interval for 90 more seconds (a request now would restart it)',
		);
		// Another token is another user: not held.
		respond([[200, PAGE]]);
		await createRingCentralOperation('callLog.list')(
			context(OTHER_ACCESS_TOKEN),
			LIST,
		);
		expect(sent).toHaveLength(2);
	});

	it("keeps the minute's budget when core runs the same read again after a server error", async () => {
		jest.useFakeTimers({ doNotFake: ['nextTick', 'setImmediate'] });
		const unavailable: [number, unknown, Record<string, string>] = [
			503,
			{ errorCode: 'CMN-201', message: 'Service Temporary Unavailable' },
			{ 'retry-after': '40' },
		];
		respond([
			unavailable,
			[500, { errorCode: 'CMN-201', message: 'Internal error' }],
			unavailable,
		]);
		// Core retries a read with the same ctx it called the endpoint with.
		const ctx = context(ACCESS_TOKEN);
		const run = async () =>
			(await createRingCentralOperation('callLog.list')(ctx, LIST).catch(
				(caught: unknown) => caught,
			)) as ApiError;
		const first = run();
		await jest.advanceTimersByTimeAsync(40_000);
		expect((await first).status).toBe(500);
		// 40 s are spent: another 40 s wait would pass the minute, so the 503 comes back at once.
		const second = await run();
		expect(second.status).toBe(503);
		expect(sent).toHaveLength(3);
	});
});

describe('RingCentral token, owner and penalty races (review 6)', () => {
	const STORED = {
		api_key: JWT,
		client_id: CLIENT_ID,
		client_secret: CLIENT_SECRET,
	};
	const THIRD_ACCESS_TOKEN = 'U1BCMDFUMDRKV1MwMXxzLFThirdTokenForRaceTests_w';
	const LIST = { accountId: '~', extensionId: '~' };
	const PAGE = { uri: 'x', records: [], paging: { page: 1 }, navigation: {} };
	const LIMITED = { errorCode: 'CMN-301', message: 'Request rate exceeded' };
	// `unknown` because the key-builder context is a plain object here.
	const refreshOf = (ctx: unknown) =>
		(ctx as { _refreshAuth: () => Promise<string> })._refreshAuth;

	it('a caller that joined an exchange keeps its fresh token when other accounts push it out of the cache', async () => {
		let release: (() => void) | undefined;
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (_input, init) => {
			const body = String(init?.body);
			sent.push({
				url: RINGCENTRAL_TOKEN_URL,
				method: 'POST',
				headers: new Headers(),
				body,
			});
			if (body.includes(JWT) && !release) {
				await new Promise<void>((done) => {
					release = done;
				});
			}
			return new Response(JSON.stringify(tokenAnswer()), {
				status: 200,
				headers: { 'content-type': 'application/json' },
			});
		});
		const resolve = createRingCentralTokenResolver();
		const credential = {
			jwt: JWT,
			clientId: CLIENT_ID,
			clientSecret: CLIENT_SECRET,
		};
		const first = resolve('acme', credential);
		const joined = resolve('acme', credential);
		// 256 other accounts fill the cache while acme's exchange is out.
		for (let index = 0; index < 256; index++) {
			await resolve(`tenant-${index}`, {
				jwt: OTHER_JWT,
				clientId: CLIENT_ID,
				clientSecret: CLIENT_SECRET,
			});
		}
		release?.();
		await expect(first).resolves.toMatchObject({ accessToken: ACCESS_TOKEN });
		await expect(joined).resolves.toMatchObject({ accessToken: ACCESS_TOKEN });
		expect(sent.filter((call) => String(call.body).includes(JWT))).toHaveLength(
			1,
		);
	});

	it('stores the owner again when it was cleared outside the plugin', async () => {
		respond([[200, tokenAnswer()]]);
		const stored: Stored = { ...STORED };
		const ctx = keysOf(stored, 'acme');
		const build = keyBuilderOf(ringcentral());
		await build(ctx, 'endpoint');
		expect(stored.owner_id).toBe('256440016');
		await ctx.keys.set_owner_id(null);
		await build(ctx, 'endpoint');
		expect(stored.owner_id).toBe('256440016');
		expect(sent).toHaveLength(1);
	});

	it("a refresh still holding the old client secret doesn't replace the token minted after a rotation", async () => {
		respond([
			[200, tokenAnswer(ACCESS_TOKEN)],
			[200, tokenAnswer(OTHER_ACCESS_TOKEN)],
			[200, tokenAnswer(THIRD_ACCESS_TOKEN)],
		]);
		const stored: Stored = { ...STORED };
		const build = keyBuilderOf(ringcentral());
		const before = keysOf(stored, 'acme');
		await expect(build(before, 'endpoint')).resolves.toBe(ACCESS_TOKEN);
		stored.client_secret = `${CLIENT_SECRET}rotated`;
		await expect(build(keysOf(stored, 'acme'), 'endpoint')).resolves.toBe(
			OTHER_ACCESS_TOKEN,
		);
		// A read that started before the rotation got a 401 and refreshes with the old secret.
		await expect(refreshOf(before)()).resolves.toBe(THIRD_ACCESS_TOKEN);
		await expect(build(keysOf(stored, 'acme'), 'endpoint')).resolves.toBe(
			OTHER_ACCESS_TOKEN,
		);
		expect(sent).toHaveLength(3);
	});

	it("a refresh of a JWT the account no longer holds doesn't store that JWT's owner", async () => {
		respond([
			[200, tokenAnswer(ACCESS_TOKEN)],
			[200, { ...tokenAnswer(OTHER_ACCESS_TOKEN), owner_id: '400131426008' }],
			[200, tokenAnswer(THIRD_ACCESS_TOKEN)],
		]);
		const stored: Stored = { ...STORED };
		const build = keyBuilderOf(ringcentral());
		const before = keysOf(stored, 'acme');
		await build(before, 'endpoint');
		stored.api_key = OTHER_JWT;
		await build(keysOf(stored, 'acme'), 'endpoint');
		expect(stored.owner_id).toBe('400131426008');
		// A read started with the first JWT gets a 401 and refreshes it.
		await expect(refreshOf(before)()).resolves.toBe(THIRD_ACCESS_TOKEN);
		expect(stored.owner_id).toBe('400131426008');
	});

	it('a token refreshed after a 401 still waits out the penalty its account earned', async () => {
		respond([
			[200, tokenAnswer(ACCESS_TOKEN)],
			[429, LIMITED, { 'retry-after': '90' }],
			[200, tokenAnswer(OTHER_ACCESS_TOKEN)],
			[200, PAGE],
		]);
		const build = keyBuilderOf(ringcentral());
		const endpointCtx = {
			...keysOf({ ...STORED }, 'acme'),
			options: {},
			db: {},
			$getAccountId: async () => '',
		};
		const key = await build(endpointCtx, 'endpoint');
		const list = (ctx: object) =>
			createRingCentralOperation('callLog.list')(
				ctx as RingCentralContext,
				LIST,
			).catch((caught: unknown) => caught) as Promise<ApiError>;
		expect((await list({ ...endpointCtx, key })).retryAfter).toBe(90_000);
		const fresh = await refreshOf(endpointCtx)();
		expect(fresh).toBe(OTHER_ACCESS_TOKEN);
		const held = await list({ ...endpointCtx, key: fresh });
		expect(held.status).toBe(429);
		expect(held.message).toMatch(
			/^RingCentral 429: not sent; the Heavy rate-limit group/,
		);
		// The exchange, the 429 and the refresh: the held call was never sent.
		expect(sent).toHaveLength(3);
	});

	it("keeps the minute's budget across core's retry with a refreshed token (Y64)", async () => {
		jest.useFakeTimers({ doNotFake: ['nextTick', 'setImmediate'] });
		respond([
			[429, LIMITED, { 'retry-after': '40' }],
			[401, { errorCode: 'TokenInvalid', message: 'Token not found' }],
			[429, LIMITED, { 'retry-after': '30' }],
			[200, PAGE],
		]);
		const ctx = context(ACCESS_TOKEN);
		const list = (callCtx: RingCentralContext) =>
			createRingCentralOperation('callLog.list')(callCtx, LIST).catch(
				(caught: unknown) => caught,
			) as Promise<ApiError>;
		const first = list(ctx);
		await jest.advanceTimersByTimeAsync(40_000);
		expect((await first).status).toBe(401);
		// Core retries a read after a 401 with `{ ...ctx, key: freshKey }`.
		const second = list({ ...ctx, key: OTHER_ACCESS_TOKEN });
		await jest.advanceTimersByTimeAsync(30_000);
		const error = await second;
		// 40 s are spent: a 30 s wait would pass the minute, so the 429 comes back at once.
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(30_000);
		expect(sent).toHaveLength(3);
	});
});

describe('RingCentral bulk deletes refuse an empty filter (Y92)', () => {
	const run = (id: string, input: Record<string, unknown>) =>
		createRingCentralOperation(id as 'callLog.deleteMany')(
			context(ACCESS_TOKEN),
			{ accountId: '~', extensionId: '~', ...input } as never,
		);

	it('refuses each bulk delete without its filter, before sending', async () => {
		respond([[204, undefined]]);
		await expect(run('callLog.deleteMany', {})).rejects.toThrow(
			'Invalid input for ringcentral callLog.deleteMany: give `dateTo`; an empty filter matches every record',
		);
		await expect(
			run('messages.deleteMany', { type: 'SMS', conversationId: [] }),
		).rejects.toThrow(
			'Invalid input for ringcentral messages.deleteMany: give `conversationId` or `dateTo`; an empty filter matches every record',
		);
		await expect(
			run('forwardingNumbers.deleteMany', { records: [] }),
		).rejects.toThrow(/give `records`/);
		expect(sent).toHaveLength(0);
	});

	it('refuses a misspelled filter name and sends a real filter', async () => {
		respond([[204, undefined]]);
		await expect(
			run('messages.deleteMany', { conversationIds: ['1234567890'] }),
		).rejects.toThrow(/Invalid input for ringcentral messages\.deleteMany/);
		expect(sent).toHaveLength(0);
		await run('messages.deleteMany', { conversationId: ['1234567890'] });
		expect(sent).toHaveLength(1);
		expect(new URL(sent[0]?.url ?? '').searchParams.get('conversationId')).toBe(
			'1234567890',
		);
	});
});

describe('RingCentral request shapes', () => {
	it('bridges a call party to the second call, named in the body (warm transfer)', async () => {
		respond([[200, { id: 'p-a0d17e6f0ed2fz18d6b28c7a2bd7cc000-2' }]]);
		await createRingCentralOperation('callParties.bridge')(
			context(ACCESS_TOKEN),
			{
				accountId: '~',
				telephonySessionId: 's-a0d17e6f0ed2fz18d6b28c7a2bd7cc000',
				partyId: 'p-a0d17e6f0ed2fz18d6b28c7a2bd7cc000-2',
				targetTelephonySessionId: 's-a0d17e6f0ed2fz18d6b28c7a2bd7cc001',
				targetPartyId: 'p-a0d17e6f0ed2fz18d6b28c7a2bd7cc001-1',
			},
		);
		expect(sent[0]?.url).toBe(
			'https://platform.ringcentral.com/restapi/v1.0/account/~/telephony/sessions/s-a0d17e6f0ed2fz18d6b28c7a2bd7cc000/parties/p-a0d17e6f0ed2fz18d6b28c7a2bd7cc000-2/bridge',
		);
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			telephonySessionId: 's-a0d17e6f0ed2fz18d6b28c7a2bd7cc001',
			partyId: 'p-a0d17e6f0ed2fz18d6b28c7a2bd7cc001-1',
		});
	});

	it('clears a contact attribute sent as null and leaves out the ones not sent', async () => {
		respond([[200, { id: 1053, lastName: 'Williams' }]]);
		await createRingCentralOperation('contacts.patch')(context(ACCESS_TOKEN), {
			accountId: '~',
			extensionId: '~',
			contactId: 1053,
			firstName: null,
			lastName: 'Williams',
		});
		expect(sent[0]?.method).toBe('PATCH');
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			firstName: null,
			lastName: 'Williams',
		});
	});

	it('reads a SCIM answer sent as application/scim+json', async () => {
		const user = {
			schemas: ['urn:ietf:params:scim:schemas:core:2.0:User'],
			id: '62264425016',
			userName: 'maria.lopez@acme.com',
			active: true,
		};
		respond([[201, user, { 'content-type': 'application/scim+json' }]]);
		await expect(
			createRingCentralOperation('scimUsers.create')(context(ACCESS_TOKEN), {
				schemas: ['urn:ietf:params:scim:schemas:core:2.0:User'],
				userName: 'maria.lopez@acme.com',
				name: { givenName: 'Maria', familyName: 'Lopez' },
				emails: [{ type: 'work', value: 'maria.lopez@acme.com' }],
			}),
		).resolves.toMatchObject({ id: '62264425016', active: true });
	});

	it("reads a media link's query as ordinary names, repeated ones in order", () => {
		const query = queryOf(
			new URL(
				'https://media.ringcentral.com/x?constructor=a&toString=b&tag=1&tag=2&tag=3',
			),
		);
		expect(Object.getPrototypeOf(query)).toBeNull();
		expect({ ...query }).toEqual({
			constructor: 'a',
			toString: 'b',
			tag: ['1', '2', '3'],
		});
	});

	it("scrubs a media link's own token from the error, though core hides it from the request", async () => {
		respond([
			[
				403,
				{
					errorCode: 'CMN-408',
					message: 'Token dl-private-token-91 has no access to this content',
				},
			],
		]);
		const error = (await createRingCentralOperation('media.download')(
			context(ACCESS_TOKEN),
			{
				url: 'https://media.ringcentral.com/restapi/v1.0/account/~/recording/40131/content?access_token=dl-private-token-91',
			},
		).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(
			'RingCentral 403: CMN-408 Token [REDACTED] has no access to this content',
		);
	});
});

describe('RingCentral scrub keeps its own words (Y49, Y78, Y79)', () => {
	it('keeps every word of the reason but the phone number, when short sent values collide with it', async () => {
		respond([
			[
				400,
				{
					errorCode: 'CMN-101',
					message:
						'Parameter [to] value is invalid: +14155550123 is not a US or CA number',
				},
			],
		]);
		const error = (await createRingCentralOperation('sms.send')(
			context(ACCESS_TOKEN),
			{
				accountId: '~',
				extensionId: '~',
				from: { phoneNumber: '+16505550100' },
				to: [{ phoneNumber: '+14155550123' }],
				text: 'is',
			},
		).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(
			'RingCentral 400: CMN-101 Parameter [to] value is invalid: [phone] is not a US or CA number',
		);
	});

	it('keeps an enum path value and the `~` default RingCentral quotes back (Y81)', async () => {
		respond([
			[
				404,
				{
					errorCode: 'CMN-102',
					message:
						'Profile image of size 195x195 is not found for extension ~ of account 400131426008',
				},
			],
		]);
		const error = (await createRingCentralOperation(
			'profileImage.downloadScaled',
		)(context(ACCESS_TOKEN), {
			accountId: '400131426008',
			extensionId: '~',
			scaleSize: '195x195',
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(
			'RingCentral 404: CMN-102 Profile image of size 195x195 is not found for extension ~ of account [REDACTED]',
		);
	});

	it('returns with the reason intact when a secret-named and a plain field are empty (Y91)', async () => {
		respond([
			[
				400,
				{
					errorCode: 'CMN-101',
					message: 'Parameter [from.phoneNumber] value is invalid: empty',
				},
			],
		]);
		const error = (await createRingCentralOperation('sms.send')(
			context(ACCESS_TOKEN),
			{
				accountId: '~',
				extensionId: '~',
				from: { phoneNumber: '' },
				to: [{ phoneNumber: '+14155550123' }],
				text: '',
			},
		).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(
			'RingCentral 400: CMN-101 Parameter [from.phoneNumber] value is invalid: empty',
		);
	});

	it('keeps plain numbers and scrubs a number sent as an id or a secret (Y98)', () => {
		const error = withoutRequestData(
			new ApiError(
				{
					method: 'POST',
					url: '/restapi/v1.0/account/{accountId}/a2p-sms/batches',
					body: { retentionPeriod: 40, ownerId: 7, pin: 4821 },
				},
				{
					url: 'https://platform.ringcentral.com/restapi/v1.0/account/~/a2p-sms/batches',
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: {
						errorCode: 'CMN-101',
						message:
							'retentionPeriod 40 is below the 40,000 minimum for owner 7 (pin 4821)',
					},
				},
				'Bad Request',
			),
		);
		expect(error.message).toBe(
			'RingCentral 400: CMN-101 retentionPeriod 40 is below the 40,000 minimum for owner [REDACTED] (pin [REDACTED])',
		);
	});

	it('still scrubs a short value sent as an id or in the path', async () => {
		respond([
			[
				404,
				{
					errorCode: 'CMN-102',
					message: 'Resource for parameter [messageId] is not found: 7',
				},
			],
		]);
		const error = (await createRingCentralOperation('messages.get')(
			context(ACCESS_TOKEN),
			{ accountId: '~', extensionId: '~', messageId: '7' },
		).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(
			'RingCentral 404: CMN-102 Resource for parameter [messageId] is not found: [REDACTED]',
		);
	});

	it('matches secret field names on whole segments only', () => {
		for (const name of [
			'apiKey',
			'accessToken',
			'client_secret',
			'password',
			'pin',
			'phoneNumber',
			'faxNumber',
			'extensionNumber',
			'verificationCode',
			'email',
			'to',
			'from',
		]) {
			expect([name, isRingCentralSecretField(name)]).toEqual([name, true]);
		}
		for (const name of [
			'keyword',
			'perPage',
			'page',
			'pageNumber',
			'countryCode',
			'maxTokens',
			'navigation',
			'tokenizer',
			'compass',
		]) {
			expect([name, isRingCentralSecretField(name)]).toEqual([name, false]);
		}
	});
});

describe('RingCentral array query values (Y112)', () => {
	const PAGE = { uri: 'x', records: [], paging: { page: 1 }, navigation: {} };

	it('repeats the name for an exploded array (messages.list messageType)', async () => {
		respond([[200, PAGE]]);
		await createRingCentralOperation('messages.list')(context(ACCESS_TOKEN), {
			accountId: '~',
			extensionId: '~',
			messageType: ['SMS', 'Fax'],
		});
		expect(new URL(sent[0]?.url ?? '').search).toBe(
			'?messageType=SMS&messageType=Fax',
		);
	});

	it('joins with commas where the spec sets explode: false (tasks.list status)', async () => {
		respond([[200, { records: [], navigation: {} }]]);
		await createRingCentralOperation('tasks.list')(context(ACCESS_TOKEN), {
			chatId: '1586847746',
			status: ['Pending', 'Completed'],
		});
		const query = new URL(sent[0]?.url ?? '').searchParams;
		expect(query.getAll('status')).toEqual(['Pending,Completed']);
	});
});
