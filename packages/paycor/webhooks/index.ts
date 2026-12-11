import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { PaycorContext } from '../index';
import { asRecord, maskOutput } from '../privacy';
import { PAYCOR_EVENT_TYPES } from './event-types';

const eventType = z.enum(PAYCOR_EVENT_TYPES);
const payload = z.looseObject({
	EventType: eventType,
	EventId: z.guid(),
	TenantId: z.number().int().positive(),
	LegalEntityId: z.number().int().nullish(),
	ItemId: z.guid().nullish(),
	Url: z.string().nullish(),
});
const credentialsSchema = z.tuple([
	z.string(),
	z.url({ protocol: /^https$/ }),
	z.string().min(1),
]);

function header(headers: RawWebhookRequest['headers'], name: string) {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return typeof value === 'string' ? value : undefined;
}

function fields(body: unknown) {
	if (typeof body !== 'string') return asRecord(body);
	try {
		return asRecord(JSON.parse(body));
	} catch {
		return {};
	}
}

function matches(request: RawWebhookRequest) {
	return eventType.safeParse(fields(request.body).EventType).success;
}

/** Paycor's Event Validation guide signs callback URL, raw JSON body, then the Date header. */
function validDelivery(
	key: string,
	tenant: unknown,
	rawBody: string | undefined,
	headers: RawWebhookRequest['headers'],
) {
	if (!key || typeof rawBody !== 'string') return false;
	const stored = credentialsSchema.safeParse(JSON.parse(key));
	if (!stored.success || String(tenant) !== stored.data[0]) return false;
	const date = header(headers, 'date');
	const signature = header(headers, 'paycor-signature');
	if (!date || !signature || !/^[A-Za-z0-9+/]{43}=$/.test(signature))
		return false;
	const received = Buffer.from(signature, 'base64');
	const expected = createHmac('sha256', stored.data[2])
		.update(stored.data[1])
		.update(rawBody)
		.update(date)
		.digest();
	return (
		received.length === expected.length && timingSafeEqual(received, expected)
	);
}

const received: CorsairWebhook<
	PaycorContext,
	unknown,
	z.output<typeof payload>
> = {
	match: matches,
	handler: async (ctx, request) => {
		const body = fields(request.payload);
		if (
			!request.hubVerified &&
			!validDelivery(ctx.key, body.TenantId, request.rawBody, request.headers)
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Paycor webhook signature',
			};
		}
		const parsed = payload.safeParse(maskOutput(body, true));
		if (!parsed.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Paycor webhook payload',
			};
		return { success: true, data: parsed.data };
	},
};

export const paycorWebhooks = { notifications: { received } };
export const paycorWebhookSchemas = {
	'notifications.received': {
		description:
			'A documented Paycor application event. Inspect EventType to distinguish employee, legal entity, payroll, ledger, tax and time events.',
		payload,
	},
};
export const matchPaycor = (request: RawWebhookRequest) =>
	Boolean(header(request.headers, 'paycor-signature')) && matches(request);
export function matchPaycorTenant(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const tenant = fields(request.body).TenantId;
	return typeof tenant === 'number' &&
		Number.isSafeInteger(tenant) &&
		tenant > 0
		? { linkType: 'paycor_tenant_id', externalId: String(tenant) }
		: null;
}
