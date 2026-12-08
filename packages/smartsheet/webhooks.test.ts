import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createSmartsheetOperation } from './endpoints';
import type { SmartsheetContext } from './index';
import { smartsheet } from './index';
import {
	clearSmartsheetWebhookSecrets,
	forgetSmartsheetWebhookSecret,
	matchSmartsheetTenantWebhook,
	matchSmartsheetWebhook,
	smartsheetWebhooksNested,
	verifySmartsheetSignature,
} from './webhooks';

// Smartsheet signs each callback with the hex HMAC-SHA256 of the raw body,
// keyed with the webhook's sharedSecret (guides/webhooks/webhook-callbacks).
// Smartsheet publishes no test vector, so the sample is signed here with the
// sharedSecret from the Webhook object example.
const SECRET = '216ejjzdnq17mq1q8xs7d4hu8b';

const sheetCallback = JSON.stringify({
	nonce: '4b2ed20d-6f00-4b0c-8fac-082182aa9aac',
	timestamp: '2026-04-09T10:00:00.000+00:00',
	webhookId: 8444254503626628,
	scope: 'sheet',
	scopeObjectId: 4583173393803140,
	events: [
		{
			objectType: 'sheet',
			eventType: 'updated',
			id: 4583173393803140,
			userId: 48569348493401200,
			timestamp: '2026-04-09T09:59:30.000+00:00',
		},
		{
			objectType: 'row',
			eventType: 'created',
			id: 7670198317672324,
			userId: 48569348493401200,
			timestamp: '2026-04-09T09:59:30.000+00:00',
		},
		{
			objectType: 'cell',
			eventType: 'updated',
			rowId: 7670198317672324,
			columnId: 7960873114331012,
			userId: 48569348493401200,
			timestamp: '2026-04-09T09:59:30.000+00:00',
		},
	],
});

const statusCallback = JSON.stringify({
	nonce: '5ef1a4a5-8c8f-4b34-9e2d-1f7c0a1d2c3b',
	timestamp: '2026-04-09T10:05:00.000+00:00',
	webhookId: 8444254503626628,
	scope: 'sheet',
	scopeObjectId: 4583173393803140,
	newWebhookStatus: 'DISABLED_SCOPE_INACCESSIBLE',
});

const verification = JSON.stringify({
	challenge: 'd78dd1d3-01b0-4d4b-8d43-2a8b1c6f1e8d',
	webhookId: 8444254503626628,
});

function sign(body: string, secret = SECRET) {
	return createHmac('sha256', secret).update(body).digest('hex');
}

function deliver(
	body: string,
	headers: Record<string, string>,
	options: { hubVerified?: boolean; webhookSecret?: string } = {},
) {
	return processWebhook(
		createCorsair({
			plugins: [
				smartsheet({
					webhookSecret: options.webhookSecret ?? SECRET,
				}),
			],
		}),
		{ 'content-type': 'application/json', ...headers },
		body,
		undefined,
		{
			plugin: 'smartsheet',
			...(options.hubVerified ? { hubVerified: true } : {}),
		},
	);
}

describe('signature', () => {
	it('accepts the hex HMAC-SHA256 of the raw body', () => {
		expect(
			verifySmartsheetSignature(
				{
					headers: { 'Smartsheet-Hmac-SHA256': sign(sheetCallback) },
					rawBody: sheetCallback,
				},
				SECRET,
			),
		).toBe(true);
	});

	it('refuses a changed body, another secret or no header', () => {
		expect(
			verifySmartsheetSignature(
				{
					headers: { 'smartsheet-hmac-sha256': sign(sheetCallback) },
					rawBody: sheetCallback.replace('created', 'deleted'),
				},
				SECRET,
			),
		).toBe(false);
		expect(
			verifySmartsheetSignature(
				{
					headers: { 'smartsheet-hmac-sha256': sign(sheetCallback, 'other') },
					rawBody: sheetCallback,
				},
				SECRET,
			),
		).toBe(false);
		expect(
			verifySmartsheetSignature(
				{ headers: {}, rawBody: sheetCallback },
				SECRET,
			),
		).toBe(false);
	});
});

describe('deliveries', () => {
	it('returns the full sheet callback when signed', async () => {
		const result = await deliver(sheetCallback, {
			'smartsheet-hmac-sha256': sign(sheetCallback),
		});
		expect(result).toMatchObject({
			plugin: 'smartsheet',
			action: 'sheet.events',
		});
		expect(result.response).toMatchObject({ success: true });
		expect(JSON.stringify(result)).toContain('7960873114331012');
	});

	it('refuses an unsigned sheet callback with 401', async () => {
		const result = await deliver(sheetCallback, {
			'smartsheet-hmac-sha256': sign(sheetCallback, 'wrong-secret'),
		});
		expect(result.response).toEqual({
			success: false,
			error: 'Invalid Smartsheet-Hmac-SHA256 signature',
			statusCode: 401,
		});
	});

	it('routes a status change callback', async () => {
		const result = await deliver(statusCallback, {
			'smartsheet-hmac-sha256': sign(statusCallback),
		});
		expect(result).toMatchObject({ action: 'webhook.statusChanged' });
		expect(result.response).toMatchObject({ success: true });
	});

	it('answers the verification challenge in the header and the body', async () => {
		const result = await deliver(verification, {
			'smartsheet-hook-challenge': 'd78dd1d3-01b0-4d4b-8d43-2a8b1c6f1e8d',
		});
		expect(result).toMatchObject({
			action: 'webhook.verification',
			response: {
				smartsheetHookResponse: 'd78dd1d3-01b0-4d4b-8d43-2a8b1c6f1e8d',
				success: true,
			},
		});
		expect(result.responseHeaders).toEqual({
			'Smartsheet-Hook-Response': 'd78dd1d3-01b0-4d4b-8d43-2a8b1c6f1e8d',
		});
	});

	it('skips its own signature check for a Hub-verified delivery, with no secret', async () => {
		const result = await processWebhook(
			createCorsair({ plugins: [smartsheet()] }),
			{ 'content-type': 'application/json' },
			sheetCallback,
			undefined,
			{ plugin: 'smartsheet', hubVerified: true },
		);
		expect(result).toMatchObject({
			action: 'sheet.events',
			response: { success: true },
		});
		const challenge = await processWebhook(
			createCorsair({ plugins: [smartsheet()] }),
			{ 'content-type': 'application/json' },
			verification,
			undefined,
			{ plugin: 'smartsheet', hubVerified: true },
		);
		expect(challenge).toMatchObject({ action: 'webhook.verification' });
	});
});

describe('matching', () => {
	it('recognises Smartsheet requests by header or body', () => {
		expect(
			matchSmartsheetWebhook({
				headers: { 'smartsheet-hook-challenge': 'x' },
				body: '{}',
			}),
		).toBe(true);
		expect(matchSmartsheetWebhook({ headers: {}, body: sheetCallback })).toBe(
			true,
		);
		expect(
			matchSmartsheetWebhook({ headers: {}, body: '{"event":"push"}' }),
		).toBe(false);
	});

	it('routes each delivery to the tenant that owns the webhook id', () => {
		expect(
			matchSmartsheetTenantWebhook({ headers: {}, body: sheetCallback }),
		).toEqual({ linkType: 'webhook_id', externalId: '8444254503626628' });
		// A 64-bit id above 2^53 keeps every digit.
		expect(
			matchSmartsheetTenantWebhook({
				headers: {},
				body: '{"challenge":"c","webhookId":9223372036854775807}',
			}),
		).toEqual({ linkType: 'webhook_id', externalId: '9223372036854775807' });
	});
});

describe('several webhooks per tenant', () => {
	// Two sheets, two webhooks, two secrets. The secrets come from
	// GET /webhooks/{webhookId} (the Webhook object carries `sharedSecret`).
	const SECRETS: Record<string, string> = {
		'8444254503626628': '216ejjzdnq17mq1q8xs7d4hu8b',
		'1234567890123456': 'a7c1d2b49f3e8d6c5b4a3f2e1d',
	};
	// The secret Smartsheet holds now; a test may rotate it.
	let secrets: Record<string, string> = {};
	let calls: Array<{ url: string; auth: string | null }> = [];
	// A status every GET answers with, for lookups that fail.
	let failWith: number | undefined;

	beforeEach(() => {
		clearSmartsheetWebhookSecrets();
		secrets = { ...SECRETS };
		calls = [];
		failWith = undefined;
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
			const url = String(input);
			const auth = new Headers(init?.headers).get('authorization');
			calls.push({ url, auth });
			const reset = /\/webhooks\/(\d+)\/resetSharedSecret$/.exec(url)?.[1];
			if (reset && init?.method === 'POST') {
				secrets[reset] = 'rotated0secret0value0000001';
				return new Response(
					JSON.stringify({
						message: 'SUCCESS',
						resultCode: 0,
						result: { sharedSecret: secrets[reset] },
					}),
					{ status: 200, headers: { 'content-type': 'application/json' } },
				);
			}
			if (failWith) {
				return new Response(
					JSON.stringify({ errorCode: 4001, message: 'Service unavailable' }),
					{
						status: failWith,
						headers: { 'content-type': 'application/json' },
					},
				);
			}
			const id = /\/webhooks\/(\d+)$/.exec(url)?.[1] ?? '';
			// Another account's token can't read these webhooks.
			const secret =
				auth === 'Bearer other-account-token' ? undefined : secrets[id];
			return secret
				? new Response(
						JSON.stringify({
							id: Number(id),
							name: 'Webhook #1',
							scope: 'sheet',
							scopeObjectId: 4583173393803140,
							events: ['*.*'],
							callbackUrl: 'https://hooks.acme-corp.com/smartsheet',
							sharedSecret: secret,
							enabled: true,
							status: 'ENABLED',
							version: 1,
						}),
						{ status: 200, headers: { 'content-type': 'application/json' } },
					)
				: new Response(
						JSON.stringify({ errorCode: 1006, message: 'Not Found' }),
						{ status: 404, headers: { 'content-type': 'application/json' } },
					);
		});
	});

	afterEach(() => {
		jest.restoreAllMocks();
	});

	function callbackFor(webhookId: string) {
		return sheetCallback.replace(
			'"webhookId":8444254503626628',
			`"webhookId":${webhookId}`,
		);
	}

	function deliverWithToken(
		body: string,
		secret: string,
		key = 'ss-token-123',
	) {
		return processWebhook(
			createCorsair({ plugins: [smartsheet({ key })] }),
			{
				'content-type': 'application/json',
				'smartsheet-hmac-sha256': sign(body, secret),
			},
			body,
			undefined,
			{ plugin: 'smartsheet' },
		);
	}

	it('verifies each webhook with its own secret, read once with the account token', async () => {
		const first = callbackFor('8444254503626628');
		const second = callbackFor('1234567890123456');
		expect(
			(await deliverWithToken(first, '216ejjzdnq17mq1q8xs7d4hu8b')).response,
		).toMatchObject({ success: true });
		expect(
			(await deliverWithToken(second, 'a7c1d2b49f3e8d6c5b4a3f2e1d')).response,
		).toMatchObject({ success: true });
		// A second delivery reuses the secret already read.
		expect(
			(await deliverWithToken(first, '216ejjzdnq17mq1q8xs7d4hu8b')).response,
		).toMatchObject({ success: true });
		expect(calls).toEqual([
			{
				url: 'https://api.smartsheet.com/2.0/webhooks/8444254503626628',
				auth: 'Bearer ss-token-123',
			},
			{
				url: 'https://api.smartsheet.com/2.0/webhooks/1234567890123456',
				auth: 'Bearer ss-token-123',
			},
		]);
	});

	it("refuses a callback signed with another webhook's secret", async () => {
		const second = callbackFor('1234567890123456');
		const result = await deliverWithToken(second, '216ejjzdnq17mq1q8xs7d4hu8b');
		expect(result.response).toEqual({
			success: false,
			error: 'Invalid Smartsheet-Hmac-SHA256 signature',
			statusCode: 401,
		});
	});

	it('stores no secret a reset overtook, and answers that callback 503', async () => {
		const first = callbackFor('8444254503626628');
		const fetchMock = globalThis.fetch as jest.MockedFunction<typeof fetch>;
		const answer = fetchMock.getMockImplementation();
		let started: () => void = () => {};
		const lookupStarted = new Promise<void>((resolve) => {
			started = resolve;
		});
		let release: () => void = () => {};
		const held = new Promise<void>((resolve) => {
			release = resolve;
		});
		// The lookup reads the old secret, then waits while the secret is reset.
		fetchMock.mockImplementationOnce(async (input, init) => {
			started();
			if (!answer) throw new Error('the beforeEach fetch mock is missing');
			const response = await answer(input, init);
			await held;
			return response;
		});
		const pending = deliverWithToken(first, '216ejjzdnq17mq1q8xs7d4hu8b');
		await lookupStarted;
		secrets['8444254503626628'] = 'rotated0secret0value0000001';
		forgetSmartsheetWebhookSecret('8444254503626628');
		release();
		expect((await pending).response).toMatchObject({
			success: false,
			statusCode: 503,
		});
		// Nothing was cached: the old secret is refused after a fresh read, and
		// the new one verifies.
		expect(
			(await deliverWithToken(first, '216ejjzdnq17mq1q8xs7d4hu8b')).response,
		).toMatchObject({ success: false, statusCode: 401 });
		expect(
			(await deliverWithToken(first, 'rotated0secret0value0000001')).response,
		).toMatchObject({ success: true });
	});

	it('refuses a webhook the account cannot read, and does not ask again at once', async () => {
		const unknown = callbackFor('9999999999999999');
		for (let i = 0; i < 2; i++) {
			const result = await deliverWithToken(unknown, 'anything');
			expect(result.response).toMatchObject({
				success: false,
				statusCode: 401,
			});
		}
		expect(calls).toHaveLength(1);
	});

	it('looks up at most 10 unknown webhook ids a minute per tenant', async () => {
		// Forged callbacks naming random webhook ids, each a different id. Past
		// the cap a delivery is answered 503, which Smartsheet retries, so a
		// genuine callback for a new webhook is delayed, not lost.
		for (let i = 0; i < 12; i++) {
			const forged = callbackFor(String(5000000000000000 + i));
			const result = await deliverWithToken(forged, 'anything');
			expect(result.response).toMatchObject({
				success: false,
				statusCode: i < 10 ? 401 : 503,
			});
		}
		expect(calls).toHaveLength(10);
		// A cached secret still verifies after the cap is reached.
		clearSmartsheetWebhookSecrets();
		calls = [];
		const first = callbackFor('8444254503626628');
		await deliverWithToken(first, '216ejjzdnq17mq1q8xs7d4hu8b');
		for (let i = 0; i < 10; i++) {
			await deliverWithToken(callbackFor(String(6000000000000000 + i)), 'x');
		}
		expect(
			(await deliverWithToken(first, '216ejjzdnq17mq1q8xs7d4hu8b')).response,
		).toMatchObject({ success: true });
		expect(calls).toHaveLength(10);
	});

	it("reads a tenant's webhook with that tenant's stored token, not the default key", async () => {
		const body = callbackFor('1234567890123456');
		const ctx = {
			key: '',
			tenantId: 'acme',
			options: { key: 'default-tenant-token' },
			keys: {
				get_api_key: () => Promise.resolve('acme-token'),
				get_region: () => Promise.resolve('eu'),
				get_webhook_signature: () => Promise.resolve(null),
			},
		} as unknown as SmartsheetContext;
		const result = await smartsheetWebhooksNested.sheet.events.handler(ctx, {
			payload: JSON.parse(body),
			rawBody: body,
			headers: {
				'smartsheet-hmac-sha256': sign(body, 'a7c1d2b49f3e8d6c5b4a3f2e1d'),
			},
		});
		expect(result).toMatchObject({ success: true });
		expect(calls).toEqual([
			{
				url: 'https://api.smartsheet.eu/2.0/webhooks/1234567890123456',
				auth: 'Bearer acme-token',
			},
		]);
	});

	it('reads the secret again at once when the cached one fails (a reset elsewhere)', async () => {
		const first = callbackFor('8444254503626628');
		await deliverWithToken(first, '216ejjzdnq17mq1q8xs7d4hu8b');
		// Reset in Smartsheet itself: the next callback is signed with the new secret.
		secrets['8444254503626628'] = 'new0secret0from0the0app0000';
		expect(
			(await deliverWithToken(first, 'new0secret0from0the0app0000')).response,
		).toMatchObject({ success: true });
		expect(calls).toHaveLength(2);
	});

	it('stops accepting the old secret once webhooks.resetSharedSecret succeeds', async () => {
		const first = callbackFor('8444254503626628');
		expect(
			(await deliverWithToken(first, '216ejjzdnq17mq1q8xs7d4hu8b')).response,
		).toMatchObject({ success: true });
		const reset = createSmartsheetOperation('webhooks.resetSharedSecret');
		const result = await reset(
			{
				key: 'ss-token-123',
				options: {},
				keys: { get_region: () => Promise.resolve(null) },
				db: {},
				endpoints: {},
				$getAccountId: () => Promise.resolve('test-account'),
				// `unknown` because a test context fills only the fields endpoints read.
			} as unknown as SmartsheetContext,
			{ webhookId: 8444254503626628 },
		);
		expect(result).toMatchObject({
			result: { sharedSecret: 'rotated0secret0value0000001' },
		});
		// The old secret no longer verifies (the new one is read, and refuses it).
		expect(
			(await deliverWithToken(first, '216ejjzdnq17mq1q8xs7d4hu8b')).response,
		).toMatchObject({ success: false, statusCode: 401 });
		expect(
			(await deliverWithToken(first, 'rotated0secret0value0000001')).response,
		).toMatchObject({ success: true });
		expect(calls.map((call) => call.url)).toEqual([
			'https://api.smartsheet.com/2.0/webhooks/8444254503626628',
			'https://api.smartsheet.com/2.0/webhooks/8444254503626628/resetSharedSecret',
			'https://api.smartsheet.com/2.0/webhooks/8444254503626628',
		]);
	});

	it("keeps each account's secrets apart in one process", async () => {
		const first = callbackFor('8444254503626628');
		// The account that owns the webhook reads and caches its secret.
		expect(
			(await deliverWithToken(first, '216ejjzdnq17mq1q8xs7d4hu8b')).response,
		).toMatchObject({ success: true });
		// Another plugin instance on the default tenant, another token: its own
		// lookup is refused, so the same signed callback is refused there.
		expect(
			(
				await deliverWithToken(
					first,
					'216ejjzdnq17mq1q8xs7d4hu8b',
					'other-account-token',
				)
			).response,
		).toMatchObject({ success: false, statusCode: 401 });
		// That refusal is not cached for the owning account.
		expect(
			(await deliverWithToken(first, '216ejjzdnq17mq1q8xs7d4hu8b')).response,
		).toMatchObject({ success: true });
		expect(calls.map((call) => call.auth)).toEqual([
			'Bearer ss-token-123',
			'Bearer other-account-token',
		]);
	});

	it('never verifies with an expired secret once the lookups are used up', async () => {
		const start = Date.now();
		const now = jest.spyOn(Date, 'now').mockReturnValue(start);
		const first = callbackFor('8444254503626628');
		await deliverWithToken(first, '216ejjzdnq17mq1q8xs7d4hu8b');
		// Six minutes later (the secret is cached for five), with the tenant's
		// lookups used up by other webhook ids.
		now.mockReturnValue(start + 6 * 60_000);
		for (let i = 0; i < 10; i++) {
			await deliverWithToken(callbackFor(String(7000000000000000 + i)), 'x');
		}
		expect(
			(await deliverWithToken(first, '216ejjzdnq17mq1q8xs7d4hu8b')).response,
		).toEqual({
			success: false,
			statusCode: 503,
			error: 'Could not read the webhook secret; retry later',
		});
		// A minute on, the secret is read again and the retried callback verifies.
		now.mockReturnValue(start + 7 * 60_000 + 1);
		expect(
			(await deliverWithToken(first, '216ejjzdnq17mq1q8xs7d4hu8b')).response,
		).toMatchObject({ success: true });
		expect(calls).toHaveLength(12);
	});

	it('answers 503 (retried by Smartsheet) when the secret lookup fails', async () => {
		for (const status of [429, 500, 503]) {
			clearSmartsheetWebhookSecrets();
			failWith = status;
			const result = await deliverWithToken(
				callbackFor('8444254503626628'),
				'216ejjzdnq17mq1q8xs7d4hu8b',
			);
			expect(result.response).toEqual({
				success: false,
				statusCode: 503,
				error: 'Could not read the webhook secret; retry later',
			});
		}
	});

	it('keeps every digit of an id past 2^53', async () => {
		const body = callbackFor('8444254503626628').replace(
			'"id":7670198317672324',
			'"id":9007199254740993',
		);
		const ctx = {
			key: '',
			options: { key: 'ss-token-123' },
			// `unknown` because a test context fills only the fields the handler reads.
		} as unknown as SmartsheetContext;
		const result = await smartsheetWebhooksNested.sheet.events.handler(ctx, {
			payload: JSON.parse(body),
			rawBody: body,
			headers: {
				'smartsheet-hmac-sha256': sign(body, '216ejjzdnq17mq1q8xs7d4hu8b'),
			},
		});
		// The handler's data (what `after` hooks get) has the id as a digit
		// string, which the id schemas take, not rounded to ...992.
		expect(result).toMatchObject({ success: true });
		const text = JSON.stringify(result);
		expect(text).toContain('"id":"9007199254740993"');
		expect(text).not.toContain('9007199254740992');
		// Ids that fit in a number stay numbers.
		expect(text).toContain('"id":4583173393803140');
	});
});
