import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import { protectWalmartOutput, tryGetStoredKey } from '../client';
import type { WalmartContext } from '../index';

const signatureHeader = 'x-corsair-walmart-signature';
const eventSource = z.looseObject({
	eventType: z.string(),
	eventTime: z.string(),
	eventId: z.string().min(1),
});
const eventSchema = z.object({
	source: eventSource,
	payload: z.looseObject({ partnerId: z.string().min(1).optional() }),
});
type Event = z.infer<typeof eventSchema>;

export function walmartTenantMatch(request: RawWebhookRequest) {
	const partnerId = eventSchema.safeParse(request.body).data?.payload.partnerId;
	return partnerId
		? { linkType: 'webhook_partner_id', externalId: partnerId }
		: null;
}

function validate(webhook: WebhookRequest, key: string): boolean {
	const signature = Object.entries(webhook.headers).find(
		([name]) => name.toLowerCase() === signatureHeader,
	)?.[1];
	if (
		!key ||
		typeof signature !== 'string' ||
		typeof webhook.rawBody !== 'string'
	)
		return false;
	let received: Buffer;
	if (/^[a-f0-9]{64}$/i.test(signature)) {
		received = Buffer.from(signature, 'hex');
	} else if (/^[A-Za-z0-9+/]{43}=?$/.test(signature)) {
		received = Buffer.from(signature, 'base64');
	} else {
		return false;
	}
	const expected = createHmac('sha256', key).update(webhook.rawBody).digest();
	return (
		received.length === expected.length && timingSafeEqual(received, expected)
	);
}

function sellerEvent(eventType: string) {
	return eventSchema.extend({
		source: eventSource.extend({ eventType: z.literal(eventType) }),
		payload: eventSchema.shape.payload.required({ partnerId: true }),
	});
}

const createdOrderUpdate = eventSchema.extend({
	source: eventSource.extend({ eventType: z.literal('ORDER_UPDATES') }),
	payload: eventSchema.shape.payload
		.extend({
			meta: z.looseObject({ subEventType: z.literal('PO_CREATED') }).optional(),
			subEventType: z.literal('PO_CREATED').optional(),
			order: z.looseObject({ purchaseOrderId: z.string().min(1) }),
		})
		.refine(
			(payload) =>
				payload.meta !== undefined || payload.subEventType !== undefined,
		),
});

function register(schema: z.ZodType<Event>, description: string) {
	const handler: CorsairWebhook<WalmartContext, Event, Event> = {
		match: ({ body }) => schema.safeParse(body).success,
		handler: async (ctx, request) => {
			const event = schema.safeParse(request.payload).data;
			if (!event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Walmart event',
				};
			if (request.hubVerified !== true) {
				if (!validate(request, ctx.key))
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Walmart signature',
					};
				const storedPartner = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_partner_id(),
				);
				const partnerId =
					storedPartner ??
					(ctx.tenantId === 'default'
						? ctx.options.webhookPartnerId
						: undefined);
				if (
					!partnerId ||
					(event.payload.partnerId && event.payload.partnerId !== partnerId)
				) {
					return {
						success: false,
						statusCode: 403,
						error: 'Webhook does not match this account',
					};
				}
			}
			return {
				success: true,
				data: schema.parse(protectWalmartOutput(event, '', 0, true)),
			};
		},
	};
	return {
		handler,
		schema: { description, payload: schema, response: schema },
	};
}

const offer = register(
	sellerEvent('OFFER_UNPUBLISHED'),
	'Walmart unpublished an offer in the seller catalog.',
);
const report = register(
	sellerEvent('REPORT_STATUS'),
	'A report requested by the seller changed processing status.',
);
const order = register(
	z.union([createdOrderUpdate, sellerEvent('PO_CREATED')]),
	'Walmart created a purchase order. Subscribe to ORDER_UPDATES for PO_CREATED notifications.',
);

export const walmartWebhooks = {
	offers: { unpublished: offer.handler },
	reports: { statusChanged: report.handler },
	orders: { created: order.handler },
};
export const walmartWebhookSchemas = {
	'offers.unpublished': offer.schema,
	'reports.statusChanged': report.schema,
	'orders.created': order.schema,
};
