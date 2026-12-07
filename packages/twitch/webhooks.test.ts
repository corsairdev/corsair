import { createHmac } from 'node:crypto';
import type { WebhookRequest } from 'corsair/core';
import type { TwitchContext } from './index';
import {
	matchesTwitchWebhook,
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

it('verifies the callback challenge and returns its plain-text token', async () => {
	const request = sign(
		{
			subscription: { id: 'test', type: 'stream.online', version: '1' },
			challenge: 'fixture-challenge',
		},
		'webhook_callback_verification',
	);
	const handler = twitchWebhooks.eventSub.challenge;
	expect(
		handler.match({ body: request.payload, headers: request.headers }),
	).toBe(true);
	await expect(handler.handler(ctx, request)).resolves.toMatchObject({
		success: true,
		returnToSender: { validationToken: 'fixture-challenge' },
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
