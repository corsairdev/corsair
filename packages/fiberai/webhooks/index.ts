import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { firstString, readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import { sanitizeResponse, tryGetStoredKey } from '../client';
import type { FiberAiContext, InternalFiberAiPlugin } from '../index';
import events from '../webhook-fixtures.json';

export function verifyFiberAiWebhook(
	request: WebhookRequest,
	secret: string,
	now = Date.now(),
) {
	const id = firstString([request.headers['svix-id']]);
	const timestamp = firstString([request.headers['svix-timestamp']]);
	const signatures = firstString([request.headers['svix-signature']]);
	const encoded = secret.match(/^whsec_([A-Za-z0-9+/]+={0,2})$/)?.[1];
	if (
		!id ||
		!timestamp ||
		!/^\d{1,12}$/.test(timestamp) ||
		!signatures ||
		!encoded ||
		request.rawBody === undefined
	)
		return false;
	if (Math.abs(Math.floor(now / 1000) - Number(timestamp)) > 300) return false;
	const key = Buffer.from(encoded, 'base64');
	if (key.length === 0) return false;
	const expected = createHmac('sha256', key)
		.update(`${id}.${timestamp}.`)
		.update(request.rawBody)
		.digest();
	return signatures.split(/\s+/).some((entry) => {
		const signature = entry.match(/^v1,([A-Za-z0-9+/]{43}=)$/)?.[1];
		return Boolean(
			signature && timingSafeEqual(Buffer.from(signature, 'base64'), expected),
		);
	});
}

const routingParameter = 'fiber_webhook_id';

export function matchFiberAiTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const externalId = request.query?.[routingParameter];
	return typeof externalId === 'string' &&
		/^[A-Za-z0-9_-]{1,128}$/.test(externalId)
		? { linkType: 'webhook_routing_id', externalId }
		: null;
}

async function isVerifiedDelivery(
	ctx: FiberAiContext,
	request: WebhookRequest,
) {
	if (request.hubVerified) return true;
	if (!verifyFiberAiWebhook(request, ctx.key)) return false;
	const routingId = request.query?.[routingParameter];
	if (routingId === undefined) return true;
	return (
		typeof routingId === 'string' &&
		routingId ===
			(await tryGetStoredKey(() => ctx.keys?.get_webhook_routing_id()))
	);
}

function isFiberPayload(request: RawWebhookRequest) {
	const body = readBodyRecord(request);
	return Boolean(
		body &&
			events.some(({ required }) =>
				required.every((field) => Object.hasOwn(body, field)),
			),
	);
}

const payload = z.looseObject({
	success: z.boolean().optional(),
	task_id: z.string().optional(),
	run_id: z.string().optional(),
	audience_id: z.string().optional(),
	error: z.unknown().optional(),
});
const received: CorsairWebhook<
	FiberAiContext,
	unknown,
	z.output<typeof payload>
> = {
	match: isFiberPayload,
	handler: async (ctx, request) => {
		if (!(await isVerifiedDelivery(ctx, request))) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Fiber AI webhook signature',
			};
		}
		const result = payload.safeParse(sanitizeResponse(request.payload));
		if (!result.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Fiber AI webhook payload',
			};
		return { success: true, data: result.data };
	},
};
export const fiberaiWebhooksNested = { events: { received } };
export const fiberaiWebhookSchemas = {
	'events.received': {
		description:
			'Receives a signed Fiber AI event. Event subscriptions with matching payload shapes use the same handler.',
		payload,
	},
};
export function matchFiberAiWebhook(request: RawWebhookRequest) {
	return (
		Boolean(firstString([request.headers['svix-signature']])) &&
		isFiberPayload(request)
	);
}

type Hooks = InternalFiberAiPlugin['webhookHooks'];

export function protectFiberAiWebhookHooks(hooks: Hooks): Hooks {
	const received = hooks?.events?.received;
	const before = received?.before;
	if (!before) return hooks;
	return {
		events: {
			received: {
				...received,
				async before(ctx, request) {
					if (await isVerifiedDelivery(ctx, request))
						return before(ctx, request);
					return { ctx, args: request, continue: true };
				},
			},
		},
	};
}
