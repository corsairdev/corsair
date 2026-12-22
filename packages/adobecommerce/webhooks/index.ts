// The vendor supplies different record shapes per operation. Validate each at the boundary before using its fields.
import { createPublicKey, createVerify } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type {
	AdobeCommerceContext,
	AdobeCommercePluginOptions,
} from '../index';
export const events = { notification: 'events.notification' } as const;
type Event = keyof typeof events;
const eventSchema = z.object({
	event_type: z.literal('notification'),
	resourceId: z
		.union([z.string(), z.number()])
		.transform(String)
		.optional()
		.catch(undefined),
	eventId: z
		.union([z.string(), z.number()])
		.transform(String)
		.optional()
		.catch(undefined),
}); // Webhook bodies can arrive as raw JSON text or a parsed object with merchant-defined fields.
function parse(body: unknown) {
	try {
		const data = typeof body === 'string' ? JSON.parse(body) : body;
		if (data && typeof data === 'object' && !Array.isArray(data))
			return eventSchema.parse({
				event_type: 'notification',
				eventId: data.event_id,
				resourceId: data.entity_id,
			});
	} catch {
		return undefined;
	}
}
function header(headers: RawWebhookRequest['headers'], key: string) {
	const matches = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === key,
	);
	const val = matches[0]?.[1];
	return matches.length === 1 && typeof val === 'string' ? val : undefined;
}
export function match(request: RawWebhookRequest) {
	return Boolean(
		header(request.headers, 'x-adobe-commerce-webhook-signature') &&
			parse(request.body),
	);
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { rawBody, headers } = request;
	const sig = header(headers, 'x-adobe-commerce-webhook-signature');
	if (!secret?.trim() || !rawBody || !sig || !parse(rawBody)) return false;
	try {
		const key = createPublicKey(secret);
		if (key.asymmetricKeyType !== 'rsa') return false;
		return createVerify('SHA256')
			.update(Buffer.from(rawBody).toString('base64'))
			.verify(key, sig, 'base64');
	} catch {
		return false;
	}
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const payload = parse(req.rawBody);
		return payload ? events[payload.event_type] : null;
	},
};
function receive(
	event: Event,
): CorsairWebhook<AdobeCommerceContext, unknown, z.output<typeof eventSchema>> {
	return {
		match: (request) => parse(request.body)?.event_type === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid AdobeCommerce signature',
				};
			const data = parse(request.rawBody ?? request.payload);
			if (!data || data.event_type !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid AdobeCommerce event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = { events: { notification: receive('notification') } };
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: z.looseObject({
				event_id: z.union([z.string(), z.number()]).optional(),
				entity_id: z.union([z.string(), z.number()]).optional(),
			}),
			response: eventSchema,
			description: 'AdobeCommerce ' + event + ' notification.',
		},
	]),
);
// Core runs before hooks ahead of the handler. Do not let a forged delivery
// invoke user code or skip the handler's rejection.
type Hooks = AdobeCommercePluginOptions['webhookHooks'];
export function protectHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([action, hook]) => {
					const before = hook?.before;
					if (!before) return [action, hook];
					return [
						action,
						{
							...hook,
							async before(ctx: AdobeCommerceContext, request: WebhookRequest) {
								if (request.hubVerified === true || verify(request, ctx.key)) {
									const payload = parse(request.rawBody ?? request.payload);
									if (
										payload &&
										events[payload.event_type] === group + '.' + action
									) {
										const next = await before(ctx, {
											headers: request.headers,
											query: request.query,
											payload,
										});
										return { ...next, args: request };
									}
								}
								return { ctx, args: request, continue: true };
							},
						},
					];
				}),
			),
		]),
	) as Hooks;
}
