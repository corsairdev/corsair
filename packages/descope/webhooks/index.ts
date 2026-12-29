import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { DescopeContext, DescopePluginOptions } from '../index';

const event = z
	.array(
		z.object({
			action: z.string().min(1).max(160),
			occurred: z.int().nonnegative(),
		}),
	)
	.min(1);
type Event = z.output<typeof event>;
type Delivery = Pick<WebhookRequest, 'rawBody' | 'headers'>;
function header(req: Pick<Delivery, 'headers'>, key: string) {
	const entries = Object.entries(req.headers).filter(
		([name]) => name.toLowerCase() === key,
	);
	const value = entries[0]?.[1];
	return entries.length === 1 && typeof value === 'string' ? value : undefined;
}
// The webhook body is untrusted until the event array has been validated.
function parse(body: unknown) {
	try {
		return event.safeParse(typeof body === 'string' ? JSON.parse(body) : body)
			.data;
	} catch {
		return undefined;
	}
}
export function match(req: RawWebhookRequest) {
	return !!header(req, 'x-descope-webhook-s256') && !!parse(req.body);
}
function verify(req: Delivery, secret: string) {
	const digest = header(req, 'x-descope-webhook-s256');
	if (
		!req.rawBody ||
		!secret ||
		!digest ||
		!/^[A-Za-z0-9+/]{43}=$/.test(digest)
	)
		return false;
	return timingSafeEqual(
		createHmac('sha256', secret).update(req.rawBody).digest(),
		Buffer.from(digest, 'base64'),
	);
}
export const webhookContract = {
	verify,
	eventName: (req: Delivery) => (parse(req.rawBody) ? 'events.receive' : null),
};
const verified = new WeakSet<WebhookRequest>();
const receive: CorsairWebhook<DescopeContext, Event, Event> = {
	match: (req) => !!parse(req.body),
	handler: async (ctx, req) => {
		const fromHook = verified.delete(req);
		if (!fromHook && req.hubVerified !== true && !(await verify(req, ctx.key)))
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid webhook signature',
			};
		const data = parse(fromHook ? req.payload : (req.rawBody ?? req.payload));
		if (!data)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid webhook payload',
			};
		return { success: true, data };
	},
};
export const webhooks = { events: { receive } };
export const webhookSchemas = {
	'events.receive': {
		description:
			'A signed batch of Descope audit events, limited to action and timestamp.',
		payload: event,
		response: event,
	},
};
export function authenticatedHooks(
	hooks: DescopePluginOptions['webhookHooks'],
): DescopePluginOptions['webhookHooks'] {
	if (!hooks) return;
	return { events: { receive: guard(receive, hooks.events?.receive) } };
}
type DeliveryResult<T> = BeforeHookResult<DescopeContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<DescopeContext, T, T>,
	hooks?: {
		before?: (
			ctx: DescopeContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: DescopeContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: DescopeContext, args: WebhookRequest<T>) {
			// Core invokes before first. These receivers only authenticate and parse.
			// On failure, let the normal handler return its original 401 or 400.
			const result = await receiver.handler(ctx, args);
			if (!result.success || result.data === undefined) return { ctx, args };
			const signingKey = ctx.key;
			const next = await before(
				{ ...ctx },
				{
					...args,
					headers: structuredClone(args.headers),
					payload: result.data,
				},
			);
			if (next.continue === false) return next;
			// Hooks can change the payload. Keep the original signed bytes, headers and Hub provenance.
			const request = { ...args, payload: next.args.payload };
			// Hub authentication does not depend on the provider signing key.
			if (args.hubVerified === true || next.ctx.key === signingKey)
				verified.add(request);
			return { ...next, args: request };
		},
	};
}
