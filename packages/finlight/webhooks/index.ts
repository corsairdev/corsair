import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import { getFinlightOutputSchema } from '../endpoints';
import type { FinlightContext } from '../index';
import { protectFinlightWebhook } from '../privacy';

const payload = z.looseObject({
	eventId: z.string().min(1),
	event: z.enum(['article.created', 'article.updated']),
	occurredAt: z.string(),
	payloadVersion: z.literal(3),
	subscriptionId: z.uuid(),
	changedFields: z.array(z.string()).optional(),
	data: z.looseObject({ id: z.string().min(1) }),
});
type Event = z.infer<typeof payload>;
const secretMap = z.record(z.string(), z.string().min(1));

function parse(body: unknown) {
	return payload.safeParse(body).data;
}
function header(headers: RawWebhookRequest['headers'], key: string) {
	const value = Object.entries(headers).find(
		([name]) => name.toLowerCase() === key,
	)?.[1];
	return typeof value === 'string' ? value : undefined;
}
function verify(
	request: { rawBody?: string; headers: RawWebhookRequest['headers'] },
	secret: string,
) {
	const digest = header(request.headers, 'x-webhook-signature')?.match(
		/^sha256=([0-9a-f]{64})$/,
	);
	const timestamp = header(request.headers, 'x-webhook-timestamp');
	if (
		!digest?.[1] ||
		!timestamp ||
		!request.rawBody ||
		!Number.isFinite(Date.parse(timestamp))
	)
		return false;
	if (Math.abs(Date.now() - Date.parse(timestamp)) > 300_000) return false;
	// Official SDK dist/webhooks.js signs the ASCII timestamp, a period, then the raw bytes.
	const expected = createHmac('sha256', secret)
		.update(timestamp + '.')
		.update(request.rawBody)
		.digest();
	return timingSafeEqual(expected, Buffer.from(digest[1], 'hex'));
}
function parseSecrets(encoded: string | undefined) {
	if (!encoded) return undefined;
	try {
		return secretMap.safeParse(JSON.parse(encoded)).data;
	} catch {
		return undefined;
	}
}

export function finlightWebhookMatcher(request: RawWebhookRequest) {
	return parse(request.body) !== undefined;
}
export function finlightTenantMatcher(request: RawWebhookRequest) {
	const event = parse(request.body);
	return event
		? { linkType: 'webhook_subscription_id', externalId: event.subscriptionId }
		: null;
}

export async function authorizeFinlightWebhook(
	ctx: FinlightContext,
	request: {
		payload: unknown;
		rawBody?: string;
		headers: RawWebhookRequest['headers'];
		hubVerified?: boolean;
	},
) {
	if (request.hubVerified) return true;
	const body = parse(request.payload);
	if (!body) return false;
	const stored = parseSecrets(
		await tryGetStoredKey(() => ctx.keys?.get_webhook_subscriptions?.()),
	);
	const configured =
		ctx.tenantId === 'default' ? ctx.options.webhookSubscriptions : undefined;
	const secret =
		stored?.[body.subscriptionId] ?? configured?.[body.subscriptionId];
	return Boolean(secret && verify(request, secret));
}

function define(
	event: Event['event'],
): CorsairWebhook<FinlightContext, Event, Event> {
	return {
		match: ({ body }) => parse(body)?.event === event,
		handler: async (ctx, request) => {
			const body = parse(request.payload);
			if (
				!body ||
				!getFinlightOutputSchema('articles.get').safeParse({
					article: body.data,
				}).success
			) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Finlight webhook envelope.',
				};
			}
			if (!(await authorizeFinlightWebhook(ctx, request))) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Finlight webhook signature.',
				};
			}
			const data = payload.parse(protectFinlightWebhook(body));
			for (const key of Object.keys(request.payload)) {
				if (!Object.hasOwn(data, key))
					Reflect.deleteProperty(request.payload, key);
			}
			Object.assign(request.payload, data);
			return { success: true, data };
		},
	};
}
export const finlightWebhooks = {
	articles: {
		created: define('article.created'),
		updated: define('article.updated'),
	},
};
export const finlightWebhookSchemas = {
	'articles.created': {
		description: 'Finlight indexed an article.',
		payload,
		response: payload,
	},
	'articles.updated': {
		description: 'Finlight updated an indexed article.',
		payload,
		response: payload,
	},
};
