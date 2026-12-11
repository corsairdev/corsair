import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { AthenahealthContext } from '../index';
import { asRecord, maskOutput } from '../privacy';

const subscriptionStatus = z.looseObject({
	resourceType: z.literal('SubscriptionStatus'),
	type: z.string(),
	subscription: z.object({ reference: z.string().min(1) }),
	topic: z.string().optional(),
	notificationEvent: z
		.array(
			z.looseObject({
				id: z.string().optional(),
				eventNumber: z.union([z.string(), z.number()]).optional(),
				focus: z.looseObject({}).optional(),
			}),
		)
		.optional(),
});
const bundle = z.looseObject({
	resourceType: z.literal('Bundle'),
	id: z.string().min(1),
	type: z.literal('history'),
	entry: z.tuple(
		[z.looseObject({ resource: subscriptionStatus })],
		z.looseObject({
			resource: z.looseObject({ resourceType: z.literal('AuditEvent') }),
		}),
	),
});
type Notification = z.output<typeof bundle>;

function tenantId(query: RawWebhookRequest['query']) {
	return query?.athenahealth === 'fhir' && typeof query.tenantId === 'string'
		? query.tenantId
		: undefined;
}

export function matchAthenahealthWebhook(request: RawWebhookRequest) {
	return (
		Boolean(tenantId(request.query)) &&
		asRecord(request.body).resourceType === 'Bundle'
	);
}

export function verifyAthenahealthWebhook(
	body: string,
	header: string,
	secret: string,
) {
	const digest = /^sha256=([0-9a-f]{64})$/i.exec(header)?.[1];
	if (!digest || !secret) return false;
	const expected = createHmac('sha256', secret).update(body).digest();
	return timingSafeEqual(expected, Buffer.from(digest, 'hex'));
}

const receive: CorsairWebhook<AthenahealthContext, unknown, Notification> = {
	match: matchAthenahealthWebhook,
	handler: async (ctx, request) => {
		const signature = request.headers['x-hub-signature'];
		if (
			tenantId(request.query) !== (ctx.tenantId ?? 'default') ||
			!request.rawBody ||
			typeof signature !== 'string' ||
			!verifyAthenahealthWebhook(request.rawBody, signature, ctx.key)
		) {
			return {
				success: false,
				statusCode: 403,
				error: 'Invalid athenahealth webhook signature',
			};
		}
		let raw: unknown;
		try {
			raw = JSON.parse(request.rawBody);
		} catch {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid athenahealth event JSON',
			};
		}
		const parsed = bundle.safeParse(maskOutput(raw, ctx.key));
		if (!parsed.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid athenahealth notification bundle',
			};
		return { success: true, data: parsed.data };
	},
};

export const athenahealthWebhooks = { subscriptionEvents: { receive } };
export const athenahealthWebhookSchemas = {
	'subscriptionEvents.receive': {
		payload: bundle,
		description:
			'Receive signed FHIR subscription notification bundles with event references.',
	},
};
