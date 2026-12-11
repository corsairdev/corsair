import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import { callbackEvent } from '../endpoints/shapes';
import type { HubRiseContext } from '../index';
import { cleanHubRiseOutput } from '../privacy';

const header = 'x-hubrise-hmac-sha256';
const credentials = z.tuple([z.string().min(1), z.string().min(1)]);
function route(query: RawWebhookRequest['query']) {
	const value = query?.hubrise_route;
	return typeof value === 'string' && /^[A-Za-z0-9_-]{1,128}$/.test(value)
		? value
		: undefined;
}
function signature(headers: RawWebhookRequest['headers']) {
	const value = Object.entries(headers).find(
		([name]) => name.toLowerCase() === header,
	)?.[1];
	return typeof value === 'string' && /^[0-9a-f]{64}$/i.test(value)
		? value
		: undefined;
}
export function matchHubRise(request: RawWebhookRequest) {
	return (
		signature(request.headers) !== undefined &&
		route(request.query) !== undefined
	);
}
export function matchRoute(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const externalId = route(request.query);
	return externalId ? { linkType: 'hubrise_route', externalId } : null;
}
const unauthorized = {
	success: false,
	statusCode: 401,
	error: 'Invalid HubRise callback signature.',
} as const;

export function event<const R extends string, const T extends string>(
	resource: R,
	type: T,
) {
	const payload = callbackEvent.extend({
		resource_type: z.literal(resource),
		event_type: z.literal(type),
	});
	const webhook: CorsairWebhook<
		HubRiseContext,
		unknown,
		z.output<typeof payload>
	> = {
		match: ({ body }) => payload.safeParse(body).success,
		handler: async (ctx, request) => {
			const stored = ctx.key
				? credentials.safeParse(JSON.parse(ctx.key))
				: undefined;
			if (!stored?.success || stored.data[0] !== route(request.query))
				return {
					success: false,
					statusCode: 200,
					error: 'HubRise callback did not match a connected site.',
				};
			const secret = stored.data[1];
			let body = request.payload;
			if (!request.hubVerified) {
				const supplied = signature(request.headers);
				if (!supplied || !request.rawBody) return unauthorized;
				// https://www.hubrise.com/developers/api/callbacks#event-signatures
				const wanted = createHmac('sha256', secret)
					.update(request.rawBody)
					.digest();
				if (!timingSafeEqual(wanted, Buffer.from(supplied, 'hex')))
					return unauthorized;
				try {
					body = JSON.parse(request.rawBody);
				} catch {
					return {
						success: false,
						statusCode: 400,
						error: 'Invalid HubRise callback JSON.',
					};
				}
			}
			const parsed = payload.safeParse(
				cleanHubRiseOutput(body, [secret], true),
			);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid HubRise callback payload.',
				};
			return { success: true, data: parsed.data };
		},
	};
	return { webhook, payload };
}
