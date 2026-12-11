import type {
	CorsairWebhook,
	RawWebhookRequest,
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import { z } from 'zod';
import type { GoogleBusinessProfileContext } from '../index';
import { verifyPubSub } from './pubsub-auth';

export type { PubSubResolver } from './pubsub-auth';

const push = z.looseObject({
	subscription: z.string().min(1),
	message: z.looseObject({
		data: z.string().min(1),
		messageId: z.string().min(1),
		publishTime: z.string().nullish(),
	}),
});
const notification = z.record(z.string(), z.unknown());
const output = push.extend({
	message: push.shape.message
		.omit({ data: true })
		.extend({ data: notification }),
});

function readPush(body: unknown) {
	try {
		return push.parse(typeof body === 'string' ? JSON.parse(body) : body);
	} catch {
		return undefined;
	}
}

const received: CorsairWebhook<
	GoogleBusinessProfileContext,
	z.infer<typeof push>,
	z.infer<typeof output>
> = {
	match: (request) => readPush(request.body) !== undefined,
	handler: async (ctx, { headers, payload, hubVerified }) => {
		const delivery = readPush(payload);
		if (!delivery) {
			return {
				success: false,
				statusCode: 400,
				error: 'Unconfigured Business Profile subscription',
			};
		}
		if (!hubVerified) {
			const expected = await ctx.options.pubsub?.(
				ctx.tenantId,
				delivery.subscription,
			);
			if (!expected || delivery.subscription !== expected.subscription) {
				return {
					success: false,
					statusCode: 400,
					error: 'Unconfigured Business Profile subscription',
				};
			}
			if (!(await verifyPubSub(headers, expected))) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Pub/Sub identity',
				};
			}
		}
		try {
			const data = notification.parse(
				JSON.parse(
					Buffer.from(delivery.message.data, 'base64').toString('utf8'),
				),
			);
			return {
				success: true,
				statusCode: 200,
				data: { ...delivery, message: { ...delivery.message, data } },
			};
		} catch {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Business Profile notification',
			};
		}
	},
};

export const webhooks = { notifications: { received } } as const;

export const webhookSchemas = {
	'notifications.received': { payload: push, response: output },
} satisfies RequiredPluginWebhookSchemas<typeof webhooks>;

export function createWebhookMatcher(names: readonly string[] | undefined) {
	const subscriptions = new Set(names);
	return (request: RawWebhookRequest) => {
		const delivery = readPush(request.body);
		return delivery !== undefined && subscriptions.has(delivery.subscription);
	};
}

export function pluginTenantWebhookMatcher(request: RawWebhookRequest) {
	const delivery = readPush(request.body);
	return delivery
		? { linkType: 'pubsub_subscription', externalId: delivery.subscription }
		: null;
}
