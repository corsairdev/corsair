import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { getHeader, readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { JobberContext } from './index';
import { jobberTopics } from './webhook-topics';

type Topic = keyof typeof jobberTopics;
function schemaFor<T extends Topic>(name: T) {
	return z
		.object({
			data: z
				.object({
					webHookEvent: z
						.object({
							topic: z.literal(jobberTopics[name]),
							appId: z.string().nullish(),
							accountId: z.string().min(1),
							itemId: z.string().nullish(),
							occurredAt: z.string().nullish(),
						})
						.passthrough(),
				})
				.passthrough(),
		})
		.passthrough();
}
type Payload = z.output<ReturnType<typeof schemaFor>>;

function readEvent(request: RawWebhookRequest) {
	const data = readBodyRecord(request)?.data;
	if (!data || typeof data !== 'object' || !('webHookEvent' in data))
		return null;
	const event = data.webHookEvent;
	return event && typeof event === 'object'
		? (event as Record<string, unknown>)
		: null;
}

export function matchJobberTenant(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const id = readEvent(request)?.accountId;
	return typeof id === 'string' && id.length > 0
		? { linkType: 'jobber_account_id', externalId: id }
		: null;
}

export function verifyJobberDelivery(
	secret: string,
	rawBody: string,
	signature: string,
): boolean {
	if (!secret || !/^[A-Za-z0-9+/]{43}=$/.test(signature)) return false;
	const expected = createHmac('sha256', secret).update(rawBody).digest();
	return timingSafeEqual(expected, Buffer.from(signature, 'base64'));
}

function webhookFor(
	name: Topic,
): CorsairWebhook<JobberContext, Payload, Payload> {
	const schema = schemaFor(name);
	return {
		match: (request) => readEvent(request)?.topic === jobberTopics[name],
		handler: async (ctx, request) => {
			const signature = getHeader(request.headers, 'x-jobber-hmac-sha256');
			if (
				!request.hubVerified &&
				(!request.rawBody ||
					!signature ||
					!verifyJobberDelivery(ctx.key, request.rawBody, signature))
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Jobber webhook signature',
				};
			}
			const result = schema.safeParse(request.payload);
			if (!result.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid Jobber webhook field ${result.error.issues[0]?.path.join('.') || 'payload'}`,
				};
			}
			return { success: true, data: result.data };
		},
	};
}

const topics = Object.keys(jobberTopics) as Topic[];
export const jobberWebhooks = Object.fromEntries(
	topics.map((name) => [name, webhookFor(name)]),
) as Record<Topic, ReturnType<typeof webhookFor>>;
export const jobberWebhookSchemas = Object.fromEntries(
	topics.map((name) => [
		name,
		{
			description: `Jobber ${jobberTopics[name]} events.`,
			payload: schemaFor(name),
		},
	]),
);
