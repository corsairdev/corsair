import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import type { WufooContext } from './index';
import { wufoo } from './index';
import {
	deliveryFields,
	matchWufooWebhook,
	secretsOf,
	verifyWufooHandshake,
	wufooWebhooksNested,
} from './webhooks';

// Wufoo posts each new entry form-encoded. The bodies below are the published
// examples: dev.socrata.com/blog/2015/02/09/wufoo-to-socrata (a full delivery
// with `IP` and `HandshakeKey`) and stackoverflow.com/q/15935341 (a delivery
// with metadata on: `FieldStructure`). Only `HandshakeKey` is set to a test key.

// Two webhooks on one account, each with its own handshake key (X13).
const KEY_A = 'socrata-hook-handshake';
const KEY_B = 'second-hook-handshake';
const OTHER = 'somebody-elses-handshake';

const socrataEntry = {
	Field1: 'Test Event',
	Field2: '20150216',
	Field3: '20150219',
	Field4: 'Some Location',
	Field5: '123 My Street',
	Field6: 'Unit 5',
	Field7: 'New York',
	Field8: 'NY',
	Field9: '10025',
	Field10: 'United States',
	Field11: 'This is a test description!',
	CreatedBy: 'chriswhong',
	DateCreated: '2015-02-09 11:06:51',
	EntryId: '15',
	IP: '203.0.113.7',
	HandshakeKey: KEY_A,
};

const metadataEntry = {
	FieldStructure:
		'{"Fields":[{"Title":"Company Name","Type":"text","ID":"Field6"},{"Title":"Email","Type":"email","ID":"Field5"}]}',
	Field6: 'testse',
	Field5: 'gdsgfdgdf@fd.test',
	CreatedBy: 'public',
	DateCreated: '2013-04-10 07:38:09',
	EntryId: '21',
	HandshakeKey: KEY_B,
};

const FORM = { 'content-type': 'application/x-www-form-urlencoded' };

function formBody(fields: Record<string, string>): string {
	return new URLSearchParams(fields).toString();
}

function ctx(key: string): WufooContext {
	// `unknown` because a test context fills only the fields the handler reads.
	return { key } as unknown as WufooContext;
}

function request(fields: Record<string, string>, hubVerified?: boolean) {
	return {
		headers: FORM,
		body: fields,
		payload: fields as never,
		rawBody: JSON.stringify(fields),
		...(hubVerified ? { hubVerified } : {}),
	};
}

describe('wufoo handshake keys', () => {
	it("accepts either of an account's two webhook keys, and nobody else's", () => {
		const stored = `${KEY_A},${KEY_B}`;
		expect(verifyWufooHandshake(request(socrataEntry), stored)).toBe(true);
		expect(verifyWufooHandshake(request(metadataEntry), stored)).toBe(true);
		expect(
			verifyWufooHandshake(
				request({ ...socrataEntry, HandshakeKey: OTHER }),
				stored,
			),
		).toBe(false);
	});

	it('refuses an empty or missing key, and an account with none stored', () => {
		// Wufoo sends `HandshakeKey: ''` when the webhook has none (the Socrata example).
		const empty = { ...socrataEntry, HandshakeKey: '' };
		expect(verifyWufooHandshake(request(empty), `${KEY_A}`)).toBe(false);
		const { HandshakeKey: _, ...missing } = socrataEntry;
		expect(verifyWufooHandshake(request(missing), KEY_A)).toBe(false);
		expect(verifyWufooHandshake(request(socrataEntry), '')).toBe(false);
		expect(verifyWufooHandshake(request(socrataEntry), undefined)).toBe(false);
		// A key that only starts the same way is not the key.
		expect(verifyWufooHandshake(request(socrataEntry), `${KEY_A}x`)).toBe(
			false,
		);
	});

	it('splits stored keys on commas and spaces', () => {
		expect(secretsOf(` ${KEY_A}, ${KEY_B}\n`)).toEqual([KEY_A, KEY_B]);
		expect(secretsOf(undefined)).toEqual([]);
	});

	it('reads the raw form body when nothing was parsed', () => {
		expect(
			verifyWufooHandshake(
				{ payload: undefined, rawBody: formBody(socrataEntry) },
				KEY_A,
			),
		).toBe(true);
		expect(deliveryFields(formBody(socrataEntry))).toEqual(socrataEntry);
		expect(deliveryFields(JSON.stringify(socrataEntry))).toEqual(socrataEntry);
		expect(deliveryFields('')).toBeUndefined();
		expect(deliveryFields('{broken')).toBeUndefined();
		expect(deliveryFields([1])).toBeUndefined();
	});
});

describe('wufoo entries.created', () => {
	const created = wufooWebhooksNested.entries.created;

	it('matches both documented deliveries on the body alone, with no header at all', () => {
		for (const entry of [socrataEntry, metadataEntry]) {
			expect(created.match({ headers: {}, body: entry })).toBe(true);
			expect(created.match({ headers: {}, body: formBody(entry) })).toBe(true);
		}
	});

	it('does not match other bodies', () => {
		for (const body of [
			{ event_type: 'ai_note.generated', id: 'uEOyq4Bg6Sp8YzVT' },
			{ EntryId: 'abc', DateCreated: '2015-02-09 11:06:51', CreatedBy: 'x' },
			{ EntryId: '15', CreatedBy: 'public' },
			[1, 2],
		]) {
			expect(created.match({ headers: {}, body: body as never })).toBe(false);
		}
	});

	it('returns the entry without its handshake key', async () => {
		const result = await created.handler(
			ctx(`${KEY_A},${KEY_B}`),
			request(metadataEntry) as never,
		);
		expect(result.success).toBe(true);
		const data = (result as { data: Record<string, unknown> }).data;
		expect(data).not.toHaveProperty('HandshakeKey');
		expect(data).toMatchObject({
			EntryId: '21',
			Field5: 'gdsgfdgdf@fd.test',
			CreatedBy: 'public',
		});
		expect(JSON.parse(String(data.FieldStructure)).Fields[0].ID).toBe('Field6');
	});

	it('refuses a wrong key with 401 before reading the entry', async () => {
		const result = await created.handler(
			ctx(KEY_A),
			request({ ...socrataEntry, HandshakeKey: OTHER, EntryId: 'x' }) as never,
		);
		expect(result).toMatchObject({ success: false, statusCode: 401 });
	});

	it('refuses an entry that is not one with 400', async () => {
		const result = await created.handler(
			ctx(KEY_A),
			request({ HandshakeKey: KEY_A, EntryId: 'x', DateCreated: '1' }) as never,
		);
		expect(result).toMatchObject({ success: false, statusCode: 400 });
	});

	it('routes by tenant: each tenant accepts only its own keys (X55)', async () => {
		// Each tenant's webhook URL carries `?tenantId=`; the key builder then
		// gives the handler that tenant's stored keys.
		const plugin = wufoo();
		const keyBuilder = plugin.keyBuilder as unknown as (
			ctx: unknown,
			source: 'webhook',
		) => Promise<string>;
		const keysOf = async (tenantId: string, stored: string) =>
			keyBuilder(
				{
					tenantId,
					keys: { get_webhook_signature: () => Promise.resolve(stored) },
				},
				'webhook',
			);
		const acme = await keysOf('acme', KEY_A);
		const globex = await keysOf('globex', KEY_B);
		const toAcme = request(socrataEntry);
		await expect(
			created.handler(ctx(acme), toAcme as never),
		).resolves.toMatchObject({ success: true });
		await expect(
			created.handler(ctx(globex), toAcme as never),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	});

	it('the plugin matcher also needs the HandshakeKey field Wufoo always sends', () => {
		expect(matchWufooWebhook({ headers: FORM, body: socrataEntry })).toBe(true);
		const { HandshakeKey: _, ...without } = socrataEntry;
		expect(matchWufooWebhook({ headers: FORM, body: without })).toBe(false);
	});
});

describe('processWebhook', () => {
	function corsair(webhookSecret?: readonly string[]) {
		return createCorsair({
			plugins: [wufoo(webhookSecret ? { webhookSecret } : {})],
		});
	}

	it('routes a delivery (form fields passed as an object) with no plugin named', async () => {
		const result = await processWebhook(
			corsair([KEY_A, KEY_B]),
			FORM,
			Object.fromEntries(new URLSearchParams(formBody(metadataEntry))),
		);
		expect(result.plugin).toBe('wufoo');
		expect(result.action).toBe('entries.created');
		expect(result.response).toMatchObject({ success: true });
	});

	it('takes a Hub delivery (plugin named, hubVerified) with no key stored, and its retry', async () => {
		const hub = () => corsair();
		// Hub stores the body and sends it again on a retry: it matches both times.
		for (let attempt = 0; attempt < 2; attempt++) {
			const result = await processWebhook(
				hub(),
				{},
				{ ...socrataEntry, HandshakeKey: OTHER },
				undefined,
				{ plugin: 'wufoo', hubVerified: true },
			);
			expect(result).toMatchObject({
				plugin: 'wufoo',
				action: 'entries.created',
				response: { success: true },
			});
		}
	});

	it('refuses a delivery for the named plugin that Hub did not verify, without the key', async () => {
		const result = await processWebhook(
			corsair([KEY_A]),
			FORM,
			{ ...socrataEntry, HandshakeKey: OTHER },
			undefined,
			{ plugin: 'wufoo' },
		);
		expect(result.action).toBe('entries.created');
		expect(result.response?.statusCode).toBe(401);
	});

	it('refuses a delivery with neither key', async () => {
		const result = await processWebhook(corsair([KEY_A, KEY_B]), FORM, {
			...socrataEntry,
			HandshakeKey: OTHER,
		});
		expect(result.plugin).toBe('wufoo');
		expect(result.response?.statusCode).toBe(401);
	});
});
