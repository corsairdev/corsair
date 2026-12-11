import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { LaGrowthMachineContext } from '../index';
import { maskLagrowthmachine } from '../privacy';

const message = z.looseObject({
	messageChannel: z.enum(['LINKEDIN', 'EMAIL']),
	createdAt: z.number(),
	sent: z.boolean(),
	received: z.boolean(),
});
const inboxEvent = message.extend({
	lead: z.looseObject({}).nullish(),
	messages: z.array(message),
});
type InboxEvent = z.infer<typeof inboxEvent>;

function bearer(headers: RawWebhookRequest['headers']) {
	const authorization = headers.authorization;
	return typeof authorization === 'string'
		? /^Bearer ([^\s,]+)$/i.exec(authorization)?.[1]
		: undefined;
}

export function matchLagrowthmachine(request: RawWebhookRequest) {
	return inboxEvent.safeParse(request.body).success;
}

export function matchLagrowthmachineTenant(request: RawWebhookRequest) {
	const token = bearer(request.headers);
	return token ? { linkType: 'inbox_webhook_token', externalId: token } : null;
}

const inbox: CorsairWebhook<LaGrowthMachineContext, InboxEvent, InboxEvent> = {
	match: matchLagrowthmachine,
	handler: async (ctx, request) => {
		if (!request.hubVerified) {
			const token = bearer(request.headers);
			if (!token || !ctx.key)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid inbox webhook credential',
				};
			const received = Buffer.from(token);
			const expected = Buffer.from(ctx.key);
			if (
				received.length !== expected.length ||
				!timingSafeEqual(received, expected)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid inbox webhook credential',
				};
			}
		}
		const event = inboxEvent.safeParse(maskLagrowthmachine(request.payload));
		if (!event.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid inbox webhook event',
			};
		return { success: true, statusCode: 200, data: event.data };
	},
};

export const lagrowthmachineWebhooks = { inbox: { message: inbox } };
export const lagrowthmachineWebhookSchemas = {
	'inbox.message': { response: inboxEvent },
};
