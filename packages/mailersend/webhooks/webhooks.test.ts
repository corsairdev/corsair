import { createHmac } from 'node:crypto';
import type { RawWebhookRequest, WebhookRequest } from 'corsair/core';
import type { MailerSendContext } from '../index';
import { mailersend } from '../index';
import { mailersendDeliveryFor } from './fixtures';
import type { MailerSendWebhookEvent } from './index';
import {
	MAILERSEND_TEST_SIGNING_SECRET,
	MAILERSEND_WEBHOOK_EVENTS,
	mailersendSigningSecrets,
	mailersendWebhookEvent,
	mailersendWebhookSchemas,
	mailersendWebhooks,
	matchMailerSendWebhook,
	protectMailerSendWebhookHooks,
	verifyMailerSendSignature,
} from './index';

// Two webhooks on the account's domain, each with its own signing secret.
const firstSecret = 'msws_northwind_7f3c2a91';
const secondSecret = 'msws_northwind_0b5d4e62';

const events = Object.keys(
	MAILERSEND_WEBHOOK_EVENTS,
) as MailerSendWebhookEvent[];
const signedEvents = events.filter((event) => event !== 'webhook.test');
const raw = (payload: unknown) => JSON.stringify(payload);

function sign(rawBody: string, secret = firstSecret) {
	return {
		'content-type': 'application/json',
		signature: createHmac('sha256', secret).update(rawBody).digest('hex'),
	};
}

// Each event's webhook is typed to its own payload; the table tests feed
// them all the same way.
type AnyWebhook = {
	match: (request: RawWebhookRequest) => boolean;
	handler: (
		ctx: MailerSendContext,
		request: WebhookRequest<unknown>,
	) => Promise<unknown>;
};
const webhookFor = (event: MailerSendWebhookEvent) =>
	mailersendWebhooks[MAILERSEND_WEBHOOK_EVENTS[event]] as unknown as AnyWebhook;

// The account stores both webhooks' secrets, separated by a space.
const ctx = {
	key: `${firstSecret} ${secondSecret}`,
} as unknown as MailerSendContext;

describe('MailerSend webhook signatures', () => {
	it("matches the docs' hash_hmac('sha256', $requestContent, $signingSecret)", () => {
		// Computed with Python's hmac.new(secret, body, hashlib.sha256).hexdigest(),
		// the docs' Python example, on this exact body.
		const rawBody =
			'{"type":"activity.sent","created_at":"2025-08-05T21:23:54.000000Z","data":{"id":"6892766a5b66e2daf3dc9155","type":"sent","recipient":"test@mailersend.com","meta":[]}}';
		const headers = {
			Signature:
				'af6e670cae47833fdb2217112fec98efdbe6438023ab343d3489e771a2623f25',
		};
		expect(verifyMailerSendSignature({ headers, rawBody }, firstSecret)).toBe(
			true,
		);
		expect(
			verifyMailerSendSignature(
				{ headers, rawBody: rawBody.replace('sent"', 'sent "') },
				firstSecret,
			),
		).toBe(false);
		expect(verifyMailerSendSignature({ headers, rawBody }, secondSecret)).toBe(
			false,
		);
	});

	it('accepts a delivery signed with any of the stored secrets', () => {
		const rawBody = raw(mailersendDeliveryFor('activity.delivered'));
		expect(
			mailersendSigningSecrets(`${firstSecret}, ${secondSecret}\n`),
		).toEqual([firstSecret, secondSecret]);
		expect(
			verifyMailerSendSignature({ headers: sign(rawBody), rawBody }, ctx.key),
		).toBe(true);
		const second = sign(rawBody, secondSecret);
		expect(
			verifyMailerSendSignature({ headers: second, rawBody }, ctx.key),
		).toBe(true);
		expect(
			verifyMailerSendSignature({ headers: second, rawBody }, firstSecret),
		).toBe(false);
	});

	it('refuses a malformed header, a missing body or an empty secret', () => {
		const rawBody = raw(mailersendDeliveryFor('activity.sent'));
		const good = sign(rawBody);
		const check = (headers: Record<string, string>, secret = firstSecret) =>
			verifyMailerSendSignature({ headers, rawBody }, secret);
		expect(check(good)).toBe(true);
		expect(check({ ...good, signature: ` ${good.signature} ` })).toBe(true);
		expect(check(good, '')).toBe(false);
		expect(check(good, ' , ')).toBe(false);
		expect(check({ ...good, signature: `sha256=${good.signature}` })).toBe(
			false,
		);
		expect(check({ ...good, signature: good.signature.slice(2) })).toBe(false);
		expect(check({ 'content-type': 'application/json' })).toBe(false);
		expect(verifyMailerSendSignature({ headers: good }, firstSecret)).toBe(
			false,
		);
	});
});

describe('MailerSend webhook events', () => {
	it.each(signedEvents)('accepts a signed %s delivery', async (event) => {
		const payload = mailersendDeliveryFor(event);
		const rawBody = raw(payload);
		const headers = sign(rawBody);
		const webhook = webhookFor(event);

		expect(matchMailerSendWebhook({ headers, body: rawBody })).toBe(true);
		expect(webhook.match({ headers, body: payload })).toBe(true);
		const name = MAILERSEND_WEBHOOK_EVENTS[event];
		expect(
			mailersendWebhookSchemas[name].payload.safeParse(payload).success,
		).toBe(true);
		expect(mailersendWebhookSchemas[name].description.length).toBeGreaterThan(
			40,
		);
		await expect(
			webhook.handler(ctx, { headers, payload, rawBody }),
		).resolves.toEqual({ success: true, data: payload });
	});

	it.each(signedEvents)(
		'refuses a %s delivery that is altered, unsigned or signed with the test secret',
		async (event) => {
			const payload = mailersendDeliveryFor(event);
			const rawBody = raw(payload);
			const webhook = webhookFor(event);

			await expect(
				webhook.handler(ctx, {
					headers: sign(rawBody, 'someone-elses-secret'),
					payload,
					rawBody,
				}),
			).resolves.toMatchObject({ success: false, statusCode: 401 });
			await expect(
				webhook.handler(ctx, {
					headers: sign(rawBody),
					payload,
					rawBody: rawBody.replace('"created_at"', '"created_at" '),
				}),
			).resolves.toMatchObject({ success: false, statusCode: 401 });
			await expect(
				webhook.handler(ctx, {
					headers: { 'content-type': 'application/json' },
					payload,
					rawBody,
				}),
			).resolves.toMatchObject({ success: false, statusCode: 401 });
			// The test secret is public: it signs only the ping.
			await expect(
				webhook.handler(ctx, {
					headers: sign(rawBody, MAILERSEND_TEST_SIGNING_SECRET),
					payload,
					rawBody,
				}),
			).resolves.toMatchObject({ success: false, statusCode: 401 });
		},
	);

	it("answers MailerSend's URL check, signed with the documented test secret", async () => {
		// The docs' ping, signed by Python's hmac with the docs' fixed test secret.
		const rawBody =
			'{"type":"webhook.test","message":"This is a ping test message","created_at":"2026-03-27T07:24:20.577080Z"}';
		const headers = {
			signature:
				'a05470dca8b12a876fd6917935083275be2b5fc87433d6b82bbca07a6b82d74e',
		};
		const payload = JSON.parse(rawBody);
		expect(matchMailerSendWebhook({ headers, body: rawBody })).toBe(true);
		// A tenant with no secrets stored yet: the webhook is being created.
		await expect(
			webhookFor('webhook.test').handler(
				{ key: '' } as unknown as MailerSendContext,
				{ headers, payload, rawBody },
			),
		).resolves.toEqual({ success: true, data: payload });
		await expect(
			webhookFor('webhook.test').handler(ctx, {
				headers: sign(rawBody),
				payload,
				rawBody,
			}),
		).resolves.toMatchObject({ success: true });
		await expect(
			webhookFor('webhook.test').handler(ctx, {
				headers: sign(rawBody, 'someone-elses-secret'),
				payload,
				rawBody,
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	});

	it('refuses a signed delivery missing the fields its event needs', async () => {
		const cases: [MailerSendWebhookEvent, unknown][] = [
			[
				'activity.sent',
				{ type: 'activity.sent', created_at: 'x', data: { type: 'sent' } },
			],
			[
				'sms.failed',
				{ ...mailersendDeliveryFor('sms.failed'), sms_number_id: undefined },
			],
			[
				'inbound.message',
				{ ...mailersendDeliveryFor('inbound.message'), inbound_id: '' },
			],
			[
				'domain.reputation_changed',
				{
					type: 'domain.reputation_changed',
					created_at: 'x',
					data: { domain_id: 'd' },
				},
			],
		];
		for (const [event, payload] of cases) {
			const rawBody = raw(payload);
			await expect(
				webhookFor(event).handler(ctx, {
					headers: sign(rawBody),
					payload,
					rawBody,
				}),
			).resolves.toMatchObject({ success: false, statusCode: 400 });
		}
	});

	it('keeps fields MailerSend adds later', async () => {
		// The activity fixture's `data` is an object; the helper's return type is a union.
		const delivery = mailersendDeliveryFor('activity.clicked') as {
			data: Record<string, unknown>;
		};
		const payload = {
			...delivery,
			data: { ...delivery.data, template_id: 'z3m5jgr8emldpyo6' },
		};
		const rawBody = raw(payload);
		await expect(
			webhookFor('activity.clicked').handler(ctx, {
				headers: sign(rawBody),
				payload,
				rawBody,
			}),
		).resolves.toMatchObject({
			success: true,
			data: { data: { template_id: 'z3m5jgr8emldpyo6' } },
		});
	});

	it('matches only its own event, and nothing without data', () => {
		const body = raw(mailersendDeliveryFor('activity.sent'));
		expect(mailersendWebhooks.activitySent.match({ headers: {}, body })).toBe(
			true,
		);
		expect(
			mailersendWebhooks.activityDelivered.match({ headers: {}, body }),
		).toBe(false);
		expect(
			mailersendWebhookEvent({ type: 'activity.archived', data: {} }),
		).toBeUndefined();
		expect(
			matchMailerSendWebhook({ headers: {}, body: { type: 'activity.sent' } }),
		).toBe(false);
		expect(
			matchMailerSendWebhook({
				headers: {},
				body: { type: 'activity.sent', data: [] },
			}),
		).toBe(false);
		expect(
			matchMailerSendWebhook({ headers: {}, body: { type: 'webhook.test' } }),
		).toBe(false);
		expect(matchMailerSendWebhook({ headers: {}, body: 'not json' })).toBe(
			false,
		);
	});
});

describe('MailerSend webhook hooks', () => {
	it('runs a before hook only for a signed delivery', async () => {
		const before = jest.fn((hookCtx, request) => ({
			ctx: hookCtx,
			args: request,
			continue: true,
		}));
		const hook = protectMailerSendWebhookHooks({
			activityOpened: { before },
		})?.activityOpened;
		// `never`: the hook's request type is the parsed event; this test hands
		// it the raw delivery, as core does before the handler runs.
		const payload = mailersendDeliveryFor('activity.opened') as never;
		const rawBody = raw(payload);

		await hook?.before?.(ctx, {
			headers: sign(rawBody, 'someone-elses-secret'),
			payload,
			rawBody,
		});
		expect(before).not.toHaveBeenCalled();
		await hook?.before?.(ctx, {
			headers: sign(rawBody, MAILERSEND_TEST_SIGNING_SECRET),
			payload,
			rawBody,
		});
		expect(before).not.toHaveBeenCalled();
		await hook?.before?.(ctx, { headers: sign(rawBody), payload, rawBody });
		expect(before).toHaveBeenCalledTimes(1);
		await hook?.before?.(ctx, { headers: {}, payload, hubVerified: true });
		expect(before).toHaveBeenCalledTimes(2);
	});

	it('runs no before hook for a signed delivery the handler refuses', async () => {
		const before = jest.fn((hookCtx, request) => ({
			ctx: hookCtx,
			args: request,
			continue: true,
		}));
		const hook = protectMailerSendWebhookHooks({
			smsFailed: { before },
		})?.smsFailed;
		const { sms_number_id: _, ...rest } = mailersendDeliveryFor('sms.failed');
		const payload = rest as never;
		const rawBody = raw(payload);
		const request = { headers: sign(rawBody), payload, rawBody };

		await expect(
			webhookFor('sms.failed').handler(ctx, request),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
		const skipped = await hook?.before?.(ctx, request);
		expect(before).not.toHaveBeenCalled();
		expect(skipped).toMatchObject({ continue: true });
	});
});

describe('MailerSend webhook secret', () => {
	type KeyBuilder = (ctx: unknown, source: 'webhook') => Promise<string>;
	const keyBuilderOf = (plugin: ReturnType<typeof mailersend>) =>
		plugin.keyBuilder as unknown as KeyBuilder;
	const keys = {
		get_webhook_signature: () =>
			Promise.resolve(`${firstSecret} ${secondSecret}`),
	};

	it('reads the webhookSecret option and the stored secrets for the default tenant', async () => {
		await expect(
			keyBuilderOf(mailersend({ webhookSecret: 'msws_option' }))(
				{ authType: 'api_key', keys },
				'webhook',
			),
		).resolves.toBe(`msws_option ${firstSecret} ${secondSecret}`);
		await expect(
			keyBuilderOf(mailersend({ webhookSecret: 'msws_option' }))(
				{
					authType: 'api_key',
					keys: { get_webhook_signature: () => Promise.resolve(null) },
				},
				'webhook',
			),
		).resolves.toBe('msws_option');
	});

	it("gives a named tenant its account's stored secrets, never the option", async () => {
		const plugin = mailersend({ webhookSecret: 'msws_option' });
		await expect(
			keyBuilderOf(plugin)(
				{ authType: 'api_key', tenantId: 'northwind', keys },
				'webhook',
			),
		).resolves.toBe(`${firstSecret} ${secondSecret}`);
		await expect(
			keyBuilderOf(plugin)(
				{
					authType: 'api_key',
					tenantId: 'northwind',
					keys: { get_webhook_signature: () => Promise.resolve(null) },
				},
				'webhook',
			),
		).resolves.toBe('');
	});

	it('uses the stored secrets for the default tenant without the option', async () => {
		await expect(
			keyBuilderOf(mailersend())({ authType: 'api_key', keys }, 'webhook'),
		).resolves.toBe(`${firstSecret} ${secondSecret}`);
	});
});

describe('MailerSend webhooks for two accounts', () => {
	// Two accounts each added a webhook with their tenant in the URL
	// (?tenantId=<tenant>). Payloads name only a domain, so the tenant comes
	// from the URL, and each tenant's secrets check its own deliveries.
	type KeyBuilder = (ctx: unknown, source: 'webhook') => Promise<string>;
	const keyBuilder = mailersend().keyBuilder as unknown as KeyBuilder;
	const stored: Record<string, string> = {
		northwind: 'msws_northwind_7f3c2a91',
		contoso: 'msws_contoso_5e1d9b07',
	};
	const secretsOf = (tenantId: string) =>
		keyBuilder(
			{
				authType: 'api_key',
				tenantId,
				keys: {
					get_webhook_signature: () => Promise.resolve(stored[tenantId]),
				},
			},
			'webhook',
		);

	it("accepts a delivery only with the secrets of the tenant in the webhook's URL", async () => {
		const payload = mailersendDeliveryFor('activity.hard_bounced');
		const rawBody = raw(payload);
		const headers = sign(rawBody, stored.northwind);
		const webhook = webhookFor('activity.hard_bounced');
		const deliverTo = async (tenantId: string) =>
			webhook.handler(
				{ key: await secretsOf(tenantId) } as unknown as MailerSendContext,
				{ headers, payload, rawBody },
			);

		await expect(deliverTo('northwind')).resolves.toMatchObject({
			success: true,
		});
		await expect(deliverTo('contoso')).resolves.toMatchObject({
			success: false,
			statusCode: 401,
		});
	});
});
