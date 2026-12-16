import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { getHeader, readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { EgnyteContext } from './index';

const eventSchema = z
	.object({
		eventId: z.string().nullish(),
		domain: z.string().nullish(),
		timestamp: z.number().int().nullish(),
		user: z.record(z.string(), z.unknown()).nullish(),
		actionSource: z.string().nullish(),
		eventType: z.string().min(1),
		webhookId: z.string().min(1),
		customProperties: z.record(z.string(), z.unknown()).nullish(),
		data: z.record(z.string(), z.unknown()).nullish(),
	})
	.passthrough();

export const egnyteDeliverySchema = z
	.object({
		data: z.array(eventSchema).min(1),
	})
	.passthrough();
type Delivery = z.output<typeof egnyteDeliverySchema>;

export function matchEgnyteWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const envelope = readBodyRecord(request);
	if (!Array.isArray(envelope?.data) || !envelope.data.length) return null;
	const entries: unknown[] = envelope.data;
	let id: string | undefined;
	for (const entry of entries) {
		if (
			!entry ||
			typeof entry !== 'object' ||
			!('webhookId' in entry) ||
			!('eventType' in entry)
		)
			return null;
		if (
			typeof entry.webhookId !== 'string' ||
			!entry.webhookId ||
			typeof entry.eventType !== 'string'
		)
			return null;
		if (id !== undefined && id !== entry.webhookId) return null;
		id = entry.webhookId;
	}
	return id ? { linkType: 'webhook_id', externalId: id } : null;
}

function verifyAuthorization(expected: string, supplied: string): boolean {
	if (!expected || !supplied) return false;
	const hash = (value: string) => createHash('sha256').update(value).digest();
	return timingSafeEqual(hash(expected), hash(supplied));
}

const eventDelivery: CorsairWebhook<EgnyteContext, Delivery, Delivery> = {
	match: (request) => matchEgnyteWebhook(request) !== null,
	handler: async (ctx, request) => {
		const authorization = getHeader(request.headers, 'authorization');
		if (
			!request.hubVerified &&
			(!authorization || !verifyAuthorization(ctx.key, authorization))
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Egnyte webhook authorization',
			};
		}
		const parsed = egnyteDeliverySchema.safeParse(request.payload);
		if (!parsed.success) {
			return {
				success: false,
				statusCode: 400,
				error: `Invalid Egnyte webhook field ${parsed.error.issues[0]?.path.join('.') || 'payload'}`,
			};
		}
		if (!matchEgnyteWebhook({ headers: request.headers, body: parsed.data })) {
			return {
				success: false,
				statusCode: 400,
				error: 'Egnyte delivery must belong to one registered webhook',
			};
		}
		return { success: true, data: parsed.data };
	},
};

export const egnyteWebhooks = { eventDelivery };
export const egnyteWebhookSchemas = {
	eventDelivery: {
		description:
			'Egnyte webhook delivery containing a batch of events for a registered subscription.',
		payload: egnyteDeliverySchema,
	},
};
