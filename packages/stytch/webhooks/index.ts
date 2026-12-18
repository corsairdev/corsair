import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { StytchContext, StytchPluginOptions } from '../index';

const event = z.object({
	id: z
		.string()
		.regex(/^[\w-]{1,160}$/)
		.optional(),
	event_id: z.string().regex(/^[\w-]{1,160}$/),
	object_type: z.string().regex(/^[\w.-]{1,96}$/),
	action: z.enum(['CREATE', 'UPDATE', 'DELETE']),
	source: z.string().regex(/^[\w.-]{1,96}$/),
	timestamp: z.iso.datetime({ offset: true }),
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
	return !!header(req, 'svix-signature') && !!parse(req.body);
}
function verify(req: Delivery, secret: string) {
	const id = header(req, 'svix-id'),
		ts = header(req, 'svix-timestamp'),
		signatures = header(req, 'svix-signature');
	if (
		!req.rawBody ||
		!id ||
		!ts ||
		!signatures ||
		signatures.length > 4096 ||
		!/^whsec_[a-zA-Z0-9+/]+={0,2}$/.test(secret) ||
		!/^\d{1,12}$/.test(ts) ||
		Math.abs(Date.now() - Number(ts) * 1000) > 300000
	)
		return false;
	const key = Buffer.from(secret.slice(6), 'base64');
	if (!key.length) return false;
	const expected = createHmac('sha256', key)
		.update(id + '.' + ts + '.' + req.rawBody)
		.digest();
	return signatures
		.split(' ')
		.some(
			(value) =>
				/^v1,[A-Za-z0-9+/]{43}=$/.test(value) &&
				timingSafeEqual(expected, Buffer.from(value.slice(3), 'base64')),
		);
}
export const webhookContract = {
	verify,
	eventName: (req: Delivery) => (parse(req.rawBody) ? 'events.receive' : null),
};
// Core calls the handler after before. A refused preflight must stay refused
// even if the timestamp or the key service changes before that second call.
const refused = new WeakMap<
	WebhookRequest,
	Pick<WebhookResponse, 'success' | 'statusCode' | 'error'>
>();
const verified = new WeakSet<WebhookRequest>();
const receive: CorsairWebhook<StytchContext, Event, Event> = {
	match: (req) => !!parse(req.body),
	handler: async (ctx, req) => {
		const failure = refused.get(req);
		if (failure) {
			refused.delete(req);
			return failure;
		}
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
			'A Stytch object changed. The event contains identifiers and timing, without the object.',
		payload: event,
		response: event,
	},
};
export function authenticatedHooks(
	hooks: StytchPluginOptions['webhookHooks'],
): StytchPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return { events: { receive: guard(receive, hooks.events?.receive) } };
}
type DeliveryResult<T> = BeforeHookResult<StytchContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<StytchContext, T, T>,
	hooks?: {
		before?: (
			ctx: StytchContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: StytchContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: StytchContext, args: WebhookRequest<T>) {
			// Core invokes before first. These receivers only authenticate and parse.
			// On failure, let the normal handler return its original 401 or 400.
			const result = await receiver.handler(ctx, args);
			if (!result.success || result.data === undefined) {
				const request = { ...args };
				refused.set(request, {
					success: false,
					statusCode: result.statusCode,
					error: result.error,
				});
				return { ctx, args: request };
			}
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
