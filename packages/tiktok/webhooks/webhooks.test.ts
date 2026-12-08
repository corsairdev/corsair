import { createHmac } from 'node:crypto';
import type { RawWebhookRequest, WebhookRequest } from 'corsair/core';
import type { TikTokContext } from '../index';
import { tiktok } from '../index';
import type { TikTokWebhookEvent } from './index';
import {
	matchTikTokTenantWebhook,
	matchTikTokWebhook,
	protectTikTokWebhookHooks,
	resolveTikTokOAuthWebhookTenantLink,
	TIKTOK_WEBHOOK_EVENTS,
	tiktokWebhookEvent,
	tiktokWebhookSchemas,
	tiktokWebhooks,
	verifyTikTokSignature,
} from './index';

const clientSecret = 'northwind-client-secret-2026';
const now = 1765209600;

// `authorization.removed` is TikTok's own example
// (developers.tiktok.com/doc/webhooks-events); the Content Posting events
// carry the fields from the table on
// developers.tiktok.com/doc/content-posting-api-reference-get-video-status,
// with the publish id format from the direct post reference.
const envelope = {
	client_key: 'bwo2m45353a6k85',
	create_time: 1615338610,
	user_openid: 'act.example12345Example12345Example',
};
const deliveries: Record<TikTokWebhookEvent, Record<string, unknown>> = {
	'authorization.removed': { reason: 1 },
	'post.publish.failed': {
		publish_id: 'v_pub_file~v2-1.123456789',
		reason: 'file_format_check_failed',
		publish_type: 'DIRECT_PUBLISH',
	},
	'post.publish.complete': {
		publish_id: 'v_pub_file~v2-1.123456789',
		publish_type: 'DIRECT_PUBLISH',
	},
	'post.publish.inbox_delivered': {
		publish_id: 'v_inbox_file~v2-1.123456789',
		publish_type: 'INBOX_SHARE',
	},
	'post.publish.publicly_available': {
		publish_id: 'v_pub_file~v2-1.123456789',
		post_id: '7362543510921318698',
		publish_type: 'DIRECT_PUBLISH',
	},
	'post.publish.no_longer_publicaly_available': {
		publish_id: 'v_pub_file~v2-1.123456789',
		post_id: '7362543510921318698',
		publish_type: 'DIRECT_PUBLISH',
	},
};
const events = Object.keys(deliveries) as TikTokWebhookEvent[];

function delivery(event: TikTokWebhookEvent) {
	return {
		...envelope,
		event,
		content: JSON.stringify(deliveries[event]),
	};
}

function sign(rawBody: string, secret = clientSecret, t = now) {
	const s = createHmac('sha256', secret)
		.update(`${t}.${rawBody}`)
		.digest('hex');
	return {
		'content-type': 'application/json',
		'TikTok-Signature': `t=${t},s=${s}`,
	};
}

// Each event's webhook is typed to its own payload; the table tests feed
// them all the same way.
type AnyWebhook = {
	match: (request: RawWebhookRequest) => boolean;
	handler: (
		ctx: TikTokContext,
		request: WebhookRequest<unknown>,
	) => Promise<unknown>;
};
const webhookFor = (event: TikTokWebhookEvent) =>
	tiktokWebhooks[TIKTOK_WEBHOOK_EVENTS[event]] as unknown as AnyWebhook;

const ctx = { key: clientSecret } as unknown as TikTokContext;

beforeEach(() => {
	jest.useFakeTimers({ now: now * 1000 });
});
afterEach(() => {
	jest.useRealTimers();
});

describe('TikTok webhook events', () => {
	it.each(events)('accepts a signed %s event', async (event) => {
		const payload = delivery(event);
		const rawBody = JSON.stringify(payload);
		const headers = sign(rawBody);
		const webhook = webhookFor(event);

		expect(matchTikTokWebhook({ headers, body: rawBody })).toBe(true);
		expect(webhook.match({ headers, body: payload })).toBe(true);
		const name = TIKTOK_WEBHOOK_EVENTS[event];
		expect(tiktokWebhookSchemas[name].payload.safeParse(payload).success).toBe(
			true,
		);
		await expect(
			webhook.handler(ctx, { headers, payload, rawBody }),
		).resolves.toEqual({
			success: true,
			// `content` arrives as a JSON string and is handed on parsed.
			data: { ...payload, content: deliveries[event] },
		});
	});

	it.each(events)(
		'refuses a %s event that is altered or unsigned',
		async (event) => {
			const payload = delivery(event);
			const rawBody = JSON.stringify(payload);
			const webhook = webhookFor(event);

			await expect(
				webhook.handler(ctx, {
					headers: sign(rawBody, 'another-client-secret'),
					payload,
					rawBody,
				}),
			).resolves.toMatchObject({ success: false, statusCode: 401 });
			await expect(
				webhook.handler(ctx, {
					headers: sign(rawBody),
					payload,
					rawBody: rawBody.replace('act.example', 'act.another'),
				}),
			).resolves.toMatchObject({ success: false, statusCode: 401 });
			await expect(
				webhook.handler(ctx, {
					headers: { 'content-type': 'application/json' },
					payload,
					rawBody,
				}),
			).resolves.toMatchObject({ success: false, statusCode: 401 });
		},
	);

	it('refuses a signature more than five minutes old or ahead', () => {
		const rawBody = JSON.stringify(delivery('post.publish.complete'));
		const request = (t: number) => ({
			headers: sign(rawBody, clientSecret, t),
			rawBody,
		});
		expect(verifyTikTokSignature(request(now - 300), clientSecret, now)).toBe(
			true,
		);
		expect(verifyTikTokSignature(request(now - 301), clientSecret, now)).toBe(
			false,
		);
		expect(verifyTikTokSignature(request(now + 301), clientSecret, now)).toBe(
			false,
		);
	});

	it('refuses a malformed signature header and an empty secret', () => {
		const rawBody = JSON.stringify(delivery('post.publish.complete'));
		const check = (value: string, secret = clientSecret) =>
			verifyTikTokSignature(
				{ headers: { 'tiktok-signature': value }, rawBody },
				secret,
				now,
			);
		const good = sign(rawBody)['TikTok-Signature'];
		expect(check(good)).toBe(true);
		expect(check(good, '')).toBe(false);
		expect(check(`t=${now}`)).toBe(false);
		expect(check(`s=${'a'.repeat(64)}`)).toBe(false);
		expect(check(`t=${now},s=zz${'a'.repeat(62)}`)).toBe(false);
		expect(check(`t=soon,s=${'a'.repeat(64)}`)).toBe(false);
	});

	it('refuses a signed event whose content is not the documented JSON', async () => {
		const payload = {
			...delivery('post.publish.failed'),
			content: '{"reason":',
		};
		const rawBody = JSON.stringify(payload);
		await expect(
			webhookFor('post.publish.failed').handler(ctx, {
				headers: sign(rawBody),
				payload,
				rawBody,
			}),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
	});

	it('keeps a post id sent as an int64 number to its exact digits', async () => {
		const payload = {
			...delivery('post.publish.publicly_available'),
			// The number as TikTok can send it: past 2^53, so JSON.parse rounds it.
			content:
				'{"publish_id":"v_pub_file~v2-1.123456789","post_id":7362543510921318698}',
		};
		const rawBody = JSON.stringify(payload);
		const result = await webhookFor('post.publish.publicly_available').handler(
			ctx,
			{ headers: sign(rawBody), payload, rawBody },
		);
		expect(result).toMatchObject({
			success: true,
			data: { content: { post_id: '7362543510921318698' } },
		});
	});

	it('routes only its own event, and nothing without a client_key', () => {
		const body = JSON.stringify(delivery('post.publish.complete'));
		expect(tiktokWebhooks.publishComplete.match({ headers: {}, body })).toBe(
			true,
		);
		expect(tiktokWebhooks.publishFailed.match({ headers: {}, body })).toBe(
			false,
		);
		// Video Kit and Data Portability events aren't part of this plugin.
		expect(
			tiktokWebhookEvent({
				...envelope,
				event: 'video.publish.completed',
				content: '{}',
			}),
		).toBeUndefined();
		const { client_key: _, ...noKey } = delivery('post.publish.complete');
		expect(matchTikTokWebhook({ headers: {}, body: noKey })).toBe(false);
	});

	it('routes each event to the connected user it names', () => {
		for (const event of events) {
			expect(
				matchTikTokTenantWebhook({
					headers: {},
					body: JSON.stringify(delivery(event)),
				}),
			).toEqual({
				linkType: 'tiktok_open_id',
				externalId: 'act.example12345Example12345Example',
			});
		}
		const { user_openid: _, ...noUser } = delivery('authorization.removed');
		expect(matchTikTokTenantWebhook({ headers: {}, body: noUser })).toBeNull();
	});
});

describe('TikTok webhook hooks', () => {
	it('runs a before hook only for a signed delivery', async () => {
		const before = jest.fn((hookCtx, request) => ({
			ctx: hookCtx,
			args: request,
			continue: true,
		}));
		const hook = protectTikTokWebhookHooks({
			publishFailed: { before },
		})?.publishFailed;
		// `never`: the hook's request type is the parsed event; this test hands
		// it the raw delivery, as core does before the handler runs.
		const payload = delivery('post.publish.failed') as never;
		const rawBody = JSON.stringify(payload);

		await hook?.before?.(ctx, {
			headers: sign(rawBody, 'another-client-secret'),
			payload,
			rawBody,
		});
		expect(before).not.toHaveBeenCalled();
		await hook?.before?.(ctx, { headers: sign(rawBody), payload, rawBody });
		expect(before).toHaveBeenCalledTimes(1);
		await hook?.before?.(ctx, { headers: {}, payload, hubVerified: true });
		expect(before).toHaveBeenCalledTimes(2);
	});

	it('hands the hook the parsed event, with content as an object', async () => {
		const before = jest.fn((hookCtx, request) => ({
			ctx: hookCtx,
			args: request,
			continue: true,
		}));
		const hook = protectTikTokWebhookHooks({
			publishFailed: { before },
		})?.publishFailed;
		const sent = delivery('post.publish.failed');
		const rawBody = JSON.stringify(sent);
		await hook?.before?.(ctx, {
			headers: sign(rawBody),
			payload: sent as never,
			rawBody,
		});
		expect(before).toHaveBeenCalledTimes(1);
		const [, request] = before.mock.calls[0] ?? [];
		expect(typeof sent.content).toBe('string');
		expect(request.payload.content).toEqual(JSON.parse(String(sent.content)));
		expect(request.rawBody).toBe(rawBody);

		// Signed, but content isn't the event's JSON: the handler refuses it, so
		// the hook never runs.
		const broken = { ...sent, content: '{not json' };
		const brokenBody = JSON.stringify(broken);
		await hook?.before?.(ctx, {
			headers: sign(brokenBody),
			payload: broken as never,
			rawBody: brokenBody,
		});
		expect(before).toHaveBeenCalledTimes(1);
	});
});

describe('TikTok sign-in routing link', () => {
	it("links a new sign-in by the open_id TikTok's code exchange returns", async () => {
		await expect(
			resolveTikTokOAuthWebhookTenantLink({
				access_token: 'act.example12345Example12345Example',
				open_id: 'afd97af1-b87b-48b9-ac98-410aghda5344',
			}),
		).resolves.toEqual({
			linkType: 'tiktok_open_id',
			externalId: 'afd97af1-b87b-48b9-ac98-410aghda5344',
		});
		await expect(
			resolveTikTokOAuthWebhookTenantLink({ access_token: 'act.x' }),
		).resolves.toBeNull();
	});
});

describe('TikTok webhook secret', () => {
	type KeyBuilder = (ctx: unknown, source: 'webhook') => Promise<string>;
	const keyBuilderOf = (plugin: ReturnType<typeof tiktok>) =>
		plugin.keyBuilder as unknown as KeyBuilder;
	const keys = {
		get_webhook_signature: () => Promise.resolve(null),
		get_integration_credentials: () =>
			Promise.resolve({
				client_id: 'awkey',
				client_secret: 'tenant-app-secret',
			}),
	};

	it('uses the webhookSecret option for the default tenant', async () => {
		const plugin = tiktok({ webhookSecret: 'factory-secret' });
		await expect(
			keyBuilderOf(plugin)({ authType: 'oauth_2', keys }, 'webhook'),
		).resolves.toBe('factory-secret');
	});

	it("gives a named tenant its own app's client secret, not the option", async () => {
		const plugin = tiktok({ webhookSecret: 'factory-secret' });
		await expect(
			keyBuilderOf(plugin)(
				{ authType: 'oauth_2', tenantId: 'acme', keys },
				'webhook',
			),
		).resolves.toBe('tenant-app-secret');
		await expect(
			keyBuilderOf(plugin)(
				{
					authType: 'oauth_2',
					tenantId: 'acme',
					keys: {
						...keys,
						get_webhook_signature: () => Promise.resolve('stored-secret'),
					},
				},
				'webhook',
			),
		).resolves.toBe('stored-secret');
	});
});
