import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import type { GetResponseContext } from './index';
import { getresponse } from './index';
import {
	getresponseWebhooksNested,
	matchGetResponseTenantWebhook,
	matchGetResponseWebhook,
	resolveGetResponseTenantLink,
	secretsOf,
	verifyGetResponseSecret,
} from './webhooks';

// The bodies below are GetResponse's published payload examples
// (apidocs.getresponse.com/v3/payloads). GetResponse signs nothing; the
// webhook URL carries a `secret` query parameter of the owner's choosing
// (apidocs.getresponse.com/v3/webhooks), which these tests set.

// Two webhooks on one account, each with its own URL secret (X13).
const SECRET_A = 'opens-hook-secret-81c2';
const SECRET_B = 'contacts-hook-secret-5d0e';
const OTHER = 'somebody-elses-secret';

const opened = {
	type: 'contact_opened_message',
	contact: {
		contactId: 'abc123',
		email: 'friend@contoso.com',
		name: 'Friend',
		campaign: {
			campaignId: 'bcd234',
			name: 'my_first_campaign',
			href: 'https://api.getresponse.com/v3/campaigns/bcd234',
		},
		href: 'https://api.getresponse.com/v3/contacts/abc123',
	},
	message: {
		resourceType: 'autoresponders',
		resourceId: 'cde345',
		name: 'my_first_newsletter',
		subject: 'My First Newsletter',
		href: 'https://api.getresponse.com/v3/autoresponders/cde345',
	},
	account: { accountId: 'def456' },
	event: { occurredAt: '2021-04-27T12:56:00+00:00' },
};

const added = {
	type: 'contact_added',
	contact: {
		contactId: 'abc123',
		email: 'friend@contoso.com',
		name: 'Friend',
		campaign: {
			campaignId: 'bcd234',
			name: 'my_first_campaign',
			href: 'https://api.getresponse.com/v3/campaigns/bcd234',
		},
		ip: '1.2.3.4',
		origin: 'api',
		href: 'https://api.getresponse.com/v3/contacts/abc123',
	},
	account: { accountId: 'def456' },
	event: { occurredAt: '2021-04-27T12:56:00+00:00' },
};

const emailChanged = {
	type: 'contact_email_changed',
	contacts: [
		{
			contactId: 'abc123',
			email: 'sample@email.com',
			href: 'https://api.getresponse.com/v3/contacts/abc123',
			campaign: {
				campaignId: 'bcd234',
				name: 'my_first_campaign',
				href: 'https://api.getresponse.com/v3/campaigns/bcd234',
			},
		},
		{
			contactId: 'def456',
			email: 'sample@email.com',
			href: 'https://api.getresponse.com/v3/contacts/def456',
			campaign: {
				campaignId: 'efg345',
				name: 'my_second_campaign',
				href: 'https://api.getresponse.com/v3/campaigns/efg345',
			},
		},
	],
	account: { accountId: 'def456' },
	event: { occurredAt: '2023-07-13T12:56:00+00:00' },
};

// The one event without `event.occurredAt`.
const importFinished = {
	type: 'contacts_import_finished',
	status: 'OK',
	account: { accountId: 'def456' },
	import: {
		importId: 'abc456',
		href: 'https://api.getresponse.com/v3/imports/abc456',
	},
};

const HEADERS = {
	'content-type': 'application/json',
	'x-webhook-type': 'contact_opened_message',
	'x-webhook-id': '6c1f2a5e-91b4-4d1a-8b3e-0d2f7c9a1e44',
	'x-request-id': 'b4e1c0d2-7a9f-4c3b-a2e1-5f6d7c8b9a01',
};

function ctx(key: string): GetResponseContext {
	// `unknown` because a test context fills only the fields the handler reads.
	return { key } as unknown as GetResponseContext;
}

function request(body: unknown, secret?: string, hubVerified?: boolean) {
	return {
		headers: HEADERS,
		body,
		payload: body as never,
		rawBody: JSON.stringify(body),
		...(secret === undefined ? {} : { query: { secret } }),
		...(hubVerified ? { hubVerified } : {}),
	};
}

describe('getresponse URL secrets', () => {
	it("accepts either of an account's two webhook secrets, and nobody else's", () => {
		const stored = `${SECRET_A},${SECRET_B}`;
		expect(verifyGetResponseSecret(request(opened, SECRET_A), stored)).toBe(
			true,
		);
		expect(verifyGetResponseSecret(request(added, SECRET_B), stored)).toBe(
			true,
		);
		expect(verifyGetResponseSecret(request(added, OTHER), stored)).toBe(false);
	});

	it('refuses a missing or empty secret, a prefix, and an account with none stored', () => {
		expect(verifyGetResponseSecret(request(opened), SECRET_A)).toBe(false);
		expect(verifyGetResponseSecret(request(opened, ''), SECRET_A)).toBe(false);
		expect(
			verifyGetResponseSecret(request(opened, `${SECRET_A}x`), SECRET_A),
		).toBe(false);
		expect(verifyGetResponseSecret(request(opened, SECRET_A), '')).toBe(false);
		expect(verifyGetResponseSecret(request(opened, SECRET_A), undefined)).toBe(
			false,
		);
	});

	it('reads the first value when the URL repeats `secret`', () => {
		expect(
			verifyGetResponseSecret(
				{ query: { secret: [SECRET_A, OTHER] } },
				SECRET_A,
			),
		).toBe(true);
		expect(
			verifyGetResponseSecret(
				{ query: { secret: [OTHER, SECRET_A] } },
				SECRET_A,
			),
		).toBe(false);
	});

	it('splits stored secrets on commas and new lines, never on spaces', () => {
		expect(secretsOf(` ${SECRET_A}, ${SECRET_B}\n`)).toEqual([
			SECRET_A,
			SECRET_B,
		]);
		expect(secretsOf(`${SECRET_A}\r\n${SECRET_B}`)).toEqual([
			SECRET_A,
			SECRET_B,
		]);
		expect(secretsOf('my long passphrase')).toEqual(['my long passphrase']);
		expect(secretsOf(undefined)).toEqual([]);
	});

	it('compares a stored passphrase whole: each of its words alone is refused (Y90)', () => {
		const stored = 'my long passphrase';
		expect(verifyGetResponseSecret(request(opened, stored), stored)).toBe(true);
		for (const word of ['my', 'long', 'passphrase', 'my long']) {
			expect(verifyGetResponseSecret(request(opened, word), stored)).toBe(
				false,
			);
		}
		// The same with a second secret stored after a comma.
		const two = `${stored}, ${SECRET_B}`;
		expect(verifyGetResponseSecret(request(opened, stored), two)).toBe(true);
		expect(verifyGetResponseSecret(request(opened, SECRET_B), two)).toBe(true);
		expect(verifyGetResponseSecret(request(opened, 'my'), two)).toBe(false);
	});
});

describe('getresponse events', () => {
	const hooks = getresponseWebhooksNested;

	it('matches each documented event on its body alone, with no header at all', () => {
		expect(hooks.messages.opened.match({ headers: {}, body: opened })).toBe(
			true,
		);
		expect(hooks.contacts.added.match({ headers: {}, body: added })).toBe(true);
		expect(
			hooks.contacts.emailChanged.match({ headers: {}, body: emailChanged }),
		).toBe(true);
		expect(
			hooks.imports.finished.match({ headers: {}, body: importFinished }),
		).toBe(true);
		// A raw JSON string body matches too.
		expect(
			hooks.contacts.added.match({ headers: {}, body: JSON.stringify(added) }),
		).toBe(true);
	});

	it('matches one event per webhook, and nothing else', () => {
		expect(hooks.contacts.added.match({ headers: {}, body: opened })).toBe(
			false,
		);
		expect(hooks.messages.opened.match({ headers: {}, body: added })).toBe(
			false,
		);
		for (const body of [
			{ ...added, type: 'contact_deleted' },
			{ type: 'contact_added', contact: added.contact },
			{ event_type: 'ai_note.generated', id: 'uEOyq4Bg6Sp8YzVT' },
			[],
		]) {
			expect(
				matchGetResponseWebhook({ headers: {}, body: body as never }),
			).toBe(false);
		}
	});

	it('returns the event and the `{"status": "OK"}` acknowledgement GetResponse needs', async () => {
		const result = await hooks.messages.opened.handler(
			ctx(`${SECRET_A},${SECRET_B}`),
			request(opened, SECRET_A) as never,
		);
		expect(result).toMatchObject({
			success: true,
			returnToSender: { status: 'OK' },
			data: {
				type: 'contact_opened_message',
				contact: { contactId: 'abc123' },
				message: { resourceType: 'autoresponders', resourceId: 'cde345' },
				account: { accountId: 'def456' },
			},
		});
	});

	it('takes the import-finished event, which has no event time', async () => {
		const result = await hooks.imports.finished.handler(
			ctx(SECRET_B),
			request(importFinished, SECRET_B) as never,
		);
		expect(result).toMatchObject({
			success: true,
			data: { status: 'OK', import: { importId: 'abc456' } },
		});
	});

	it('refuses a wrong secret with 401 before reading the event', async () => {
		const result = await hooks.contacts.added.handler(
			ctx(SECRET_A),
			request({ ...added, contact: 'not a contact' }, OTHER) as never,
		);
		expect(result).toMatchObject({ success: false, statusCode: 401 });
	});

	it('refuses a body that is not the event with 400', async () => {
		const result = await hooks.contacts.added.handler(
			ctx(SECRET_A),
			request({ ...added, contact: { email: 'x' } }, SECRET_A) as never,
		);
		expect(result).toMatchObject({ success: false, statusCode: 400 });
	});

	it('takes a batched delivery: one JSON array of events of several types', async () => {
		const events = [opened, added, emailChanged, importFinished];
		expect(hooks.deliveries.batch.match({ headers: {}, body: events })).toBe(
			true,
		);
		expect(hooks.contacts.added.match({ headers: {}, body: events })).toBe(
			false,
		);
		const result = await hooks.deliveries.batch.handler(
			ctx(SECRET_A),
			request(events, SECRET_A) as never,
		);
		expect(result).toMatchObject({
			success: true,
			returnToSender: { status: 'OK' },
		});
		const data = (result as { data: { events: Array<{ type: string }> } }).data;
		expect(data.events.map((event) => event.type)).toEqual([
			'contact_opened_message',
			'contact_added',
			'contact_email_changed',
			'contacts_import_finished',
		]);
	});

	it('refuses a batch of more than 100 events, and an array entry that is no event', async () => {
		const tooMany = Array.from({ length: 101 }, () => added);
		await expect(
			hooks.deliveries.batch.handler(
				ctx(SECRET_A),
				request(tooMany, SECRET_A) as never,
			),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
		expect(
			hooks.deliveries.batch.match({
				headers: {},
				body: [added, { type: 'contact_deleted' }],
			}),
		).toBe(false);
	});

	it('acknowledges a batch that mixes in a type it does not know, and hands on the known events', async () => {
		// GetResponse: "different types of webhooks can end up grouped in the same batch".
		const later = { type: 'contact_deleted', account: { accountId: 'def456' } };
		const events = [added, later, opened];
		expect(hooks.deliveries.batch.match({ headers: {}, body: events })).toBe(
			true,
		);
		expect(matchGetResponseWebhook({ headers: {}, body: events })).toBe(true);
		const result = await hooks.deliveries.batch.handler(
			ctx(SECRET_A),
			request(events, SECRET_A) as never,
		);
		expect(result).toMatchObject({
			success: true,
			returnToSender: { status: 'OK' },
			data: { unknownTypes: ['contact_deleted'] },
		});
		const data = (result as { data: { events: Array<{ type: string }> } }).data;
		expect(data.events.map((event) => event.type)).toEqual([
			'contact_added',
			'contact_opened_message',
		]);
	});

	it('routes by tenant: each tenant accepts only its own secrets (X55)', async () => {
		// Each tenant's webhook URL carries `?tenantId=` beside `secret`; the
		// key builder then gives the handler that tenant's stored secrets.
		const plugin = getresponse({ webhookSecret: 'default-tenant-only' });
		const keyBuilder = plugin.keyBuilder as unknown as (
			ctx: unknown,
			source: 'webhook',
		) => Promise<string>;
		const secretsFor = async (tenantId: string, stored: string) =>
			keyBuilder(
				{
					tenantId,
					keys: { get_webhook_signature: () => Promise.resolve(stored) },
				},
				'webhook',
			);
		const acme = await secretsFor('acme', SECRET_A);
		const globex = await secretsFor('globex', SECRET_B);
		expect(acme).toBe(SECRET_A);
		const toAcme = request(added, SECRET_A);
		await expect(
			getresponseWebhooksNested.contacts.added.handler(
				ctx(acme),
				toAcme as never,
			),
		).resolves.toMatchObject({ success: true });
		await expect(
			getresponseWebhooksNested.contacts.added.handler(
				ctx(globex),
				toAcme as never,
			),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
		// The default tenant gets the option, never another tenant's.
		await expect(secretsFor('default', SECRET_B)).resolves.toBe(
			'default-tenant-only',
		);
	});
});

describe('processWebhook', () => {
	function corsair(webhookSecret?: readonly string[]) {
		return createCorsair({
			plugins: [getresponse(webhookSecret ? { webhookSecret } : {})],
		});
	}

	it('routes a delivery to your own app with no plugin named and answers {"status": "OK"}', async () => {
		const result = await processWebhook(
			corsair([SECRET_A, SECRET_B]),
			HEADERS,
			JSON.stringify(opened),
			{ secret: SECRET_A },
		);
		expect(result).toMatchObject({
			plugin: 'getresponse',
			action: 'messages.opened',
			response: { success: true, status: 'OK' },
			returnToSender: { status: 'OK' },
		});
	});

	it('routes a batched array delivery', async () => {
		const result = await processWebhook(
			corsair([SECRET_A]),
			HEADERS,
			JSON.stringify([added, importFinished]),
			{ secret: SECRET_A },
		);
		expect(result).toMatchObject({
			plugin: 'getresponse',
			action: 'deliveries.batch',
			response: { success: true, status: 'OK' },
		});
	});

	it('takes a Hub delivery (plugin named, hubVerified) with no secret stored, and its retry', async () => {
		for (let attempt = 0; attempt < 2; attempt++) {
			const result = await processWebhook(corsair(), {}, added, undefined, {
				plugin: 'getresponse',
				hubVerified: true,
			});
			expect(result).toMatchObject({
				plugin: 'getresponse',
				action: 'contacts.added',
				response: { success: true },
			});
		}
	});

	it('answers 401 to one word of a stored passphrase, 200 to the whole of it (Y90)', async () => {
		const stored = 'my long passphrase';
		for (const secret of ['my', 'passphrase']) {
			const word = await processWebhook(
				corsair([stored]),
				HEADERS,
				JSON.stringify(added),
				{ secret },
			);
			expect(word.response?.statusCode).toBe(401);
		}
		const whole = await processWebhook(
			corsair([stored]),
			HEADERS,
			JSON.stringify(added),
			{ secret: stored },
		);
		expect(whole.response).toMatchObject({ success: true, status: 'OK' });
	});

	it('refuses a delivery whose secret matches none, and one with no secret', async () => {
		const wrong = await processWebhook(
			corsair([SECRET_A, SECRET_B]),
			HEADERS,
			JSON.stringify(added),
			{ secret: OTHER },
		);
		expect(wrong.plugin).toBe('getresponse');
		expect(wrong.response?.statusCode).toBe(401);
		const missing = await processWebhook(
			corsair([SECRET_A]),
			HEADERS,
			JSON.stringify(added),
			undefined,
			{ plugin: 'getresponse' },
		);
		expect(missing.action).toBe('contacts.added');
		expect(missing.response?.statusCode).toBe(401);
	});
});

describe('tenant routing by account id', () => {
	const event = (accountId: unknown) => ({
		type: 'contact_added',
		account: { accountId },
		contact: { contactId: 'abc123' },
		event: { occurredAt: '2026-12-01T10:00:00+0000' },
	});

	it("names the delivery's account, one event or a batch from one account", () => {
		expect(
			matchGetResponseTenantWebhook({
				headers: {},
				body: JSON.stringify(event('9IJAD')),
			}),
		).toEqual({ linkType: 'account_id', externalId: '9IJAD' });
		expect(
			matchGetResponseTenantWebhook({
				headers: {},
				body: [event('9IJAD'), event('9IJAD')],
			}),
		).toEqual({ linkType: 'account_id', externalId: '9IJAD' });
	});

	it('names no tenant for a batch from two accounts, an odd id or a non-event', () => {
		for (const body of [
			[event('9IJAD'), event('Q7x2P')],
			event('not an id!'),
			event(42),
			[],
			{ hello: 'world' },
			'not json',
		]) {
			expect(matchGetResponseTenantWebhook({ headers: {}, body })).toBeNull();
		}
	});

	it('reads the account id after an OAuth sign-in (GET /accounts)', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(
				JSON.stringify({ accountId: '9IJAD', email: 'x@contoso.com' }),
				{
					status: 200,
					headers: { 'content-type': 'application/json' },
				},
			),
		);
		await expect(
			resolveGetResponseTenantLink({ access_token: 'oauth-token' }),
		).resolves.toEqual({ linkType: 'account_id', externalId: '9IJAD' });
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toBe('https://api.getresponse.com/v3/accounts');
		expect(new Headers(init.headers).get('authorization')).toBe(
			'Bearer oauth-token',
		);
	});

	it('stores nothing without a token, on an error or without an id', async () => {
		await expect(resolveGetResponseTenantLink({})).resolves.toBeNull();
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response('{}', { status: 401 }))
			.mockResolvedValueOnce(
				new Response(JSON.stringify({ accountId: '' }), { status: 200 }),
			)
			.mockRejectedValueOnce(new Error('offline'));
		for (let i = 0; i < 3; i++) {
			await expect(
				resolveGetResponseTenantLink({ access_token: 'oauth-token' }),
			).resolves.toBeNull();
		}
	});
});
