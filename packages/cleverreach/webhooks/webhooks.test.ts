import { createCipheriv, createHash } from 'node:crypto';
import { processWebhook } from 'corsair';
import type { RawWebhookRequest, WebhookRequest } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import type { CleverReachContext } from '../index';
import { cleverreach } from '../index';
import type { CleverReachWebhookEvent } from './index';
import {
	CLEVERREACH_WEBHOOK_EVENTS,
	cleverreachVerificationAnswer,
	cleverreachWebhookEvent,
	cleverreachWebhookSchemas,
	cleverreachWebhooks,
	decryptCleverReachValue,
	isCleverReachVerification,
	matchCleverReachWebhook,
	parseCleverReachWebhookSecret,
	protectCleverReachWebhookHooks,
	verifyCleverReachCallToken,
} from './index';

// What webhooks.register stores on a tenant: the `verify` value it sent and
// the `call_token` CleverReach returned (its `secret` is added in the
// encrypted-field tests).
const verifyToken = 'acme-verify-token-0001';
const callToken = 'c4ll7ok3n-acme-8f2d61';
const stored = `verify=${verifyToken} call=${callToken}`;
const ctx = { key: stored } as unknown as CleverReachContext;

// The docs' example payloads (developers.cleverreach.com/docs/guides/webhooks/events).
const PAYLOADS: Record<string, Record<string, unknown>> = {
	receiver: { pool_id: '42', group_id: '1939' },
	form: { form_id: '23', group_id: '1939' },
	flow: {
		id: '9d1d0f4e-21aa-4f17-8d28-2f0c8d46be10',
		name: 'Example flow',
		playbook: 'subscribe_embedded',
	},
	filter: { filter_id: '23', group_id: '1939' },
	group: { group_id: '1939' },
	automation: { collection_id: '123456789' },
};
const events = Object.keys(
	CLEVERREACH_WEBHOOK_EVENTS,
) as CleverReachWebhookEvent[];
const deliveryFor = (event: CleverReachWebhookEvent) => ({
	event,
	condition: '1939',
	payload:
		event === 'receiver.deleted'
			? { pool_id: '42', email: 'encrypted-email-value', group_id: '1939' }
			: PAYLOADS[event.split('.')[0] as string],
});
const headersWith = (token = callToken) => ({
	'content-type': 'application/json',
	'x-cr-calltoken': token,
});

type AnyWebhook = {
	match: (request: RawWebhookRequest) => boolean;
	handler: (
		ctx: CleverReachContext,
		request: WebhookRequest<unknown>,
	) => Promise<Record<string, unknown>>;
};
const webhookFor = (event: CleverReachWebhookEvent) =>
	cleverreachWebhooks[
		CLEVERREACH_WEBHOOK_EVENTS[event]
	] as unknown as AnyWebhook;
const verification = cleverreachWebhooks.verification as unknown as AnyWebhook;

describe('CleverReach webhook routing', () => {
	it.each(events)('routes %s by its body alone', (event) => {
		const body = JSON.stringify(deliveryFor(event));
		expect(cleverreachWebhookEvent(body)).toBe(event);
		expect(matchCleverReachWebhook({ headers: {}, body })).toBe(true);
		for (const other of events) {
			expect(webhookFor(other).match({ headers: {}, body })).toBe(
				other === event,
			);
		}
		expect(verification.match({ headers: {}, body })).toBe(false);
	});

	it('leaves other bodies alone', () => {
		for (const body of [
			{ event: 'receiver.subscribed' },
			{ event: 'receiver.moved', payload: { pool_id: '42' } },
			{ type: 'receiver.subscribed', payload: {} },
			'not json',
			[],
		]) {
			expect(matchCleverReachWebhook({ headers: {}, body })).toBe(false);
		}
	});

	it("matches CleverReach's verification GET: a secret parameter and no body", () => {
		const check = { headers: {}, body: '', query: { secret: 'cr-secret-1' } };
		expect(isCleverReachVerification(check)).toBe(true);
		expect(matchCleverReachWebhook(check)).toBe(true);
		expect(verification.match(check)).toBe(true);
		expect(
			isCleverReachVerification({ headers: {}, body: undefined, query: {} }),
		).toBe(false);
		expect(
			isCleverReachVerification({
				headers: {},
				body: deliveryFor('group.created'),
				query: { secret: 'cr-secret-1' },
			}),
		).toBe(false);
	});
});

describe('CleverReach call token', () => {
	it.each(events)('accepts %s with the stored call token', async (event) => {
		const payload = deliveryFor(event);
		const result = await webhookFor(event).handler(ctx, {
			headers: headersWith(),
			payload,
			rawBody: JSON.stringify(payload),
		});
		expect(result).toMatchObject({ success: true, data: payload });
	});

	it.each(events)('refuses %s without the right call token', async (event) => {
		const payload = deliveryFor(event);
		for (const headers of [
			headersWith('c4ll7ok3n-acme-8f2d62'),
			{ 'content-type': 'application/json' },
			headersWith(verifyToken),
		]) {
			await expect(
				webhookFor(event).handler(ctx, {
					headers,
					payload,
					rawBody: JSON.stringify(payload),
				}),
			).resolves.toMatchObject({ success: false, statusCode: 401 });
		}
	});

	it('takes a delivery Hub verified without the header', async () => {
		const payload = deliveryFor('receiver.subscribed');
		await expect(
			webhookFor('receiver.subscribed').handler(
				{ key: '' } as unknown as CleverReachContext,
				{ headers: {}, payload, hubVerified: true },
			),
		).resolves.toMatchObject({ success: true });
	});

	it('refuses a signed delivery whose payload lacks its id', async () => {
		const payload = { event: 'group.created', payload: { name: 'x' } };
		await expect(
			webhookFor('group.created').handler(ctx, {
				headers: headersWith(),
				payload,
				rawBody: JSON.stringify(payload),
			}),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
	});

	it('reads the stored verify token, every call token and every secret', () => {
		expect(
			parseCleverReachWebhookSecret(
				`  verify=${verifyToken}\ncall=one secret=s1 call=two  secret=s2`,
			),
		).toEqual({
			verifyToken,
			callTokens: ['one', 'two'],
			secrets: ['s1', 's2'],
		});
		expect(parseCleverReachWebhookSecret('')).toEqual({
			callTokens: [],
			secrets: [],
		});
		expect(
			verifyCleverReachCallToken(
				{ headers: { 'X-CR-Calltoken': 'two' } },
				'verify=v call=one call=two',
			),
		).toBe(true);
		// Before the registration's call token is stored, nothing is accepted.
		expect(
			verifyCleverReachCallToken(
				{ headers: headersWith(verifyToken) },
				`verify=${verifyToken}`,
			),
		).toBe(false);
	});

	it('runs a before hook only for a delivery the handler accepts', async () => {
		const before = jest.fn((hookCtx: unknown, args: unknown) => ({
			ctx: hookCtx,
			args,
			continue: true,
		}));
		const hooks = protectCleverReachWebhookHooks({
			groupCreated: { before },
		} as never) as unknown as Record<
			string,
			{ before: (ctx: unknown, request: unknown) => unknown }
		>;
		const payload = deliveryFor('group.created');
		await hooks.groupCreated?.before(ctx, {
			headers: headersWith('wrong'),
			payload,
		});
		expect(before).not.toHaveBeenCalled();
		await hooks.groupCreated?.before(ctx, { headers: headersWith(), payload });
		expect(before).toHaveBeenCalledTimes(1);
	});
});

describe('CleverReach verification GET', () => {
	it('answers the verify token, a space and the secret', async () => {
		const request = {
			headers: {},
			payload: {},
			query: { secret: 'cr-secret-1' },
		};
		expect(cleverreachVerificationAnswer(request, stored)).toBe(
			`${verifyToken} cr-secret-1`,
		);
		await expect(verification.handler(ctx, request)).resolves.toMatchObject({
			success: true,
			returnToSender: { validationToken: `${verifyToken} cr-secret-1` },
		});
	});

	it('refuses to answer without a stored verify token', async () => {
		const request = {
			headers: {},
			payload: {},
			query: { secret: 'cr-secret-1' },
		};
		await expect(
			verification.handler(
				{ key: `call=${callToken}` } as unknown as CleverReachContext,
				request,
			),
		).resolves.toMatchObject({ success: false, statusCode: 403 });
		// A verify token equal to a call token would publish the call token.
		expect(
			cleverreachVerificationAnswer(request, 'verify=same call=same'),
		).toBeUndefined();
	});

	it('answers through processWebhook with the tenant in the URL', async () => {
		const corsair = createCorsair({
			plugins: [
				cleverreach({ key: 'fixture-access-token', webhookSecret: stored }),
			],
		});
		const result = await processWebhook(corsair, {}, '', {
			secret: 'cr-secret-2',
		});
		expect(result).toMatchObject({
			plugin: 'cleverreach',
			action: 'verification',
			returnToSender: { validationToken: `${verifyToken} cr-secret-2` },
		});
	});
});

describe('CleverReach encrypted fields', () => {
	const secret = 'corsair-plugin-test-encryption-secret';

	it("decrypts a value made with the docs' scheme by the openssl CLI", () => {
		// printf %s 'jane@example.com' | openssl enc -aes-256-cbc -nosalt
		//   -K "$(printf %s "$secret" | openssl dgst -sha256 -hex)" -iv 00112233445566778899aabbccddeeff
		// with the IV in front, as CleverReach sends it.
		const encrypted =
			'00112233445566778899aabbccddeeff242cbf42982d143cd70cd975d61bf7132977cac6ce273e8fe2a1909f585a88dd';
		expect(decryptCleverReachValue(encrypted, secret)).toBe('jane@example.com');
		expect(decryptCleverReachValue(encrypted, 'another secret')).not.toBe(
			'jane@example.com',
		);
	});

	it('round-trips with a random IV and refuses what is not hex ciphertext', () => {
		const iv = Buffer.from('0f1e2d3c4b5a69788796a5b4c3d2e1f0', 'hex');
		const cipher = createCipheriv(
			'aes-256-cbc',
			createHash('sha256').update(secret).digest(),
			iv,
		);
		const hex = Buffer.concat([
			iv,
			cipher.update('bruce@gotham.com', 'utf8'),
			cipher.final(),
		]).toString('hex');
		expect(decryptCleverReachValue(hex, secret)).toBe('bruce@gotham.com');
		expect(
			decryptCleverReachValue('encrypted-email-value', secret),
		).toBeUndefined();
		expect(decryptCleverReachValue('00ff', secret)).toBeUndefined();
	});

	it("adds receiver.deleted's decrypted email when a stored secret opens it", async () => {
		const encrypted =
			'00112233445566778899aabbccddeeff242cbf42982d143cd70cd975d61bf7132977cac6ce273e8fe2a1909f585a88dd';
		const payload = {
			event: 'receiver.deleted',
			condition: '1939',
			payload: { pool_id: '42', group_id: '1939', email: encrypted },
		};
		const deliver = (key: string) =>
			webhookFor('receiver.deleted').handler(
				{ key } as unknown as CleverReachContext,
				{ headers: headersWith(), payload, rawBody: JSON.stringify(payload) },
			);
		// A wrong secret can pass the CBC padding check and give bytes, not an address.
		expect(
			decryptCleverReachValue(encrypted, 'older-secret-705'),
		).toBeDefined();
		expect(decryptCleverReachValue(encrypted, 'older-secret-705')).not.toMatch(
			/^[^@\s]+@[^@\s]+$/,
		);
		// The registration's secret is stored after older ones.
		await expect(
			deliver(
				`${stored} secret=older-secret-705 secret=older-secret secret=${secret}`,
			),
		).resolves.toMatchObject({
			success: true,
			data: {
				payload: { email: encrypted, decrypted_email: 'jane@example.com' },
			},
		});
		const withoutSecret = await deliver(stored);
		expect(withoutSecret).toMatchObject({ success: true });
		expect(
			(withoutSecret.data as { payload: Record<string, unknown> }).payload,
		).not.toHaveProperty('decrypted_email');
	});
});

describe('CleverReach webhook secret', () => {
	type KeyBuilder = (ctx: unknown, source: 'webhook') => Promise<string>;
	const keyBuilderOf = (plugin: ReturnType<typeof cleverreach>) =>
		plugin.keyBuilder as unknown as KeyBuilder;
	const keys = { get_webhook_signature: () => Promise.resolve(stored) };

	it('reads the webhookSecret option, then the stored secret, for the default tenant', async () => {
		await expect(
			keyBuilderOf(
				cleverreach({ webhookSecret: 'verify=option call=option-call' }),
			)({ authType: 'oauth_2', keys }, 'webhook'),
		).resolves.toBe(`verify=option call=option-call ${stored}`);
		await expect(
			keyBuilderOf(cleverreach())({ authType: 'oauth_2', keys }, 'webhook'),
		).resolves.toBe(stored);
	});

	it("gives a named tenant its account's stored secret, never the option", async () => {
		const plugin = cleverreach({
			webhookSecret: 'verify=option call=option-call',
		});
		await expect(
			keyBuilderOf(plugin)(
				{ authType: 'oauth_2', tenantId: 'northwind', keys },
				'webhook',
			),
		).resolves.toBe(stored);
		await expect(
			keyBuilderOf(plugin)(
				{
					authType: 'oauth_2',
					tenantId: 'northwind',
					keys: { get_webhook_signature: () => Promise.resolve(null) },
				},
				'webhook',
			),
		).resolves.toBe('');
	});
});

describe('CleverReach webhooks for two accounts', () => {
	// Two tenants each registered their own endpoint (?tenantId=<tenant>), so
	// each got its own call token. The payload names no account, so the tenant
	// comes from the URL and only its own call token is accepted.
	type KeyBuilder = (ctx: unknown, source: 'webhook') => Promise<string>;
	const keyBuilder = cleverreach().keyBuilder as unknown as KeyBuilder;
	const storedBy: Record<string, string> = {
		northwind: 'verify=northwind-verify-01 call=northwind-call-7f3c',
		contoso: 'verify=contoso-verify-002 call=contoso-call-5e1d',
	};
	const secretOf = (tenantId: string) =>
		keyBuilder(
			{
				authType: 'oauth_2',
				tenantId,
				keys: {
					get_webhook_signature: () => Promise.resolve(storedBy[tenantId]),
				},
			},
			'webhook',
		);

	it("accepts a delivery only with the call token of the tenant in the endpoint's URL", async () => {
		const payload = deliveryFor('receiver.subscribed');
		const deliverTo = async (tenantId: string) =>
			webhookFor('receiver.subscribed').handler(
				{ key: await secretOf(tenantId) } as unknown as CleverReachContext,
				{ headers: headersWith('northwind-call-7f3c'), payload },
			);
		await expect(deliverTo('northwind')).resolves.toMatchObject({
			success: true,
		});
		await expect(deliverTo('contoso')).resolves.toMatchObject({
			success: false,
			statusCode: 401,
		});
	});

	it("answers each tenant's verification with its own verify token", async () => {
		const request = { headers: {}, payload: {}, query: { secret: 's3' } };
		await expect(
			verification.handler(
				{ key: await secretOf('contoso') } as unknown as CleverReachContext,
				request,
			),
		).resolves.toMatchObject({
			returnToSender: { validationToken: 'contoso-verify-002 s3' },
		});
	});
});

describe('CleverReach webhook schemas', () => {
	it('describes every event and the verification', () => {
		expect(Object.keys(cleverreachWebhookSchemas).sort()).toEqual(
			[...Object.values(CLEVERREACH_WEBHOOK_EVENTS), 'verification'].sort(),
		);
	});
});
