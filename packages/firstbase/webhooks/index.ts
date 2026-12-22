import { timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { FirstbaseContext } from '../index';

const HEADER = 'x-firstbase-secret';
const notification = z.object({
	eventId: z.string().min(1),
	eventType: z.enum(['CREATED', 'UPDATED', 'DELETED']),
	resourceType: z.enum(['ORDER', 'RETURN_ORDER', 'INVENTORY_ORDER']),
	resourceId: z.string().min(1),
});
const testNotification = z.object({
	type: z.literal('webhook.test'),
	timestamp: z.string().min(1),
});
type Notification = z.output<typeof notification>;
type TestNotification = z.output<typeof testNotification>;

function headerValue(
	headers: RawWebhookRequest['headers'],
): string | undefined {
	const candidates = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === HEADER,
	);
	return candidates.length === 1 && typeof candidates[0]?.[1] === 'string'
		? candidates[0][1]
		: undefined;
}

function resourceType(body: unknown): Notification['resourceType'] | undefined {
	if (!body || typeof body !== 'object' || !('resourceType' in body))
		return undefined;
	const parsed = notification.shape.resourceType.safeParse(body.resourceType);
	return parsed.success ? parsed.data : undefined;
}

function isTest(body: unknown) {
	return (
		body !== null &&
		typeof body === 'object' &&
		'type' in body &&
		body.type === 'webhook.test'
	);
}

export function firstbaseWebhookMatcher(request: RawWebhookRequest) {
	return (
		Boolean(headerValue(request.headers)) &&
		(resourceType(request.body) !== undefined || isTest(request.body))
	);
}

export function firstbaseTenantMatcher(request: RawWebhookRequest) {
	const clientId = request.query?.clientId;
	return typeof clientId === 'string' && clientId
		? { linkType: 'webhook_client_id', externalId: clientId }
		: null;
}

export async function authorizeFirstbaseWebhook(
	ctx: FirstbaseContext,
	request: WebhookRequest,
) {
	if (request.hubVerified) return true;
	const received = headerValue(request.headers);
	if (!received) return false;
	const local = ctx.tenantId === 'default';
	const [storedSecret, storedId] = await Promise.all([
		tryGetStoredKey(() => ctx.keys?.get_webhook_secret?.()),
		tryGetStoredKey(() => ctx.keys?.get_webhook_client_id?.()),
	]);
	const expectedId =
		storedId ?? (local ? ctx.options.webhookClientId : undefined);
	if (
		expectedId
			? request.query?.clientId !== expectedId
			: !local || request.query?.clientId !== undefined
	) {
		return false;
	}
	const secret =
		storedSecret ?? (local ? ctx.options.webhookSecret : undefined);
	if (!secret) return false;
	const actual = Buffer.from(received);
	const expected = Buffer.from(secret);
	return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export function cleanFirstbaseEvent(request: WebhookRequest) {
	const payload = request.payload;
	if (!payload || typeof payload !== 'object') return;
	const schema = isTest(payload) ? testNotification : notification;
	const parsed = schema.safeParse(payload);
	if (!parsed.success) return;
	for (const field of Object.keys(payload)) {
		if (!Object.hasOwn(parsed.data, field))
			Reflect.deleteProperty(payload, field);
	}
	Object.assign(payload, parsed.data);
	return parsed.data;
}

function eventHook<T extends Notification | TestNotification>(
	matches: (body: unknown) => boolean,
	schema: z.ZodType<T>,
): CorsairWebhook<FirstbaseContext, T, T> {
	return {
		match: ({ body }) => matches(body),
		handler: async (ctx, request) => {
			if (!(await authorizeFirstbaseWebhook(ctx, request))) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Firstbase webhook credential or client ID.',
				};
			}
			const data = schema.safeParse(cleanFirstbaseEvent(request));
			if (!data.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Firstbase webhook event.',
				};
			}
			return { success: true, data: data.data };
		},
	};
}

const orders = notification.extend({ resourceType: z.literal('ORDER') });
const returns = notification.extend({
	resourceType: z.literal('RETURN_ORDER'),
});
const inventoryOrders = notification.extend({
	resourceType: z.literal('INVENTORY_ORDER'),
});

export const firstbaseWebhooks = {
	orders: {
		changed: eventHook((body) => resourceType(body) === 'ORDER', orders),
	},
	returns: {
		changed: eventHook(
			(body) => resourceType(body) === 'RETURN_ORDER',
			returns,
		),
	},
	inventoryOrders: {
		changed: eventHook(
			(body) => resourceType(body) === 'INVENTORY_ORDER',
			inventoryOrders,
		),
	},
	delivery: { test: eventHook(isTest, testNotification) },
};

export const firstbaseWebhookSchemas = {
	'orders.changed': {
		description: 'Receive an order notification from Firstbase.',
		payload: orders,
		response: orders,
	},
	'returns.changed': {
		description: 'Receive a return order notification from Firstbase.',
		payload: returns,
		response: returns,
	},
	'inventoryOrders.changed': {
		description: 'Receive an inventory order notification from Firstbase.',
		payload: inventoryOrders,
		response: inventoryOrders,
	},
	'delivery.test': {
		description: 'Acknowledge a Firstbase webhook test delivery.',
		payload: testNotification,
		response: testNotification,
	},
};
