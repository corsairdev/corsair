import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { WaveContext } from '../index';

const waveEvent = z.looseObject({
	event_id: z.string().min(1),
	business_id: z.guid(),
	event_type: z.string(),
	data: z.looseObject({}),
});
type WaveEvent = z.infer<typeof waveEvent>;

export function waveTenantMatch(request: RawWebhookRequest) {
	const externalId = waveEvent.safeParse(request.body).data?.business_id;
	return externalId ? { linkType: 'webhook_business_id', externalId } : null;
}

function header(request: WebhookRequest, name: string) {
	const value = Object.entries(request.headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return typeof value === 'string' ? value : undefined;
}

function signatureValid(request: WebhookRequest, secret: string) {
	const signature = header(request, 'x-wave-signature');
	const timestampHeader = header(request, 'x-wave-timestamp');
	if (!signature || !request.rawBody) return false;
	const fields = signature.split(',').map((part) => part.trim());
	const timestamp = fields.filter((part) => /^t=\d{10}$/.test(part));
	if (timestamp.length !== 1) return false;
	const time = timestamp[0]?.slice(2) ?? '';
	if (timestampHeader !== undefined && timestampHeader !== time) return false;
	if (Math.abs(Date.now() - Number(time) * 1000) > 300_000) return false;
	const expected = createHmac('sha256', secret)
		.update(`${time}.${request.rawBody}`)
		.digest();
	return fields.some(
		(part) =>
			/^v1=[0-9a-f]{64}$/i.test(part) &&
			timingSafeEqual(expected, Buffer.from(part.slice(3), 'hex')),
	);
}

const types = {
	invoices: [
		'approved',
		'overdue',
		'viewed',
		'paid',
		'partiallyPaid',
		'overpaid',
		'sent',
	],
	estimates: [
		'approved',
		'accepted',
		'sent',
		'viewed',
		'reset',
		'expired',
		'paid',
		'partiallyPaid',
		'overpaid',
	],
	checkouts: ['paid'],
} as const;

function event(group: keyof typeof types, action: string) {
	const eventType = `${group.slice(0, -1)}.${action === 'partiallyPaid' ? 'partially_paid' : action}`;
	const payload = waveEvent.extend({ event_type: z.literal(eventType) });
	const handler: CorsairWebhook<WaveContext, WaveEvent, WaveEvent> = {
		match: ({ body }) =>
			typeof body === 'object' &&
			body !== null &&
			'event_type' in body &&
			body.event_type === eventType,
		handler: async (ctx, request) => {
			const parsed = payload.safeParse(request.payload);
			if (!parsed.success)
				return { success: false, statusCode: 400, error: 'Invalid Wave event' };
			if (request.hubVerified !== true) {
				if (!ctx.key || !signatureValid(request, ctx.key))
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Wave signature',
					};
				const businessId = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_business_id?.(),
				);
				if (
					businessId
						? businessId !== parsed.data.business_id
						: (ctx.tenantId ?? 'default') !== 'default'
				)
					return {
						success: false,
						statusCode: 403,
						error: 'Webhook does not match this account',
					};
			}
			return { success: true, data: parsed.data };
		},
	};
	return {
		handler,
		schema: {
			description: `Wave sends the ${eventType} event to subscribed apps.`,
			payload,
			response: payload,
		},
	};
}

function register<const Group extends keyof typeof types>(name: Group) {
	const pairs = types[name].map(
		(action) => [action, event(name, action)] as const,
	);
	return {
		handlers: Object.fromEntries(
			pairs.map(([action, value]) => [action, value.handler]),
		) as Record<
			(typeof types)[Group][number],
			CorsairWebhook<WaveContext, WaveEvent, WaveEvent>
		>,
		schemas: Object.fromEntries(
			pairs.map(([action, value]) => [`${name}.${action}`, value.schema]),
		),
	};
}
const invoices = register('invoices');
const estimates = register('estimates');
const checkouts = register('checkouts');
export const waveWebhooks = {
	invoices: invoices.handlers,
	estimates: estimates.handlers,
	checkouts: checkouts.handlers,
};
export const waveWebhookSchemas = {
	...invoices.schemas,
	...estimates.schemas,
	...checkouts.schemas,
};
