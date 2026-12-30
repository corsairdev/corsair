import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import { webhookSecrets } from '../client';
import type { HubstaffContext } from '../index';
import { asRecord, maskOutput } from '../privacy';
import { HUBSTAFF_EVENTS } from './event-types';

const kind = z.enum(HUBSTAFF_EVENTS);
const envelope = z.looseObject({
	id: z.guid(),
	event: kind,
	created_at: z.string(),
	payload: z.looseObject({
		organization_id: z.number().int().positive().nullish(),
	}),
});
const storedSchema = z.tuple([
	z.string().nullable(),
	webhookSecrets.nullable(),
]);

function object(body: unknown) {
	if (typeof body !== 'string') return asRecord(body);
	try {
		return asRecord(JSON.parse(body));
	} catch {
		return {};
	}
}

function header(headers: RawWebhookRequest['headers'], name: string) {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return typeof value === 'string' && value ? value : undefined;
}

function orgId(body: Record<string, unknown>) {
	const id = asRecord(body.payload).organization_id;
	return typeof id === 'number' && Number.isSafeInteger(id) && id > 0
		? String(id)
		: undefined;
}

/** Hubstaff signs the raw bytes with the verification secret issued for a callback. */
export function verifyHubstaffSignature(
	raw: string,
	signature: string,
	secrets: readonly string[],
) {
	if (!/^[0-9a-f]{64}$/i.test(signature)) return false;
	const received = Buffer.from(signature, 'hex');
	let valid = false;
	for (const secret of secrets) {
		const expected = createHmac('sha256', secret).update(raw).digest();
		valid = timingSafeEqual(received, expected) || valid;
	}
	return valid;
}

const verify: CorsairWebhook<HubstaffContext, unknown> = {
	match: (request) =>
		Object.keys(object(request.body)).length === 0 &&
		(typeof request.query?.tenantId === 'string' ||
			header(request.headers, 'x-hook-secret') !== undefined),
	handler: async (ctx, request) => {
		if (request.hubVerified) return { success: true };
		const value = header(request.headers, 'x-hook-secret');
		const tenant = request.query?.tenantId;
		// Verification challenges do not provision credentials. The receiving
		// application stores Hubstaff's secret for its pending subscription.
		if (
			!value ||
			typeof tenant !== 'string' ||
			tenant !== ctx.tenantId ||
			value.length > 512 ||
			/[\r\n]/.test(value)
		) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Hubstaff verification request',
			};
		}
		return { success: true, responseHeaders: { 'X-Hook-Secret': value } };
	},
};

const received: CorsairWebhook<HubstaffContext, unknown> = {
	match: (request) => kind.safeParse(object(request.body).event).success,
	handler: async (ctx, request) => {
		const body = object(request.payload);
		if (!request.hubVerified) {
			const stored = ctx.key
				? storedSchema.safeParse(JSON.parse(ctx.key))
				: undefined;
			const signature = header(request.headers, 'x-hook-signature');
			const organization = orgId(body);
			const scoped = organization
				? organization === stored?.data?.[0]
				: typeof request.query?.tenantId === 'string';
			const secrets = stored?.data?.[1] ?? {};
			const webhookId = request.query?.webhookId;
			const acceptable =
				typeof webhookId === 'string'
					? [secrets[webhookId]].filter((v): v is string => Boolean(v))
					: Object.values(secrets);
			if (
				!scoped ||
				!signature ||
				!request.rawBody ||
				acceptable.length > 64 ||
				!verifyHubstaffSignature(request.rawBody, signature, acceptable)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Hubstaff webhook signature',
				};
			}
		}
		const parsed = envelope.safeParse(maskOutput(body, true));
		if (!parsed.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Hubstaff event payload',
			};
		return { success: true, data: parsed.data };
	},
};

export const hubstaffWebhooks = { webhooks: { verify }, events: { received } };
export const hubstaffWebhookSchemas = {
	'webhooks.verify': {
		description:
			'Echo the Hubstaff verification header when Hubstaff registers a tenant callback.',
		payload: z.strictObject({}),
	},
	'events.received': {
		description:
			'A Hubstaff timer, project, task, member or time-off event authenticated with the subscription HMAC.',
		payload: envelope,
	},
};
export const matchHubstaff = (request: RawWebhookRequest) =>
	Boolean(
		header(request.headers, 'x-hook-secret') ||
			header(request.headers, 'x-hook-signature'),
	);
export function matchHubstaffOrganization(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const externalId = orgId(object(request.body));
	return externalId ? { linkType: 'organization_id', externalId } : null;
}
