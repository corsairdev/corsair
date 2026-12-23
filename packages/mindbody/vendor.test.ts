import { AuthMissingError } from 'corsair/core';
import {
	clearMindbodyStaffTokens,
	credentialOf,
	MINDBODY_PUSH_API_BASE,
	mindbodyErrorMessage,
} from './client';
import { createMindbodyOperation } from './endpoints';
import { mindbodyEndpointMeta } from './endpoints/catalog';
import type { MindbodyContext } from './index';
import { mindbody } from './index';

// Mindbody's own behaviour (developers.mindbodyonline.com/PublicDocumentation/V6): the API key in
// Api-Key, the business in SiteId, a staff user token from POST /usertoken/issue in Authorization;
// the Webhooks API on mb-api.mindbodyonline.com with the API key only.

const KEY = '3c9f0e2a7b4d4f18a6e15c2d9b07f4e1';
const LOGIN = { staffUsername: 'frontdesk', staffPassword: 'Sunrise-Lotus-42' };

type Call = {
	url: URL;
	method: string;
	headers: Record<string, string>;
	// `unknown` because each call's JSON body differs.
	body: unknown;
};

let calls: Call[] = [];

/** Answers each fetch with the next reply in order (the last one repeats). */
function replies(
	...answers: Array<{
		status: number;
		// `unknown` because each case answers its own JSON body.
		body?: unknown;
	}>
) {
	let index = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		calls.push({
			url: new URL(String(input)),
			method: init?.method ?? 'GET',
			headers,
			body: typeof init?.body === 'string' ? JSON.parse(init.body) : undefined,
		});
		const answer = answers[Math.min(index++, answers.length - 1)];
		return new Response(
			answer?.body === undefined ? null : JSON.stringify(answer.body),
			{
				status: answer?.status ?? 200,
				headers:
					answer?.body === undefined
						? {}
						: { 'content-type': 'application/json' },
			},
		);
	});
}

function ctx(
	bound: Record<string, string>,
	extra: Partial<Record<'tenantId', string>> & {
		options?: Record<string, string>;
		// `unknown` because a test fills only the key store methods it needs.
		keys?: Record<string, unknown>;
	} = {},
): MindbodyContext {
	return {
		key: JSON.stringify({ key: KEY, ...bound }),
		options: extra.options ?? {},
		tenantId: extra.tenantId,
		keys: extra.keys,
		db: {},
		endpoints: {},
		$getAccountId: async () => 'test-account',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as MindbodyContext;
}

const TOKEN = 'f0a3c2e9b8d74c15a6e2f9d0c3b7a1e5';
const ISSUED = {
	status: 200,
	body: {
		TokenType: 'Bearer',
		AccessToken: TOKEN,
		Expires: '2026-12-10T09:00:00',
	},
};

beforeEach(() => {
	calls = [];
	clearMindbodyStaffTokens();
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('Mindbody credential', () => {
	it('sends the API key, the site and a User-Agent; no Authorization without a staff login', async () => {
		replies({ status: 200, body: { Locations: [] } });
		await createMindbodyOperation('sites.listLocations')(
			ctx({ siteId: '-99' }),
			{},
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.url.href).toBe(
			'https://api.mindbodyonline.com/public/v6/site/locations',
		);
		expect(calls[0]?.headers['api-key']).toBe(KEY);
		expect(calls[0]?.headers.siteid).toBe('-99');
		expect(calls[0]?.headers['user-agent']).toMatch(/Corsair/);
		expect(calls[0]?.headers.authorization).toBeUndefined();
	});

	it('issues a staff user token once and sends it on every call', async () => {
		replies(ISSUED, { status: 200, body: { Clients: [] } });
		const list = createMindbodyOperation('clients.list');
		await list(ctx({ siteId: '-99', ...LOGIN }), { searchText: 'raman' });
		await list(ctx({ siteId: '-99', ...LOGIN }), { limit: 10 });
		expect(calls.map((c) => `${c.method} ${c.url.pathname}`)).toEqual([
			'POST /public/v6/usertoken/issue',
			'GET /public/v6/client/clients',
			'GET /public/v6/client/clients',
		]);
		expect(calls[0]?.body).toEqual({
			Username: LOGIN.staffUsername,
			Password: LOGIN.staffPassword,
		});
		expect(calls[0]?.headers.siteid).toBe('-99');
		expect(calls[1]?.headers.authorization).toBe(TOKEN);
		expect(calls[2]?.headers.authorization).toBe(TOKEN);
		expect(calls[1]?.url.searchParams.get('request.searchText')).toBe('raman');
	});

	it("pages with limit and offset: the second page asks from the first page's size on", async () => {
		const client = (Id: string, FirstName: string) => ({
			Id,
			FirstName,
			LastName: 'Okafor',
		});
		replies(
			{
				status: 200,
				body: {
					PaginationResponse: {
						RequestedLimit: 2,
						RequestedOffset: 0,
						PageSize: 2,
						TotalResults: 3,
					},
					Clients: [client('100015', 'Maya'), client('100016', 'Ines')],
				},
			},
			{
				status: 200,
				body: {
					PaginationResponse: {
						RequestedLimit: 2,
						RequestedOffset: 2,
						PageSize: 1,
						TotalResults: 3,
					},
					Clients: [client('100017', 'Theo')],
				},
			},
		);
		const list = createMindbodyOperation('clients.list');
		const first = await list(ctx({ siteId: '-99' }), { limit: 2, offset: 0 });
		const second = await list(ctx({ siteId: '-99' }), {
			limit: 2,
			offset: first.PaginationResponse?.PageSize ?? 0,
		});
		expect(calls.map((c) => c.url.searchParams.get('request.offset'))).toEqual([
			'0',
			'2',
		]);
		expect(calls.map((c) => c.url.searchParams.get('request.limit'))).toEqual([
			'2',
			'2',
		]);
		expect(first.Clients?.map((c) => c.Id)).toEqual(['100015', '100016']);
		expect(second.Clients?.map((c) => c.Id)).toEqual(['100017']);
		expect(second.PaginationResponse?.RequestedOffset).toBe(2);
	});

	it('shares one token request between concurrent calls', async () => {
		replies(ISSUED, { status: 200, body: { Clients: [] } });
		const list = createMindbodyOperation('clients.list');
		await Promise.all([
			list(ctx({ siteId: '-99', ...LOGIN }), {}),
			list(ctx({ siteId: '-99', ...LOGIN }), {}),
		]);
		expect(
			calls.filter((c) => c.url.pathname.endsWith('/usertoken/issue')),
		).toHaveLength(1);
	});

	it('issues a new token once when Mindbody refuses the cached one', async () => {
		const refused = {
			status: 401,
			body: {
				Error: {
					Message: 'Authorization token expired.',
					Code: 'DeniedAccess',
				},
			},
		};
		replies(
			ISSUED,
			refused,
			{ status: 200, body: { ...ISSUED.body, AccessToken: 'b'.repeat(32) } },
			{ status: 200, body: { Clients: [] } },
		);
		await createMindbodyOperation('clients.list')(
			ctx({ siteId: '-99', ...LOGIN }),
			{},
		);
		expect(calls.map((c) => c.url.pathname.split('/').pop())).toEqual([
			'issue',
			'clients',
			'issue',
			'clients',
		]);
		expect(calls[3]?.headers.authorization).toBe('b'.repeat(32));
	});

	it('stops after one new token: a second 401 reaches the caller', async () => {
		const refused = {
			status: 401,
			body: {
				Error: {
					Message: 'Staff member lacks permission.',
					Code: 'DeniedAccess',
				},
			},
		};
		replies(ISSUED, refused, ISSUED, refused);
		await expect(
			createMindbodyOperation('clients.list')(
				ctx({ siteId: '-99', ...LOGIN }),
				{},
			),
		).rejects.toMatchObject({ status: 401 });
		expect(calls).toHaveLength(4);
	});

	it('names the staff login when Mindbody refuses it, without the password', async () => {
		replies({
			status: 401,
			body: {
				Error: {
					Message: `Invalid credentials for ${LOGIN.staffUsername} / ${LOGIN.staffPassword}`,
					Code: 'DeniedAccess',
				},
			},
		});
		const error = await createMindbodyOperation('clients.list')(
			ctx({ siteId: '-99', ...LOGIN }),
			{},
		).catch((e: unknown) => e);
		expect(String(error)).toMatch(
			/staff login \(staff_username, staff_password\)/,
		);
		expect(String(error)).toMatch(/DeniedAccess/);
		expect(String(error)).not.toContain(LOGIN.staffPassword);
		expect(String(error)).not.toContain(LOGIN.staffUsername);
	});

	it('keeps one token per login: another site gets its own', async () => {
		const clients = { status: 200, body: { Clients: [] } };
		replies(ISSUED, clients, ISSUED, clients);
		const list = createMindbodyOperation('clients.list');
		await list(ctx({ siteId: '-99', ...LOGIN }), {});
		await list(ctx({ siteId: '5734', ...LOGIN }), {});
		expect(
			calls.filter((c) => c.url.pathname.endsWith('/usertoken/issue')),
		).toHaveLength(2);
	});

	it('sends Webhooks API routes to mb-api with the API key only', async () => {
		replies({ status: 200, body: { items: [] } });
		await createMindbodyOperation('webhookSubscriptions.list')(
			ctx({ siteId: '-99', ...LOGIN }),
			{},
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.url.href).toBe(
			`${MINDBODY_PUSH_API_BASE}/push/api/v1/subscriptions`,
		);
		expect(calls[0]?.headers['api-key']).toBe(KEY);
		expect(calls[0]?.headers.siteid).toBeUndefined();
		expect(calls[0]?.headers.authorization).toBeUndefined();
	});

	it('applies the options to the default tenant only (rule 13)', () => {
		const options = { siteId: '-99', ...LOGIN };
		const bare = { key: KEY, options };
		expect(credentialOf(bare)).toEqual({ key: KEY, siteId: '-99', ...LOGIN });
		expect(() => credentialOf({ ...bare, tenantId: 'harbor' })).toThrow(
			AuthMissingError,
		);
	});

	it('refuses a site that differs from the siteId option, and a site id that is not a number', () => {
		expect(() =>
			credentialOf({
				key: JSON.stringify({ key: KEY, siteId: '5734' }),
				options: { siteId: '-99' },
			}),
		).toThrow('different site');
		expect(() =>
			credentialOf({
				key: JSON.stringify({ key: KEY, siteId: '-99\r\nX-Evil: 1' }),
				options: {},
			}),
		).toThrow('Invalid Mindbody site id');
	});
});

describe('Mindbody errors', () => {
	it("reads the Public API's Error object and the Webhooks API's errors list", () => {
		expect(
			mindbodyErrorMessage(401, 'Unauthorized', {
				Error: { Message: 'Invalid API key', Code: 'DeniedAccess' },
			}),
		).toBe('Mindbody 401: DeniedAccess: Invalid API key');
		// The Webhooks API's live answer before the developer account is approved (2026-12-09).
		expect(
			mindbodyErrorMessage(401, 'Unauthorized', {
				Errors: [
					{
						ErrorCode: 14030002,
						ErrorMessage:
							'Your developer account must be activated before you can use this API',
						ErrorType: 'developerAccountNotActive',
					},
				],
			}),
		).toBe(
			'Mindbody 401: developerAccountNotActive: Your developer account must be activated before you can use this API',
		);
		// Its reference writes the same fields in camelCase.
		expect(
			mindbodyErrorMessage(404, 'Not Found', {
				errors: [
					{
						errorType: 'resourceNotFound',
						errorMessage: 'Subscription not found',
					},
				],
			}),
		).toBe('Mindbody 404: resourceNotFound: Subscription not found');
	});
});

describe('Mindbody answers', () => {
	it('leaves stored card numbers, gift card barcodes and livestream links out (X68)', async () => {
		replies(
			{
				status: 200,
				body: {
					Clients: [
						{
							Id: '100015642',
							ClientCreditCard: {
								CardNumber: '4111111111111111',
								LastFour: '1111',
							},
						},
					],
				},
			},
			{
				status: 200,
				body: {
					Sales: [
						{
							Id: 1,
							PurchasedItems: [{ Id: 2, GiftCardBarcodeId: 'GC-48210-7731' }],
						},
					],
				},
			},
			{
				status: 200,
				body: {
					Classes: [
						{ Id: 41872, VirtualStreamLink: 'https://stream.acme.com/x' },
					],
				},
			},
		);
		const clients = await createMindbodyOperation('clients.list')(
			ctx({ siteId: '-99' }),
			{},
		);
		const sales = await createMindbodyOperation('sales.list')(
			ctx({ siteId: '-99' }),
			{},
		);
		const classes = await createMindbodyOperation('classes.list')(
			ctx({ siteId: '-99' }),
			{},
		);
		expect(clients).toEqual({
			Clients: [{ Id: '100015642', ClientCreditCard: { LastFour: '1111' } }],
		});
		expect(sales).toEqual({ Sales: [{ Id: 1, PurchasedItems: [{ Id: 2 }] }] });
		expect(classes).toEqual({ Classes: [{ Id: 41872 }] });
	});

	it("stores a new subscription's signing key on the tenant and leaves it out (X71)", async () => {
		const signingKey = 'AbCdEf0123456789AbCdEf0123456789';
		let stored: string | null = 'OldKey0123456789OldKey0123456789';
		const keys = {
			get_webhook_signature: async () => stored,
			set_webhook_signature: async (value: string) => {
				stored = value;
			},
		};
		replies({
			status: 200,
			body: {
				subscriptionId: '3f0e6a2c-8b1d-4c7e-9a52-1d2e3f4a5b6c',
				status: 'PendingActivation',
				messageSignatureKey: signingKey,
			},
		});
		const created = await createMindbodyOperation(
			'webhookSubscriptions.create',
		)(ctx({ siteId: '-99' }, { keys }), {
			eventIds: ['client.created'],
			eventSchemaVersion: 1,
			webhookUrl: 'https://hooks.studio.acme.com/mindbody',
		});
		expect(created).toEqual({
			subscriptionId: '3f0e6a2c-8b1d-4c7e-9a52-1d2e3f4a5b6c',
			status: 'PendingActivation',
			signatureKeyStored: true,
		});
		expect(stored).toBe(`OldKey0123456789OldKey0123456789 ${signingKey}`);
		expect(JSON.stringify(created)).not.toContain(signingKey);
	});

	it('says when the signing key could not be stored, and still leaves it out', async () => {
		replies({
			status: 200,
			body: { subscriptionId: 'x', messageSignatureKey: 'k'.repeat(32) },
		});
		const created = await createMindbodyOperation(
			'webhookSubscriptions.create',
		)(ctx({ siteId: '-99' }), {
			eventIds: ['client.created'],
			eventSchemaVersion: 1,
			webhookUrl: 'https://h.acme.com',
		});
		expect(created).toEqual({ subscriptionId: 'x', signatureKeyStored: false });
	});

	it('keeps both signing keys when two subscriptions are created at once', async () => {
		const first = 'FirstKey0123456789FirstKey012345';
		const second = 'SecondKey0123456789SecondKey0123';
		// Set only inside the key store below, so TypeScript must not narrow it to null.
		let stored = null as string | null;
		const later = () => new Promise((done) => setTimeout(done, 5));
		const keys = {
			get_webhook_signature: async () => {
				await later();
				return stored;
			},
			set_webhook_signature: async (value: string) => {
				await later();
				stored = value;
			},
		};
		replies(
			{
				status: 200,
				body: { subscriptionId: 'a', messageSignatureKey: first },
			},
			{
				status: 200,
				body: { subscriptionId: 'b', messageSignatureKey: second },
			},
		);
		const create = createMindbodyOperation('webhookSubscriptions.create');
		const input = {
			eventIds: ['client.created'],
			eventSchemaVersion: 1,
			webhookUrl: 'https://hooks.studio.acme.com/mindbody',
		};
		const created = await Promise.all([
			create(ctx({ siteId: '-99' }, { keys }), input),
			create(ctx({ siteId: '-99' }, { keys }), input),
		]);
		expect(created.map((item) => item.signatureKeyStored)).toEqual([
			true,
			true,
		]);
		expect(stored?.split(' ').sort()).toEqual([first, second].sort());
	});

	it('writes the signing key again when another writer replaced it', async () => {
		const signingKey = 'AbCdEf0123456789AbCdEf0123456789';
		const other = 'OtherKey0123456789OtherKey012345';
		let stored: string | null = null;
		let writes = 0;
		const keys = {
			get_webhook_signature: async () => stored,
			set_webhook_signature: async (value: string) => {
				writes++;
				// The first write is replaced by another process's, made from the old value.
				stored = writes === 1 ? other : value;
			},
		};
		replies({
			status: 200,
			body: { subscriptionId: 'x', messageSignatureKey: signingKey },
		});
		const created = await createMindbodyOperation(
			'webhookSubscriptions.create',
		)(ctx({ siteId: '-99' }, { keys }), {
			eventIds: ['client.created'],
			eventSchemaVersion: 1,
			webhookUrl: 'https://hooks.studio.acme.com/mindbody',
		});
		expect(created).toEqual({ subscriptionId: 'x', signatureKeyStored: true });
		expect(stored).toBe(`${other} ${signingKey}`);
		expect(writes).toBe(2);
	});

	it('scrubs a failed PushApiResult message like an error body', async () => {
		const subscriptionId = '3f0e6a2c-8b1d-4c7e-9a52-1d2e3f4a5b6c';
		replies({
			status: 200,
			body: {
				isSuccess: false,
				errorInformation: [
					{
						errorType: 'resourceNotFound',
						errorMessage: `No subscription ${subscriptionId} for owner@studio.acme.com or +1 415 555 0142`,
					},
				],
				value: null,
			},
		});
		const failure = createMindbodyOperation('webhookSubscriptions.get')(
			ctx({ siteId: '-99' }),
			{ subscriptionId },
		);
		await expect(failure).rejects.toThrow(
			'Mindbody webhookSubscriptions.get failed: resourceNotFound: No subscription [REDACTED] for [email] or [phone]',
		);
	});

	it('unwraps a PushApiResult answer and throws on a failed one', async () => {
		replies(
			{
				status: 200,
				body: { isSuccess: true, errorInformation: [], value: { items: [] } },
			},
			{
				status: 200,
				body: {
					isSuccess: false,
					errorInformation: [
						{ errorType: 'resourceNotFound', errorMessage: 'Not found' },
					],
					value: null,
				},
			},
		);
		await expect(
			createMindbodyOperation('webhookSubscriptions.list')(
				ctx({ siteId: '-99' }),
				{},
			),
		).resolves.toEqual({ items: [] });
		await expect(
			createMindbodyOperation('webhookSubscriptions.get')(
				ctx({ siteId: '-99' }),
				{
					subscriptionId: '3f0e6a2c-8b1d-4c7e-9a52-1d2e3f4a5b6c',
				},
			),
		).rejects.toThrow('resourceNotFound: Not found');
	});

	it('reads the wrapper in PascalCase too', async () => {
		replies(
			{
				status: 200,
				body: { IsSuccess: true, ErrorInformation: [], Value: { items: [] } },
			},
			{
				status: 200,
				body: {
					IsSuccess: false,
					ErrorInformation: [
						{ ErrorType: 'invalidEventId', ErrorMessage: 'Unknown event' },
					],
					Value: null,
				},
			},
		);
		await expect(
			createMindbodyOperation('webhookSubscriptions.list')(
				ctx({ siteId: '-99' }),
				{},
			),
		).resolves.toEqual({ items: [] });
		await expect(
			createMindbodyOperation('webhookSubscriptions.list')(
				ctx({ siteId: '-99' }),
				{},
			),
		).rejects.toThrow('invalidEventId: Unknown event');
	});

	it('takes the bodiless 200 of a contact log delete (live answer)', async () => {
		replies({ status: 200 });
		await expect(
			createMindbodyOperation('clients.deleteContactLog')(
				ctx({ siteId: '-99' }),
				{
					clientId: '100015642',
					contactLogId: 74375,
				},
			),
		).resolves.toEqual({ success: true });
		expect(calls[0]?.method).toBe('DELETE');
		expect(calls[0]?.url.searchParams.get('request.contactLogId')).toBe(
			'74375',
		);
	});

	it('takes a direct debit delete with or without a body', async () => {
		replies({ status: 200 }, { status: 200, body: {} });
		const remove = createMindbodyOperation('clients.deleteDirectDebitInfo');
		await expect(
			remove(ctx({ siteId: '-99' }), { clientId: '100015642' }),
		).resolves.toEqual({
			success: true,
		});
		await expect(
			remove(ctx({ siteId: '-99' }), { clientId: '100015642' }),
		).resolves.toEqual({});
	});

	it('checks ContactMethod before sending (Mindbody refuses other values)', async () => {
		replies({ status: 200, body: {} });
		await expect(
			createMindbodyOperation('clients.updateContactLog')(
				ctx({ siteId: '-99' }),
				{
					Id: 74375,
					ContactMethod: 'Carrier pigeon',
				} as never,
			),
		).rejects.toThrow('Invalid input for mindbody clients.updateContactLog');
		expect(calls).toHaveLength(0);
	});

	it('returns null for a client with no direct debit details (live answer)', async () => {
		replies({ status: 200, body: null });
		await expect(
			createMindbodyOperation('clients.getDirectDebitInfo')(
				ctx({ siteId: '-99' }),
				{
					clientId: '100015642',
				},
			),
		).resolves.toBeNull();
	});
});

describe('Mindbody key builder', () => {
	// `unknown` because the test calls the builder with a partial context.
	type Builder = (
		ctx: unknown,
		source: 'endpoint' | 'webhook',
	) => Promise<string>;
	const builderOf = (plugin: ReturnType<typeof mindbody>) =>
		plugin.keyBuilder as unknown as Builder;

	it('binds the stored key, site and staff login into one value', async () => {
		const value = await builderOf(mindbody())(
			{
				keys: {
					get_api_key: async () => KEY,
					get_site_id: async () => '5734',
					get_staff_username: async () => LOGIN.staffUsername,
					get_staff_password: async () => LOGIN.staffPassword,
				},
			},
			'endpoint',
		);
		expect(JSON.parse(value)).toEqual({ key: KEY, siteId: '5734', ...LOGIN });
	});

	it('asks for a connection without a site, and refuses a stored site that differs from the option', async () => {
		await expect(
			builderOf(mindbody())(
				{ keys: { get_api_key: async () => KEY } },
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			builderOf(mindbody({ siteId: '-99' }))(
				{
					keys: {
						get_api_key: async () => KEY,
						get_site_id: async () => '5734',
					},
				},
				'endpoint',
			),
		).rejects.toThrow('different site');
	});

	it('refuses a stored site id with leading zeros or spaces, which webhook routing would miss', async () => {
		for (const stored of ['05734', ' 5734', '5734 ', '-099']) {
			await expect(
				builderOf(mindbody())(
					{
						keys: {
							get_api_key: async () => KEY,
							get_site_id: async () => stored,
						},
					},
					'endpoint',
				),
			).rejects.toThrow('Invalid stored Mindbody site_id');
		}
		for (const stored of ['-99', '0', '5734']) {
			await expect(
				builderOf(mindbody())(
					{
						keys: {
							get_api_key: async () => KEY,
							get_site_id: async () => stored,
						},
					},
					'endpoint',
				),
			).resolves.toContain(`"siteId":"${stored}"`);
		}
	});

	it('uses the options for the default tenant only', async () => {
		const plugin = mindbody({ key: KEY, siteId: '-99', ...LOGIN });
		await expect(
			builderOf(plugin)(
				{ tenantId: 'harbor', keys: { get_api_key: async () => null } },
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('gives the webhook check every stored signing key and the option', async () => {
		await expect(
			builderOf(mindbody({ webhookSecret: 'OptionKey' }))(
				{ keys: { get_webhook_signature: async () => 'KeyOne KeyTwo' } },
				'webhook',
			),
		).resolves.toBe('OptionKey KeyOne KeyTwo');
	});

	it('gives every tenant the webhookSecret keys: they belong to the developer account (X74)', async () => {
		await expect(
			builderOf(mindbody({ key: KEY, webhookSecret: 'AccountKey' }))(
				{
					tenantId: 'harbor',
					keys: { get_webhook_signature: async () => null },
				},
				'webhook',
			),
		).resolves.toBe('AccountKey');
	});
});

describe('Mindbody risk levels', () => {
	it('asks approval for reads that return promo codes or bank accounts (X68)', () => {
		expect(mindbodyEndpointMeta['sites.listPromoCodes'].riskLevel).toBe(
			'destructive',
		);
		expect(mindbodyEndpointMeta['clients.getDirectDebitInfo'].riskLevel).toBe(
			'destructive',
		);
	});

	it('rates subscribing a URL to events destructive (X63)', () => {
		expect(mindbodyEndpointMeta['webhookSubscriptions.create'].riskLevel).toBe(
			'destructive',
		);
		expect(mindbodyEndpointMeta['webhookSubscriptions.update'].riskLevel).toBe(
			'destructive',
		);
	});

	it('rates ops that can show a schedule or availability to the public destructive (X50)', () => {
		for (const id of [
			'classes.addSchedule',
			'enrollments.addSchedule',
			'appointments.addAvailabilities',
			'appointments.updateAvailability',
		] as const) {
			expect([id, mindbodyEndpointMeta[id].riskLevel]).toEqual([
				id,
				'destructive',
			]);
			expect(mindbodyEndpointMeta[id].description).toMatch(
				/ShowToPublic|PublicDisplay/,
			);
		}
	});

	it('says every webhookSubscriptions op acts on the whole developer account (X74)', () => {
		for (const id of [
			'webhookSubscriptions.create',
			'webhookSubscriptions.deactivate',
			'webhookSubscriptions.get',
			'webhookSubscriptions.getMetrics',
			'webhookSubscriptions.list',
			'webhookSubscriptions.update',
		] as const) {
			expect([id, mindbodyEndpointMeta[id].description]).toEqual([
				id,
				expect.stringContaining(
					'Acts on the developer account, not only this business',
				),
			]);
		}
	});

	it('rates every op that can email, text, book, charge or change access destructive', () => {
		for (const id of [
			'appointments.add',
			'classes.addClient',
			'classes.cancel',
			'classes.substituteTeacher',
			'clients.sendAutoEmail',
			'clients.sendPasswordResetEmail',
			'clients.merge',
			'clients.copyCreditCard',
			'sales.checkoutShoppingCart',
			'sales.purchaseContract',
			'staff.updatePermissions',
			'staff.assignSessionType',
		] as const) {
			expect([id, mindbodyEndpointMeta[id].riskLevel]).toEqual([
				id,
				'destructive',
			]);
		}
		expect(mindbodyEndpointMeta['sales.validatePromoCode'].riskLevel).toBe(
			'read',
		);
	});
});
