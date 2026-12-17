import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { JFrogContext, JFrogPluginOptions } from '../index';

const event = z.object({
	domain: z.string().regex(/^[\w.-]{1,96}$/),
	event_type: z.string().regex(/^[\w.-]{1,96}$/),
});
type Event = z.output<typeof event>;
type Delivery = Pick<WebhookRequest, 'rawBody' | 'headers'>;
function header(req: Pick<Delivery, 'headers'>, key: string) {
	const entries = Object.entries(req.headers).filter(
		([name]) => name.toLowerCase() === key,
	);
	const value = entries[0]?.[1];
	return entries.length === 1 && typeof value === 'string' ? value : undefined;
}
function parse(body: unknown) {
	try {
		return event.safeParse(typeof body === 'string' ? JSON.parse(body) : body)
			.data;
	} catch {
		return undefined;
	}
}
export function match(req: RawWebhookRequest) {
	return !!header(req, 'x-jfrog-event-auth') && !!parse(req.body);
}
function verify(req: Delivery, secret: string) {
	const digest = header(req, 'x-jfrog-event-auth');
	if (!req.rawBody || !secret || !digest || !/^[a-f0-9]{64}$/i.test(digest))
		return false;
	return timingSafeEqual(
		createHmac('sha256', secret).update(req.rawBody).digest(),
		Buffer.from(digest, 'hex'),
	);
}
export const webhookContract = {
	verify,
	eventName: (req: Delivery) => (parse(req.rawBody) ? 'events.receive' : null),
};
const verified = new WeakSet<WebhookRequest>();
const receive: CorsairWebhook<JFrogContext, Event, Event> = {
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
			'A signed JFrog domain event, without repository or artifact content.',
		payload: event,
		response: event,
	},
};
export function authenticatedHooks(
	hooks: JFrogPluginOptions['webhookHooks'],
): JFrogPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return { events: { receive: guard(receive, hooks.events?.receive) } };
}
type DeliveryResult<T> = BeforeHookResult<JFrogContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<JFrogContext, T, T>,
	hooks?: {
		before?: (
			ctx: JFrogContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: JFrogContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: JFrogContext, args: WebhookRequest<T>) {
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
