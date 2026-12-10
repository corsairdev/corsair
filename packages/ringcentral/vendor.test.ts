// Literal requests and responses for RingCentral's REST API: routes, bodies and fields from
// RingCentral's API reference (developers.ringcentral.com/api-reference, the rc-platform.yml
// spec it is built from) and its guides: "JWT authentication flow", "Authorization code
// flow", "Rate limits", "Errors" and "Working with media content". No RingCentral account
// was used (build-only batch), so the payloads are the documented shapes, trimmed to the
// fields each test reads.
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { RINGCENTRAL_JWT_GRANT, RINGCENTRAL_TOKEN_URL } from './auth';
import { createRingCentralOperation } from './endpoints';
import { ringcentralEndpointMeta } from './endpoints/catalog';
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
