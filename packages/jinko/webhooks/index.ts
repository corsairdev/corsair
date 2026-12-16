import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { storedKey } from '../client';
import type { JinkoContext } from '../index';

const callbackId = z.string().regex(/^[A-Za-z0-9_-]{1,128}$/);
const payload = z.object({
	event_id: z.string().min(1),
	event: z.string().regex(/^(?:booking|servicing|payment)\.[a-z_]+$/),
	booking_ref: z.string().nullish(),
	trip_id: z.string().nullish(),
	client_reference_id: z.string().nullish(),
	occurred_at: z.string().min(1),
	livemode: z.boolean(),
});

function header(headers: RawWebhookRequest['headers'], name: string) {
	const matches = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = matches.length === 1 ? matches[0]?.[1] : undefined;
	return typeof value === 'string'
		? value
		: value?.length === 1
			? value[0]
			: undefined;
}

// The receiver may receive bytes as a raw string or a decoded JSON value.
function parse(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

export function matchJinkoTenant(request: RawWebhookRequest) {
	const account = callbackId.safeParse(request.query?.account);
	return account.success
		? { linkType: 'webhook_account_id', externalId: account.data }
		: null;
}

export function matchJinkoWebhook(request: RawWebhookRequest) {
	return Boolean(
		matchJinkoTenant(request) &&
			header(request.headers, 'x-jinko-signature') &&
			payload.safeParse(parse(request.body)).success,
	);
}

export function verifyJinkoWebhook(
	body: string,
	headers: RawWebhookRequest['headers'],
	secret: string,
) {
	const stamp = header(headers, 'x-jinko-timestamp');
	const signature = header(headers, 'x-jinko-signature');
	if (
		!secret ||
		!stamp ||
		!/^\d{1,12}$/.test(stamp) ||
		Math.abs(Date.now() / 1000 - Number(stamp)) > 300 ||
		!signature
	)
		return false;
	const hex = /^sha256=([a-fA-F0-9]{64})$/.exec(signature)?.[1];
	if (!hex) return false;
	const digest = createHmac('sha256', secret)
		.update(stamp + '.')
		.update(body)
		.digest();
	return timingSafeEqual(digest, Buffer.from(hex, 'hex'));
}

// The body is unknown until the provider envelope is checked.
const received: CorsairWebhook<
	JinkoContext,
	unknown,
	z.infer<typeof payload>
> = {
	match: ({ body }) => payload.safeParse(parse(body)).success,
	handler: async (ctx, request) => {
		const local =
			(ctx.tenantId ?? 'default') === 'default' ? ctx.options : undefined;
		const account =
			(await storedKey(() => ctx.keys?.get_webhook_account_id())) ??
			local?.webhookAccountId;
		if (!account || request.query?.account !== account)
			return {
				success: false,
				statusCode: 401,
				error: 'Jinko callback account is not linked',
			};
		const raw =
			request.rawBody ??
			(typeof request.payload === 'string' ? request.payload : undefined);
		const event = payload.safeParse(parse(raw ?? request.payload));
		if (!event.success)
			return { success: false, statusCode: 400, error: 'Invalid Jinko event' };
		if (
			request.hubVerified !== true &&
			(!raw ||
				header(request.headers, 'x-jinko-event-id') !== event.data.event_id ||
				!verifyJinkoWebhook(raw, request.headers, ctx.key))
		)
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Jinko event signature',
			};
		return { success: true, data: event.data };
	},
};
export const jinkoWebhooks = { bookings: { received } };
export const jinkoWebhookSchemas = {
	'bookings.received': {
		payload,
		description:
			'Receive a verified Jinko booking, servicing, or payment event with identifying metadata.',
	},
};
