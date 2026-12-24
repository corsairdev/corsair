import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';

import { z } from 'zod';

import type { ZeffyContext, ZeffyPlugin, ZeffyPluginOptions } from '../index';

const events = {
	'payment.completed': 'payments.completed',
	'payment.created': 'payments.created',
	'payment.updated': 'payments.updated',
	'payment.deleted': 'payments.deleted',
	'contact.created': 'contacts.created',
	'contact.updated': 'contacts.updated',
	'contact.deleted': 'contacts.deleted',
} as const;
type Event = keyof typeof events;
const about: Record<Event, string> = {
	'payment.completed': 'A payment went through.',
	'payment.created': 'A payment was recorded, whatever its status.',
	'payment.updated':
		"A payment's status, amount, refunds, dispute, receipt, contact or fund changed. Read payments.get for the current state.",
	'payment.deleted': 'A payment was deleted.',
	'contact.created': 'A contact was created.',
	'contact.updated':
		'A contact field changed. Read contacts.get for the current state.',
	'contact.deleted': 'A contact was deleted.',
};
const ref = z.union([z.number(), z.string()]);
const maybeId = ref.nullish().catch(undefined);

// data is the full payment or contact on created and completed events, and only an ID on the others.
const incoming = z.object({
	id: z.string(),
	type: z.string(),
	version: z.number().nullish(),
	dispatchedAt: z.string().nullish(),
	data: z.looseObject({
		id: ref,
		status: z.string().nullish().catch(undefined),
		contact: maybeId,
		campaign_id: maybeId,
	}),
});
const optionalId = ref.nullish();
const normalized = z.object({
	kind: z.enum(Object.keys(events) as Event[]),
	eventId: z.string(),
	occurredAt: z.string().nullish(),
	paymentId: optionalId,
	contactId: optionalId,
	campaignId: optionalId,
	status: z.string().nullish(),
});

type Payload = z.output<typeof normalized>;
type Incoming = z.input<typeof incoming>;
// JSON may arrive raw from the receiver or already decoded by the SDK.
function parse(body: unknown, _headers?: RawWebhookRequest['headers']) {
	try {
		const v = incoming.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		if (!Object.hasOwn(events, v.type)) return;
		const kind = v.type as Event;
		return normalized.parse({
			kind,
			eventId: v.id,
			occurredAt: v.dispatchedAt,
			paymentId: kind.startsWith('payment.') ? v.data.id : undefined,
			contactId: kind.startsWith('contact.') ? v.data.id : v.data.contact,
			campaignId: v.data.campaign_id,
			status: kind.startsWith('payment.') ? v.data.status : undefined,
		});
	} catch {
		return;
	}
}
function header(headers: RawWebhookRequest['headers'], key: string) {
	const matches = Object.entries(headers).filter(
		([n]) => n.toLowerCase() === key,
	);
	const value = matches[0]?.[1];
	return matches.length === 1 && typeof value === 'string' ? value : undefined;
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { headers, rawBody } = request;

	const parts = Object.fromEntries(
		(header(headers, 'zeffy-signature') ?? '')
			.split(',')
			.map((p) => p.trim().split('=', 2)),
	);
	const { t, v1 } = parts as { t?: string; v1?: string };
	// Zeffy recommends refusing deliveries signed more than five minutes ago.
	if (
		!rawBody ||
		!secret?.trim() ||
		!t ||
		!/^\d+$/.test(t) ||
		Math.abs(Date.now() / 1000 - Number(t)) > 300 ||
		!/^[a-f0-9]{64}$/.test(v1 ?? '')
	)
		return false;
	return timingSafeEqual(
		Buffer.from(v1!, 'hex'),
		createHmac('sha256', secret.trim())
			.update(t + '.' + rawBody)
			.digest(),
	);
}
export function match(req: RawWebhookRequest) {
	return Boolean(header(req.headers, 'zeffy-signature') && parse(req.body));
}
// Requests protectHooks already verified. A slow before hook must not make them look stale.
const transformed = new WeakMap<WebhookRequest, Payload>();
function receive(
	event: Event,
): CorsairWebhook<ZeffyContext, Incoming, Payload> {
	return {
		match: (req) => match(req) && parse(req.body)?.kind === event,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!transformed.has(request) &&
				!verify(request, ctx.key)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Zeffy signature',
				};
			const data = transformed.has(request)
				? normalized.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Zeffy event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	payments: {
		completed: receive('payment.completed'),
		created: receive('payment.created'),
		updated: receive('payment.updated'),
		deleted: receive('payment.deleted'),
	},
	contacts: {
		created: receive('contact.created'),
		updated: receive('contact.updated'),
		deleted: receive('contact.deleted'),
	},
}; // A before hook gets this flat record, never the delivery itself.
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: normalized.extend({ kind: z.literal(event as Event) }),
			response: normalized,
			description: about[event as Event],
		},
	]),
);
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const p = parse(req.rawBody);
		return p ? events[p.kind] : null;
	},
};
type Result = BeforeHookResult<ZeffyContext, WebhookRequest<Payload>>;
type SafeHook = {
	before?: (
		ctx: ZeffyContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: ZeffyContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};
type Hooks = ZeffyPlugin<ZeffyPluginOptions>['webhookHooks'];
export function protectHooks(hooks: SafeHooks | undefined): Hooks {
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
							async before(
								ctx: ZeffyContext,
								request: WebhookRequest<Incoming>,
							) {
								if (request.hubVerified === true || verify(request, ctx.key)) {
									const payload = parse(
										request.rawBody ?? request.payload,
										request.headers,
									);
									if (
										payload &&
										events[payload.kind] === group + '.' + action
									) {
										const next = await before(ctx, {
											headers: {},
											query: request.query,
											payload,
										});
										const args = { ...request };
										transformed.set(args, next.args.payload);
										return { ...next, args };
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
