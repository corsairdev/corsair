import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { ZettleContext } from '../index';
import { protectZettleOutput } from '../privacy';

// Pusher retries deliveries. Keep the acceptance window wide enough for
// delayed retries while rejecting stale signed payloads and future timestamps.
const maxDeliveryAgeMs = 7 * 24 * 60 * 60 * 1000;
const futureClockSkewMs = 5 * 60 * 1000;
const organizationId = z.uuid();
const envelope = z.object({
	eventName: z.string(),
	organizationUuid: organizationId,
	timestamp: z.iso.datetime({ offset: true }),
	payload: z.string(),
});
const signedPayload = z.looseObject({ organizationUuid: organizationId });
const eventResult = z.object({
	eventName: z.string(),
	organizationUuid: organizationId,
	timestamp: z.string(),
	payload: signedPayload,
});
type Event = z.infer<typeof envelope>;
type EventResult = z.infer<typeof eventResult>;

function decodePayload(text: string) {
	try {
		return signedPayload.safeParse(JSON.parse(text)).data;
	} catch {
		return undefined;
	}
}

export function zettleTenantMatch(request: RawWebhookRequest) {
	const event = envelope.safeParse(request.body).data;
	const inner = event && decodePayload(event.payload);
	if (!inner || inner.organizationUuid !== event?.organizationUuid) return null;
	return {
		linkType: 'webhook_organization_id',
		externalId: inner.organizationUuid,
	};
}

function validate(request: WebhookRequest, event: Event, key: string): boolean {
	const signature = Object.entries(request.headers).find(
		([name]) => name.toLowerCase() === 'x-izettle-signature',
	)?.[1];
	if (
		!key ||
		typeof signature !== 'string' ||
		!/^[0-9a-f]{64}$/i.test(signature)
	)
		return false;
	const age = Date.now() - Date.parse(event.timestamp);
	if (
		!Number.isFinite(age) ||
		age > maxDeliveryAgeMs ||
		age < -futureClockSkewMs
	)
		return false;
	const expected = createHmac('sha256', key)
		.update(event.timestamp)
		.update('.')
		.update(event.payload)
		.digest();
	return timingSafeEqual(Buffer.from(signature, 'hex'), expected);
}

function register(eventName: string) {
	const schema = envelope.extend({ eventName: z.literal(eventName) });
	const handler: CorsairWebhook<ZettleContext, Event, EventResult> = {
		match: ({ body }) =>
			typeof body === 'object' &&
			body !== null &&
			'eventName' in body &&
			body.eventName === eventName,
		handler: async (ctx, request) => {
			const event = schema.safeParse(request.payload).data;
			const payload = event && decodePayload(event.payload);
			if (
				!event ||
				!payload ||
				payload.organizationUuid !== event.organizationUuid
			) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Zettle event context',
				};
			}
			if (request.hubVerified !== true) {
				if (!validate(request, event, ctx.key)) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Zettle signature',
					};
				}
				const storedOrganization = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_organization_id(),
				);
				const configuredOrganization =
					storedOrganization ??
					(ctx.tenantId === 'default'
						? ctx.options.webhookOrganizationId
						: undefined);
				if (configuredOrganization !== payload.organizationUuid)
					return {
						success: false,
						statusCode: 403,
						error: 'Webhook does not match this account',
					};
			}
			return {
				success: true,
				data: eventResult.parse({
					eventName,
					organizationUuid: payload.organizationUuid,
					timestamp: event.timestamp,
					payload: protectZettleOutput(payload),
				}),
			};
		},
	};
	return {
		handler,
		schema: {
			description: `Zettle Pusher notification for the ${eventName} event.`,
			payload: schema,
			response: eventResult,
		},
	};
}

const created = register('ProductCreated');
const updated = register('ProductUpdated');
const deleted = register('ProductDeleted');
const balance = register('InventoryBalanceChanged');
const purchase = register('PurchaseCreated');

export const zettleWebhooks = {
	products: {
		created: created.handler,
		updated: updated.handler,
		deleted: deleted.handler,
	},
	inventory: { balanceChanged: balance.handler },
	purchases: { created: purchase.handler },
};

export const zettleWebhookSchemas = {
	'products.created': created.schema,
	'products.updated': updated.schema,
	'products.deleted': deleted.schema,
	'inventory.balanceChanged': balance.schema,
	'purchases.created': purchase.schema,
};
