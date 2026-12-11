import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { LoyaltyLionContext } from '../index';
import { cleanLoyaltyLionOutput } from '../privacy';
import { eventSchemas, topics } from './topics';

const header = 'x-loyaltylion-hmac-sha256';
const signaturePattern = /^[A-Za-z0-9+/]{43}=$/;
const credentials = z.tuple([z.string().min(1), z.string().min(1)]);
type RouteQuery = RawWebhookRequest['query'];

function route(query: RouteQuery) {
	const value = query?.loyaltylion_route;
	return typeof value === 'string' && /^[A-Za-z0-9_-]{1,128}$/.test(value)
		? value
		: undefined;
}
function signature(headers: RawWebhookRequest['headers']) {
	const value = Object.entries(headers).find(
		([name]) => name.toLowerCase() === header,
	)?.[1];
	return typeof value === 'string' && signaturePattern.test(value)
		? value
		: undefined;
}

export function matchLoyaltyLion(request: RawWebhookRequest) {
	return (
		signature(request.headers) !== undefined &&
		route(request.query) !== undefined
	);
}
export function matchRoute(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const externalId = route(request.query);
	return externalId ? { linkType: 'loyaltylion_route', externalId } : null;
}

function getTopic(payload: unknown) {
	return typeof payload === 'object' && payload !== null && 'topic' in payload
		? payload.topic
		: undefined;
}

const unauthorized = {
	success: false,
	statusCode: 401,
	error: 'Invalid LoyaltyLion webhook signature.',
} as const;

// The customer object and reward payloads can contain personal names
// and bearer voucher codes even when the surrounding event is safe.
function maskWebhookFields(value: unknown, customer = false): unknown {
	if (Array.isArray(value))
		return value.map((item) => maskWebhookFields(item, customer));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([field]) =>
					!/^(?:voucher|coupon|discount)[_-]?code$/i.test(field) &&
					!(customer && /^(?:(?:first|last|full)[_-]?)?name$/i.test(field)),
			)
			.map(([field, item]) => [
				field,
				maskWebhookFields(
					item,
					customer || /^(?:customer|customers)$/i.test(field),
				),
			]),
	);
}

export function event<K extends keyof typeof topics>(name: K) {
	const schema = eventSchemas[name];
	const result: CorsairWebhook<
		LoyaltyLionContext,
		unknown,
		z.output<typeof schema>
	> = {
		match: ({ body }) => getTopic(body) === topics[name],
		handler: async (ctx, request) => {
			const stored = ctx.key
				? credentials.safeParse(JSON.parse(ctx.key))
				: undefined;
			if (
				!stored?.success ||
				!route(request.query) ||
				stored.data[0] !== route(request.query)
			)
				return {
					success: false,
					statusCode: 200,
					error: 'LoyaltyLion delivery did not match a connected site.',
				};
			const secret = stored.data[1];
			let payload = request.payload;
			if (!request.hubVerified) {
				const supplied = signature(request.headers);
				if (!request.rawBody || !supplied) return unauthorized;
				// LoyaltyLion signs the original JSON bytes with the site secret.
				// https://developers.loyaltylion.com/api-reference/v2/webhooks/overview#verifying-requests
				const wanted = createHmac('sha256', secret)
					.update(request.rawBody)
					.digest();
				if (!timingSafeEqual(wanted, Buffer.from(supplied, 'base64')))
					return unauthorized;
				try {
					payload = JSON.parse(request.rawBody);
				} catch {
					return {
						success: false,
						statusCode: 400,
						error: 'Invalid LoyaltyLion webhook JSON.',
					};
				}
			}
			const parsed = schema.safeParse(
				maskWebhookFields(cleanLoyaltyLionOutput(payload, [secret])),
			);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid LoyaltyLion webhook payload.',
				};
			return { success: true, data: parsed.data as z.output<typeof schema> };
		},
	};
	return result;
}
