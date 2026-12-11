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
	payload: z.looseObject({ partnerId: z.string().min(1) }),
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

function register(eventType: string, description: string) {
	const schema = eventSchema.extend({
		source: eventSource.extend({ eventType: z.literal(eventType) }),
	});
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
				const partnerId =
					ctx.tenantId === 'default' && ctx.options.webhookPartnerId
						? ctx.options.webhookPartnerId
						: await tryGetStoredKey(() => ctx.keys.get_webhook_partner_id());
				if (event.payload.partnerId !== partnerId) return { success: true };
			}
			return {
				success: true,
				data: schema.parse(protectWalmartOutput(event, '')),
			};
		},
	};
	return {
		handler,
		schema: { description, payload: schema, response: schema },
	};
}

const offer = register(
	'OFFER_UNPUBLISHED',
	'Walmart unpublished an offer in the seller catalog.',
);
const report = register(
	'REPORT_STATUS',
	'A report requested by the seller changed processing status.',
);
const order = register(
	'PO_CREATED',
	'Walmart created a purchase order for the seller.',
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
