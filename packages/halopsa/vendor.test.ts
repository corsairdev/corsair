// Literal requests and responses for HaloPSA's API: routes, bodies and payloads from
// api.usehalo.com's reference pages and Halo's swagger, and, where the live API answered
// differently (12-08 trial instance), the real response trimmed to the fields the test reads.
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { makeHaloPSARequest } from './client';
import { createHaloPSAOperation } from './endpoints';
import type { HaloPSAContext } from './index';
import { halopsa, halopsaHost } from './index';

const HOST = 'northwind.halopsa.com';
const CLIENT_ID = 'c0a8f1e2-5b7d-4e19-9a3c-6f2d8b1e4a70';
const CLIENT_SECRET = 'halo-secret-91d3e7b2-4c5a-4f86-b0e9-2a7c1d5f3e84';
const TOKEN = 'halo-access-token-3f9a2c';

type Sent = { url: string; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

/** Answers the token endpoint with a token, and every API call with the next reply. */
function respond(
	replies: Array<[number, unknown, string?]>,
	token: [number, unknown] = [
		200,
		{
			access_token: TOKEN,
			token_type: 'Bearer',
			expires_in: 32400,
			scope: 'all',
		},
	],
) {
	let call = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const request = input instanceof Request ? input : undefined;
		const url = String(request?.url ?? input);
		sent.push({
			url,
			method: String(init?.method ?? request?.method ?? 'GET'),
			headers: new Headers(init?.headers ?? request?.headers),
			body: init?.body,
		});
		const [status, body, type] = url.includes('/auth/token')
			? token
			: (replies[Math.min(call++, replies.length - 1)] ?? [200, undefined]);
		if (body === undefined) return new Response(null, { status });
		if (body instanceof Uint8Array) {
			return new Response(body, {
				status,
				headers: { 'content-type': type ?? 'application/octet-stream' },
			});
		}
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': type ?? 'application/json' },
		});
	});
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

// `unknown` because the key builder is read off the plugin object without its generics.
type KeyBuilder = (ctx: unknown, source: string) => Promise<string>;

type Stored = Partial<
	Record<
		'api_key' | 'client_id' | 'client_secret' | 'host' | 'tenant' | 'scope',
		string
	>
>;

/** A key-builder context whose stored values are `stored`. */
function keysOf(stored: Stored, tenantId?: string) {
	const get = (name: keyof Stored) => async () => stored[name] ?? null;
	return {
		...(tenantId ? { tenantId } : {}),
		keys: {
			get_api_key: get('api_key'),
			get_client_id: get('client_id'),
			get_client_secret: get('client_secret'),
			get_host: get('host'),
			get_tenant: get('tenant'),
			get_scope: get('scope'),
		},
	};
}

function context(key: string, tenantId?: string): HaloPSAContext {
	return {
		key,
		options: {},
		...(tenantId ? { tenantId } : {}),
		db: {},
		$getAccountId: async () => '',
	} as unknown as HaloPSAContext;
}

/** The key a stored client credential for `host` resolves to (mints one token). */
async function boundKey(host = HOST, extra: Stored = {}, tenantId?: string) {
	const keyBuilder = halopsa().keyBuilder as unknown as KeyBuilder;
	return keyBuilder(
		keysOf(
			{ client_id: CLIENT_ID, client_secret: CLIENT_SECRET, host, ...extra },
			tenantId,
		),
		'endpoint',
	);
}

// The Ticket record from the "Create Ticket" reference page, trimmed.
const TICKET = {
	id: 1025,
	dateoccurred: '2026-10-06T09:30:15.482193Z',
	summary: 'Unable to log in to Outlook',
	status_id: 1,
	tickettype_id: 1,
	sla_id: 3,
	priority_id: 4,
	client_id: 12,
	client_name: 'Acme Corporation',
	site_id: 18,
	site_name: 'Head Office',
	user_id: 26,
	deleted: false,
};

describe('HaloPSA API, literal docs examples', () => {
	it('exchanges the stored Client ID and Secret for a token and sends it to the stored host', async () => {
		const keyBuilder = halopsa().keyBuilder as unknown as KeyBuilder;
		respond([[200, TICKET]]);
		const key = await keyBuilder(
			keysOf({
				client_id: CLIENT_ID,
				client_secret: CLIENT_SECRET,
				host: 'https://Acme.HaloPSA.com/',
			}),
			'endpoint',
		);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe('https://acme.halopsa.com/auth/token');
		expect(sent[0]?.headers.get('content-type')).toBe(
			'application/x-www-form-urlencoded',
		);
		expect(
			Object.fromEntries(new URLSearchParams(String(sent[0]?.body))),
		).toEqual({
			grant_type: 'client_credentials',
			client_id: CLIENT_ID,
			client_secret: CLIENT_SECRET,
			scope: 'all',
		});
		const ticket = await createHaloPSAOperation('tickets.get')(context(key), {
			id: 1025,
		});
		expect(sent[1]?.method).toBe('GET');
		expect(sent[1]?.url).toBe('https://acme.halopsa.com/api/Tickets/1025');
		expect(sent[1]?.headers.get('authorization')).toBe(`Bearer ${TOKEN}`);
		expect(ticket).toMatchObject({
			id: 1025,
			summary: 'Unable to log in to Outlook',
		});
	});

	it('mints one token per tenant and reuses it until it nears expiry', async () => {
		const keyBuilder = halopsa().keyBuilder as unknown as KeyBuilder;
		respond([]);
		const ctx = keysOf({
			client_id: CLIENT_ID,
			client_secret: CLIENT_SECRET,
			host: HOST,
		});
		const first = await keyBuilder(ctx, 'endpoint');
		const second = await keyBuilder(ctx, 'endpoint');
		expect(second).toBe(first);
		expect(sent.filter((s) => s.url.includes('/auth/token'))).toHaveLength(1);
		// A changed secret mints a new token.
		await keyBuilder(
			keysOf({ client_id: CLIENT_ID, client_secret: 'rotated', host: HOST }),
			'endpoint',
		);
		expect(sent.filter((s) => s.url.includes('/auth/token'))).toHaveLength(2);
	});

	it('names the stored Halo tenant on the token request and asks for the stored scopes', async () => {
		respond([]);
		await boundKey(HOST, {
			tenant: 'northwind',
			scope: 'read:tickets edit:tickets',
		});
		expect(sent[0]?.url).toBe(
			'https://northwind.halopsa.com/auth/token?tenant=northwind',
		);
		expect(new URLSearchParams(String(sent[0]?.body)).get('scope')).toBe(
			'read:tickets edit:tickets',
		);
	});

	it("uses the options for the default tenant only; a named tenant's stored values win", async () => {
		const plugin = halopsa({
			clientId: 'options-client',
			clientSecret: 'options-secret',
			host: 'options.halopsa.com',
		});
		const keyBuilder = plugin.keyBuilder as unknown as KeyBuilder;
		respond([]);
		const named = await keyBuilder(
			keysOf(
				{
					client_id: CLIENT_ID,
					client_secret: CLIENT_SECRET,
					host: 'acme.halopsa.com',
				},
				'acme',
			),
			'endpoint',
		);
		expect(sent[0]?.url).toBe('https://acme.halopsa.com/auth/token');
		expect(new URLSearchParams(String(sent[0]?.body)).get('client_id')).toBe(
			CLIENT_ID,
		);
		expect(JSON.parse(named)).toEqual({ key: TOKEN, host: 'acme.halopsa.com' });
		await keyBuilder(keysOf({}), 'endpoint');
		expect(sent[1]?.url).toBe('https://options.halopsa.com/auth/token');
		expect(new URLSearchParams(String(sent[1]?.body)).get('client_id')).toBe(
			'options-client',
		);
		// A named tenant with nothing stored never falls back to the options.
		await expect(
			keyBuilder(keysOf({}, 'globex'), 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
		// A stored host that differs from the host option is refused, not mixed.
		await expect(
			keyBuilder(keysOf({ host: 'acme.halopsa.com' }), 'endpoint'),
		).rejects.toThrow('HaloPSA credential belongs to a different instance');
		expect(sent).toHaveLength(2);
	});

	it('asks the account to connect again when Halo refuses the credential (live 401 invalid_client)', async () => {
		respond(
			[],
			[
				401,
				{
					error: 'invalid_client',
					error_description: 'The specified client credentials are invalid.',
				},
			],
		);
		const error = await boundKey().catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(AuthMissingError);
		expect(String(error)).not.toContain(CLIENT_SECRET);
	});

	it('accepts hosted and self-hosted instance hosts and refuses the rest', () => {
		expect(halopsaHost('https://Acme.HaloPSA.com/api')).toBe(
			'acme.halopsa.com',
		);
		expect(halopsaHost('corsairplugintest.trial.usehalo.com')).toBe(
			'corsairplugintest.trial.usehalo.com',
		);
		expect(halopsaHost('halo.northwind-traders.co.uk:8443')).toBe(
			'halo.northwind-traders.co.uk:8443',
		);
		expect(() => halopsaHost('http://acme.halopsa.com')).toThrow('use https');
		expect(() => halopsaHost('10.0.0.5')).toThrow('Invalid HaloPSA host');
		expect(() => halopsaHost('localhost')).toThrow('Invalid HaloPSA host');
		expect(() => halopsaHost('halo.corp.internal')).toThrow(
			'Invalid HaloPSA host',
		);
		expect(() => halopsaHost('acme.halopsa.com@evil.io')).toThrow(
			'Invalid HaloPSA host',
		);
	});

	it('cuts the host at the first path, query or fragment mark, and refuses an overlong one quickly', () => {
		expect(halopsaHost(`acme.halopsa.com#${'#'.repeat(250)}`)).toBe(
			'acme.halopsa.com',
		);
		const started = performance.now();
		expect(() => halopsaHost(`#${'#'.repeat(50_000)}\n`)).toThrow(
			'Invalid HaloPSA host',
		);
		expect(performance.now() - started).toBeLessThan(1_000);
	});

	it('pages tickets with pageinate, page_size and page_no and reads record_count', async () => {
		respond([
			[200, { page_no: 1, page_size: 50, record_count: 1, tickets: [TICKET] }],
		]);
		const page = await createHaloPSAOperation('tickets.list')(
			context(await boundKey()),
			{
				pageinate: true,
				page_size: 50,
				page_no: 1,
			},
		);
		const url = new URL(String(sent[1]?.url));
		expect(url.origin + url.pathname).toBe(`https://${HOST}/api/Tickets`);
		expect(Object.fromEntries(url.searchParams)).toEqual({
			pageinate: 'true',
			page_size: '50',
			page_no: '1',
		});
		expect(page).toMatchObject({ record_count: 1, tickets: [{ id: 1025 }] });
	});

	it('posts tickets as an array: the reference page create and status-update examples', async () => {
		respond([[201, { ...TICKET, id: 2334, summary: 'Printer Issue!' }]]);
		const created = await createHaloPSAOperation('tickets.createOrUpdate')(
			context(await boundKey()),
			{
				records: [
					{
						summary: 'Printer Issue!',
						details:
							'Can you help with our printer, it has stopped printing out unless we put paper in the bypass tray.',
						status_id: 1,
						tickettype_id: 1,
						team: '1st Line Support',
						category_1: 'Hardware>Printer',
					},
					{ id: 2334, status_id: 5 },
				],
			},
		);
		expect(sent[1]?.method).toBe('POST');
		expect(sent[1]?.url).toBe(`https://${HOST}/api/Tickets`);
		expect(JSON.parse(String(sent[1]?.body))).toEqual([
			{
				summary: 'Printer Issue!',
				details:
					'Can you help with our printer, it has stopped printing out unless we put paper in the bypass tray.',
				status_id: 1,
				tickettype_id: 1,
				team: '1st Line Support',
				category_1: 'Hardware>Printer',
			},
			{ id: 2334, status_id: 5 },
		]);
		expect(created).toMatchObject({ id: 2334, summary: 'Printer Issue!' });
	});

	it('posts an attachment as an array with its base64 data (reference page fields), and has no chat write', async () => {
		respond([
			[
				201,
				{
					id: 399,
					filename: 'f575f8a45e544e2caff55d77d913f52b.png',
					desc: 'attachmentname.png',
					content_type: 'image/png',
					ticket_id: 2155,
					showforusers: false,
				},
			],
		]);
		const record = {
			filename: 'attachmentname.png',
			data_base64: 'data:image/png;base64,iVBORw0KGgo=',
			ticket_id: 2155,
			type: 0,
			_uploading: true,
			showforusers: false,
		};
		const created = await createHaloPSAOperation('attachments.createOrUpdate')(
			context(await boundKey()),
			{ records: [record] },
		);
		expect(sent[1]?.method).toBe('POST');
		expect(sent[1]?.url).toBe(`https://${HOST}/api/Attachment`);
		expect(JSON.parse(String(sent[1]?.body))).toEqual([record]);
		expect(created).toMatchObject({ id: 399, desc: 'attachmentname.png' });
		// POST /Chat: Halo documents no body or record for it, so it is left out (X8).
		expect(Object.keys(halopsa().endpointMeta ?? {})).not.toContain(
			'chats.createOrUpdate',
		);
	});

	it('deletes by id and reads the deleted record back (live shape), or an empty answer', async () => {
		respond([
			[200, { id: 29, text: 'corsair-plugin-test' }],
			[200, undefined],
		]);
		const key = await boundKey();
		const deleted = await createHaloPSAOperation('tags.delete')(context(key), {
			id: 29,
		});
		expect(sent[1]?.method).toBe('DELETE');
		expect(sent[1]?.url).toBe(`https://${HOST}/api/Tags/29`);
		expect(deleted).toEqual({ id: 29, text: 'corsair-plugin-test' });
		const ticket = await createHaloPSAOperation('tickets.delete')(
			context(key),
			{
				id: 2334,
			},
		);
		expect(sent[2]?.url).toBe(`https://${HOST}/api/Tickets/2334`);
		expect(ticket).toEqual({ success: true });
	});

	it('sends queued outgoing message ids as a bare array', async () => {
		respond([[200, undefined]]);
		await createHaloPSAOperation('outgoingQueue.createOrUpdate')(
			context(await boundKey()),
			{ ids: [4182, 4183] },
		);
		expect(sent[1]?.url).toBe(`https://${HOST}/api/Outgoing`);
		expect(JSON.parse(String(sent[1]?.body))).toEqual([4182, 4183]);
	});

	it('refuses invoice lines without client_id before sending (live 400 without it)', async () => {
		respond([[400, 'Parameter client_id must be included']]);
		await expect(
			createHaloPSAOperation('invoices.listLines')(
				context(await boundKey()),
				{} as never,
			),
		).rejects.toThrow('Invalid input for halopsa invoices.listLines');
		expect(sent).toHaveLength(1);
	});

	it("keeps Halo's error sentence, a bare JSON string (live 400 shape)", async () => {
		respond([[400, 'Field kind must be specified']]);
		const key = await boundKey();
		// Without kind the call never leaves (Halo needs it, live).
		await expect(
			createHaloPSAOperation('fields.get')(context(key), { id: 137 } as never),
		).rejects.toThrow('Invalid input for halopsa fields.get');
		expect(sent).toHaveLength(1);
		const error = await createHaloPSAOperation('fields.get')(context(key), {
			id: 137,
			kind: 'S',
		}).catch((caught: unknown) => caught);
		expect(sent[1]?.url).toBe(`https://${HOST}/api/Field/137?kind=S`);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(400);
		expect((error as ApiError).message).toBe(
			'HaloPSA 400: Field kind must be specified',
		);
	});

	it('needs the ticket to read an action, and replaces an email address in the error (live 400)', async () => {
		respond([[400, 'No action found for jane.doe@northwindlabs.co']]);
		const key = await boundKey();
		// Without ticket_id the call never leaves: Halo answers 400 "ticket_id must be specified." (live).
		await expect(
			createHaloPSAOperation('actions.get')(context(key), { id: 3 } as never),
		).rejects.toThrow('Invalid input for halopsa actions.get');
		expect(sent).toHaveLength(1);
		const error = await createHaloPSAOperation('actions.get')(context(key), {
			id: 3,
			ticket_id: 2155,
		}).catch((caught: unknown) => caught);
		expect(sent[1]?.url).toBe(`https://${HOST}/api/Actions/3?ticket_id=2155`);
		expect((error as ApiError).message).toBe(
			'HaloPSA 400: No action found for [email]',
		);
		expect(JSON.stringify((error as ApiError).body)).not.toContain('jane.doe');
	});

	it('drops stored credentials from answers, at any depth, and keeps switches', async () => {
		respond([
			[
				200,
				{
					id: 12,
					name: 'Acme Corporation',
					teamviewerpassword: 'tv-pass-7731',
					api_access_clientsecret: 'acme-client-secret-55',
					show_users_forgot_password: true,
					sites: [
						{ id: 18, name: 'Head Office', teamviewerpassword: 'tv-pass-2210' },
					],
				},
			],
			[
				200,
				{
					id: 'c4e2a9f1-7b3d-4e58-a1c6-2f9d8b7e5a43',
					name: 'Ticket feed',
					payload_url: 'https://hooks.northwind.co/halo',
					basic_username: 'halo',
					basic_password: 'hook-pass-9081',
				},
			],
		]);
		const key = await boundKey();
		const client = await createHaloPSAOperation('clients.get')(context(key), {
			id: 12,
		});
		expect(client).toEqual({
			id: 12,
			name: 'Acme Corporation',
			show_users_forgot_password: true,
			sites: [{ id: 18, name: 'Head Office' }],
		});
		const hook = await createHaloPSAOperation('webhooks.get')(context(key), {
			id: 'c4e2a9f1-7b3d-4e58-a1c6-2f9d8b7e5a43',
		});
		expect(JSON.stringify(hook)).not.toContain('hook-pass-9081');
		expect(hook).toMatchObject({ basic_username: 'halo' });
	});

	it('drops integration keys, OAuth codes and link keys, and keeps a record key', async () => {
		respond([
			[
				200,
				{
					id: 2155,
					summary: 'Printer offline',
					_validation_key: 'f2a91c7e44b0',
					product_key: 'VK7JG-NPHTM-C97JM-9MPGT-3V66T',
					recaptcha_token: '03AFcWeA6x',
				},
			],
			[
				200,
				{
					id: 4,
					name: 'Jamie Patel',
					new_ncentral_key: 'ncentral-jwt-55c1',
					oauth_code_verifier: 'pkce-verifier-8e2f',
					agent_integration_credentials: [
						{ integration: 'Splashtop', token: 'st-91' },
					],
				},
			],
			[
				200,
				{ id: 9, ticket_id: 2155, key: 'b7f1d2c9-0a3e-4f55-8c21-6e9a7d4b1f03' },
			],
			[
				200,
				{
					id: 12,
					name: 'Acme Corporation',
					key: 3,
					new_servicenowkey: 'snow-key-17',
				},
			],
		]);
		const key = await boundKey();
		await expect(
			createHaloPSAOperation('tickets.get')(context(key), { id: 2155 }),
		).resolves.toEqual({ id: 2155, summary: 'Printer offline' });
		await expect(
			createHaloPSAOperation('agents.get')(context(key), { id: 4 }),
		).resolves.toEqual({ id: 4, name: 'Jamie Patel' });
		await expect(
			createHaloPSAOperation('closureConfirmations.get')(context(key), {
				id: 9,
			}),
		).resolves.toEqual({ id: 9, ticket_id: 2155 });
		await expect(
			createHaloPSAOperation('clients.get')(context(key), { id: 12 }),
		).resolves.toEqual({ id: 12, name: 'Acme Corporation', key: 3 });
	});

	it('needs approval for writes that set credentials, publish, approve, take payments or delete by flag', () => {
		const meta = halopsa().endpointMeta as Record<
			string,
			{ riskLevel: string }
		>;
		for (const id of [
			'sites.createOrUpdate',
			'assets.createOrUpdate',
			'reports.createOrUpdate',
			'dashboardLinks.createOrUpdate',
			'salesMailboxes.createOrUpdate',
			'suppliers.createOrUpdate',
			'chatProfiles.createOrUpdate',
			'topLevels.createOrUpdate',
			'fields.createOrUpdate',
			'fieldInfo.createOrUpdate',
			'items.createOrUpdate',
			'invoicePayments.createOrUpdate',
			'quotations.createOrUpdate',
			'purchaseOrders.createOrUpdate',
			'externalLinks.createOrUpdate',
			'kbArticles.createOrUpdate',
			'timesheets.createOrUpdate',
			'customTables.createOrUpdate',
			'attachments.createOrUpdate',
		]) {
			expect([id, meta[id]?.riskLevel]).toEqual([id, 'destructive']);
		}
		for (const id of [
			'tags.createOrUpdate',
			'statuses.createOrUpdate',
			'slas.createOrUpdate',
		]) {
			expect([id, meta[id]?.riskLevel]).toEqual([id, 'write']);
		}
	});

	it('downloads an attachment as a file', async () => {
		respond([[200, new Uint8Array([37, 80, 68, 70]), 'application/pdf']]);
		const file = await createHaloPSAOperation('attachments.get')(
			context(await boundKey()),
			{ id: 77 },
		);
		expect(sent[1]?.url).toBe(`https://${HOST}/api/Attachment/77`);
		expect(file).toMatchObject({ contentType: 'application/pdf' });
	});

	it("names the status itself, never the provider's status line", async () => {
		const key = await (async () => {
			respond([]);
			return boundKey();
		})();
		jest.restoreAllMocks();
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(null, {
				status: 404,
				statusText: 'No ticket for jane.smith@acme.co',
			}),
		);
		const error = await createHaloPSAOperation('tickets.get')(context(key), {
			id: 1025,
		}).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).statusText).toBe('Not Found');
		expect((error as ApiError).message).not.toContain('jane.smith');
	});

	it('shares one exchange between concurrent calls, for a new token and for a refusal', async () => {
		const keyBuilder = halopsa().keyBuilder as unknown as KeyBuilder;
		let exchanges = 0;
		const replies: Array<[number, unknown]> = [
			// The first token is already inside the one-minute refresh margin.
			[200, { access_token: 'halo-token-short', expires_in: 30 }],
			[200, { access_token: 'halo-token-next', expires_in: 32400 }],
			[401, { error: 'invalid_client' }],
		];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
			const [status, body] = replies[
				Math.min(exchanges++, replies.length - 1)
			] as [number, unknown];
			return new Response(JSON.stringify(body), {
				status,
				headers: { 'content-type': 'application/json' },
			});
		});
		const ctx = keysOf({
			client_id: CLIENT_ID,
			client_secret: CLIENT_SECRET,
			host: HOST,
		});
		expect(await keyBuilder(ctx, 'endpoint')).toContain('halo-token-short');
		const tokens = await Promise.all(
			[1, 2, 3, 4].map(() => keyBuilder(ctx, 'endpoint')),
		);
		expect(new Set(tokens).size).toBe(1);
		expect(tokens[0]).toContain('halo-token-next');
		expect(exchanges).toBe(2);
		// A revoked secret: the concurrent calls share the one refused exchange.
		const revoked = keysOf({
			client_id: CLIENT_ID,
			client_secret: 'revoked-secret',
			host: HOST,
		});
		const results = await Promise.allSettled(
			[1, 2, 3].map(() => keyBuilder(revoked, 'endpoint')),
		);
		expect(
			results.map((result) =>
				result.status === 'rejected' &&
				result.reason instanceof AuthMissingError
					? 'refused'
					: result.status,
			),
		).toEqual(['refused', 'refused', 'refused']);
		expect(exchanges).toBe(3);
	});

	it("drops a user's security-question answers and anything nested too deep to check", async () => {
		// `unknown` because the nested record is built level by level.
		let nested: Record<string, unknown> = { password: 'deep-pass-4410' };
		for (let level = 0; level < 20; level++) nested = { child: nested };
		respond([
			[
				200,
				{
					id: 41,
					name: 'Jane Doe',
					question1: 3,
					answer1: 'Northfield Primary',
					answer2: 'Rex',
					portal_layout: nested,
				},
			],
		]);
		const key = await boundKey();
		const user = await createHaloPSAOperation('users.get')(context(key), {
			id: 41,
		});
		expect(user).toMatchObject({
			id: 41,
			question1: 3,
		});
		const text = JSON.stringify(user);
		expect(text).not.toContain('Northfield');
		expect(text).not.toContain('Rex');
		expect(text).not.toContain('deep-pass-4410');
	});

	it('scrubs a query value core redacts on the error from an error body that quotes it', async () => {
		respond([[400, 'No feedback found for key fb-link-7c21e9']]);
		const key = await boundKey();
		const error = await makeHaloPSARequest(context(key), {
			method: 'GET',
			path: '/Feedback',
			query: { key: 'fb-link-7c21e9' },
		}).catch((caught: unknown) => caught);
		expect((error as ApiError).message).toBe(
			'HaloPSA 400: No feedback found for key [REDACTED]',
		);
		expect(JSON.stringify((error as ApiError).body)).not.toContain(
			'fb-link-7c21e9',
		);
	});

	it('drops a read-only field from a stock record passed back for a write', async () => {
		respond([[201, [{ id: 88 }]]]);
		const key = await boundKey();
		// A stock record as itemStock.get returns it, with the server-set quantity_issued.
		const readBack = {
			id: 88,
			item_id: 140,
			quantity_in: 12,
			quantity_issued: 3,
		};
		await createHaloPSAOperation('itemStock.createOrUpdate')(context(key), {
			records: [readBack],
		});
		expect(JSON.parse(String(sent[1]?.body))).toEqual([
			{ id: 88, item_id: 140, quantity_in: 12 },
		]);
	});
});
