import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { PleoContext } from '../index';
import { protectPleoWebhookOutput } from '../privacy';

const envelope = z.looseObject({
	eventId: z.uuid(),
	eventType: z.string(),
	data: z.looseObject({ companyId: z.uuid() }),
});

type PleoEvent = z.infer<typeof envelope>;

const exportJobCreated = 'v1.export-job.created';
const vendorCreated = 'v1.vendor.created';

function knownEvent(body: unknown) {
	const event = envelope.safeParse(body).data;
	if (
		event?.eventType === exportJobCreated ||
		event?.eventType === vendorCreated
	)
		return event;
	return undefined;
}

export function pleoTenantMatch(request: RawWebhookRequest) {
	const companyId = knownEvent(request.body)?.data.companyId;
	return companyId
		? { linkType: 'webhook_company_id', externalId: companyId }
		: null;
}

function header(request: WebhookRequest, name: string) {
	const value = Object.entries(request.headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return typeof value === 'string' ? value : undefined;
}

export function verifyPleoSignature(
	request: WebhookRequest,
	secret: string,
	now = Date.now(),
): boolean {
	const id = header(request, 'webhook-id');
	const timestamp = header(request, 'webhook-timestamp');
	const signatures = header(request, 'webhook-signature');
	if (
		!id ||
		!timestamp ||
		!signatures ||
		!request.rawBody ||
		!/^\d{1,11}$/.test(timestamp)
	)
		return false;
	if (Math.abs(now - Number(timestamp) * 1000) > 300_000) return false;
	if (!/^whsec_[A-Za-z0-9+/]+={0,2}$/.test(secret)) return false;
	// Pleo delivers Svix webhook-id, webhook-timestamp and webhook-signature headers.
	const expected = createHmac('sha256', Buffer.from(secret.slice(6), 'base64'))
		.update(`${id}.${timestamp}.${request.rawBody}`)
		.digest();
	return signatures.split(' ').some((entry) => {
		if (!/^v1,[A-Za-z0-9+/]{43}=$/.test(entry)) return false;
		const signature = Buffer.from(entry.slice(3), 'base64');
		return timingSafeEqual(expected, signature);
	});
}

function register(event: string, description: string) {
	const payload = envelope.extend({ eventType: z.literal(event) });
	const handler: CorsairWebhook<PleoContext, PleoEvent, PleoEvent> = {
		match: ({ body }) => knownEvent(body)?.eventType === event,
		handler: async (ctx, request) => {
			const parsed = payload.safeParse(request.payload);
			if (!parsed.success) {
				return { success: false, statusCode: 400, error: 'Invalid Pleo event' };
			}
			if (!request.hubVerified) {
				if (!verifyPleoSignature(request, ctx.key ?? '')) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Pleo webhook signature',
					};
				}
				const companyId = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_company_id?.(),
				);
				if (
					companyId
						? companyId !== parsed.data.data.companyId
						: (ctx.tenantId ?? 'default') !== 'default'
				) {
					return {
						success: false,
						statusCode: 403,
						error: 'Webhook company does not match this Pleo account',
					};
				}
			}
			return {
				success: true,
				data: payload.parse(protectPleoWebhookOutput(parsed.data)),
			};
		},
	};
	return { handler, schema: { description, payload, response: payload } };
}

const jobs = register(
	exportJobCreated,
	'Pleo sends this event when a user starts exporting accounting entries.',
);
const vendors = register(
	vendorCreated,
	'Pleo sends this event when a vendor is created in Pleo and is absent from the connected accounting system.',
);

export const pleoWebhooks = {
	exportJobs: { created: jobs.handler },
	vendors: { created: vendors.handler },
};
export const pleoWebhookSchemas = {
	'exportJobs.created': jobs.schema,
	'vendors.created': vendors.schema,
};
