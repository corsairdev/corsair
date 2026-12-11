import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import { callbackDelivery, callbackScope } from '../endpoints/shapes';
import type { HubRiseContext } from '../index';
import { cleanHubRiseOutput } from '../privacy';

const header = 'x-hubrise-hmac-sha256';
const credentials = z.tuple([
	z.string().min(1),
	z.string().min(1),
	callbackScope,
]);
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
const unmatched = {
	success: false,
	statusCode: 200,
	error: 'HubRise callback did not match a connected site.',
} as const;

function belongsToConnection(
	event: z.output<typeof callbackDelivery>,
	scope: z.output<typeof callbackScope>,
) {
	const signedFields = (Object.keys(scope) as Array<keyof typeof scope>).filter(
		(field) => event[field] != null,
	);
	return (
		signedFields.length > 0 &&
		signedFields.every((field) => scope[field]?.includes(event[field] ?? ''))
	);
}

function projectDelivery(delivery: unknown, projected: object) {
	if (
		delivery === null ||
		typeof delivery !== 'object' ||
		!Object.isExtensible(delivery)
	)
		return;
	const prototype = Object.getPrototypeOf(delivery);
	if (prototype !== Object.prototype && prototype !== null) return;
	for (const key of Object.keys(delivery))
		Reflect.deleteProperty(delivery, key);
	Object.assign(delivery, projected);
}

export function event<const R extends string, const T extends string>(
	resource: R,
	type: T,
) {
	const payload = callbackDelivery.extend({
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
				return unmatched;
			const [, secret, scope] = stored.data;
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
			const parsed = payload.safeParse(body);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid HubRise callback payload.',
				};
			if (!belongsToConnection(parsed.data, scope)) return unmatched;
			const projected = payload.parse(
				cleanHubRiseOutput(parsed.data, [secret], true),
			);
			// Core returns the dispatcher payload in addition to the handler result.
			projectDelivery(request.payload, projected);
			return { success: true, data: projected };
		},
	};
	return { webhook, payload };
}
