import { createHmac } from 'node:crypto';
import type { WebhookRequest } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import type { TwitchContext } from './index';
import { twitch } from './index';
import {
	matchesTwitchWebhook,
	matchTwitchTenantWebhook,
	twitchWebhooks,
	verifyTwitchWebhook,
} from './webhooks';
import { eventDefinitions } from './webhooks/events';

const fixtureSecret = 'test-signing-secret';
const ctx = { key: fixtureSecret } as TwitchContext;
const messageId = 'twitch-test-message';

function sign(
	payload: unknown,
	type = 'notification',
	timestamp = new Date().toISOString(),
): WebhookRequest {
	const rawBody = JSON.stringify(payload);
	const signature = createHmac('sha256', fixtureSecret)
		.update(messageId + timestamp + rawBody)
		.digest('hex');
	return {
		payload,
		rawBody,
		headers: {
			'Twitch-Eventsub-Message-Id': messageId,
			'Twitch-Eventsub-Message-Type': type,
			'Twitch-Eventsub-Message-Timestamp': timestamp,
			'Twitch-Eventsub-Message-Signature': `sha256=${signature}`,
		},
	};
}

function tamper(request: WebhookRequest) {
	return { ...request, rawBody: request.rawBody + ' ' };
}

function sample(schema: unknown): unknown {
	if (!schema || typeof schema !== 'object') return null;
	const {
		type,
		enum: values,
		properties,
		items,
	} = schema as {
		type?: string;
		enum?: string[];
		properties?: Record<string, unknown>;
		items?: unknown;
	};
	switch (type) {
		case 'object':
			return Object.fromEntries(
				Object.entries(properties ?? {}).map(([name, field]) => [
					name,
					sample(field),
				]),
			);
		case 'array':
			return [sample(items)];
		case 'integer':
		case 'number':
			return 1;
		case 'boolean':
			return true;
		case 'string':
			return values?.[0] ?? 'fixture';
		default:
			return null;
	}
}

it.each(Object.keys(eventDefinitions) as (keyof typeof eventDefinitions)[])(
	'validates signed %s notifications',
	async (name) => {
		const definition = eventDefinitions[name];
		const subscription = {
			id: 'subscription-fixture',
			type: definition.type,
			version: definition.version,
		};
		const data = sample(definition.fields);
		const payload = {
			subscription,
			[definition.type === 'drop.entitlement.grant' ? 'events' : 'event']: data,
		};
		const request = sign(payload);
		const handler = twitchWebhooks.eventSub[name];
		const incoming = { body: payload, headers: request.headers };
		expect(matchesTwitchWebhook(incoming)).toBe(true);
		expect(handler.match(incoming)).toBe(true);
		const result = await handler.handler(ctx, request);
		expect(result).toEqual({ success: true, data: payload });
		await expect(handler.handler(ctx, tamper(request))).resolves.toMatchObject({
			success: false,
			statusCode: 401,
		});
	},
);

it('verifies the documented callback challenge and matches its subscription', async () => {
	const request = sign(
		{
			challenge: 'pogchamp-kappa-360noscope-vohiyo',
			subscription: {
				id: 'f1c2a387-161a-49f9-a165-0f21d7a4e1c4',
				status: 'webhook_callback_verification_pending',
				type: 'channel.follow',
				version: '2',
				cost: 0,
				condition: { broadcaster_user_id: '12826', moderator_user_id: '12826' },
				transport: {
					method: 'webhook',
					callback: 'https://example.com/webhooks/callback',
				},
				created_at: '2019-11-16T10:11:12.634234626Z',
			},
		},
		'webhook_callback_verification',
	);
	const incoming = { body: request.payload, headers: request.headers };
	const handler = twitchWebhooks.eventSub.challenge;
	expect(handler.match(incoming)).toBe(true);
	expect(matchTwitchTenantWebhook(incoming)).toEqual({
		linkType: 'subscription_id',
		externalId: 'f1c2a387-161a-49f9-a165-0f21d7a4e1c4',
	});
	await expect(handler.handler(ctx, request)).resolves.toMatchObject({
		success: true,
		returnToSender: { validationToken: 'pogchamp-kappa-360noscope-vohiyo' },
	});
	await expect(handler.handler(ctx, tamper(request))).resolves.toMatchObject({
		success: false,
		statusCode: 401,
	});
});

it('verifies revocation and preserves the provider status', async () => {
	const payload = {
		subscription: {
			id: 'test',
			type: 'stream.online',
			version: '1',
			status: 'authorization_revoked',
		},
	};
	const request = sign(payload, 'revocation');
	const handler = twitchWebhooks.eventSub.revocation;
	expect(
		handler.match({ body: request.payload, headers: request.headers }),
	).toBe(true);
	await expect(handler.handler(ctx, request)).resolves.toEqual({
		success: true,
		data: payload,
	});
	await expect(handler.handler(ctx, tamper(request))).resolves.toMatchObject({
		success: false,
		statusCode: 401,
	});
});

it('rejects stale timestamps, missing bytes and duplicate signature headers', () => {
	const payload = { event: {} };
	const current = sign(payload);
	expect(verifyTwitchWebhook(fixtureSecret, current)).toBe(true);
	expect(
		verifyTwitchWebhook(fixtureSecret, { ...current, rawBody: undefined }),
	).toBe(false);
	const stale = sign(
		payload,
		'notification',
		new Date(Date.now() - 11 * 60_000).toISOString(),
	);
	expect(verifyTwitchWebhook(fixtureSecret, stale)).toBe(false);
	expect(
		verifyTwitchWebhook(fixtureSecret, {
			...current,
			headers: {
				...current.headers,
				'twitch-eventsub-message-signature': 'duplicate',
			},
		}),
	).toBe(false);
});

it('accepts Hub-verified EventSub deliveries without a signing key', async () => {
	const { webhooks } = createCorsair({ plugins: [twitch()] }).twitch;
	const timestamp = new Date().toISOString();
	const subscription = {
		id: 'f1c2a387-161a-49f9-a165-0f21d7a4e1c4',
		type: 'stream.online',
		version: '1',
	};
	const payload = {
		subscription,
		event: {
			id: '9001',
			broadcaster_user_id: '12826',
			broadcaster_user_login: 'twitchdev',
			broadcaster_user_name: 'TwitchDev',
			type: 'live',
			started_at: '2020-10-11T10:11:45.672Z',
		},
	};
	const notification = await webhooks.eventSub.streamOnlineV1.handler({
		hubVerified: true,
		payload,
		headers: {
			'Twitch-Eventsub-Message-Type': 'notification',
			'Twitch-Eventsub-Message-Timestamp': timestamp,
		},
	});
	expect(notification).toMatchObject({ success: true, data: payload });
	expect(notification?.statusCode ?? 200).toBe(200);

	const challenge = 'pogchamp-kappa-360noscope-vohiyo';
	const verification = await webhooks.eventSub.challenge.handler({
		hubVerified: true,
		payload: { challenge, subscription },
		headers: {
			'Twitch-Eventsub-Message-Type': 'webhook_callback_verification',
			'Twitch-Eventsub-Message-Timestamp': timestamp,
		},
	});
	expect(verification).toMatchObject({
		success: true,
		returnToSender: { validationToken: challenge },
		responseHeaders: { 'content-type': 'text/plain; charset=utf-8' },
	});
	expect(verification?.statusCode ?? 200).toBe(200);
	await expect(
		webhooks.eventSub.streamOnlineV1.handler({
			hubVerified: true,
			payload,
			headers: {
				'Twitch-Eventsub-Message-Type': 'notification',
				'Twitch-Eventsub-Message-Timestamp': new Date(
					Date.now() - 11 * 60_000,
				).toISOString(),
			},
		}),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});
