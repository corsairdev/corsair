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

import type {
	MemberfulContext,
	MemberfulPlugin,
	MemberfulPluginOptions,
} from '../index';

const events = {
	member_signup: 'members.signedUp',
	member_updated: 'members.updated',
	'member.deleted': 'members.deleted',
	'tax_id.updated': 'members.taxIdUpdated',
	'custom_fields.updated': 'members.customFieldsUpdated',
	'subscription.created': 'subscriptions.created',
	'subscription.updated': 'subscriptions.updated',
	'subscription.renewed': 'subscriptions.renewed',
	'subscription.activated': 'subscriptions.activated',
	'subscription.reactivated': 'subscriptions.reactivated',
	'subscription.deactivated': 'subscriptions.deactivated',
	'subscription.deleted': 'subscriptions.deleted',
	'order.purchased': 'orders.purchased',
	'order.refunded': 'orders.refunded',
	'order.suspended': 'orders.suspended',
	'order.completed': 'orders.completed',
	'subscription_plan.created': 'plans.created',
	'subscription_plan.updated': 'plans.updated',
	'subscription_plan.deleted': 'plans.deleted',
	'download.created': 'downloads.created',
	'download.updated': 'downloads.updated',
	'download.deleted': 'downloads.deleted',
} as const;
type Event = keyof typeof events;
const about: Record<Event, string> = {
	member_signup: 'A member account was created.',
	member_updated: 'A member changed their profile. changedFields names what.',
	'member.deleted': 'A member was deleted.',
	'tax_id.updated': 'A member added, changed or removed their tax ID.',
	'custom_fields.updated':
		'A member answered or changed their custom fields. The event does not pass on the answers, and the API leaves out fields made since July 2021, so read those in Memberful.',
	'subscription.created':
		"A member got a subscription, bought, gifted or added by staff. managerId differs from memberId when they joined someone else's group.",
	'subscription.updated':
		'A subscription changed. plan_id in changedFields means they moved to another price.',
	'subscription.renewed': 'A subscription renewed.',
	'subscription.activated':
		'Staff completed a suspended order and the subscription is live again.',
	'subscription.reactivated':
		'A returning member restarted a subscription that had lapsed.',
	'subscription.deactivated':
		'A subscription ended, expired or failed to renew. Remove access.',
	'subscription.deleted': 'Staff deleted a subscription.',
	'order.purchased': 'A member placed an order. Renewals are not included.',
	'order.refunded': 'Staff refunded an order.',
	'order.suspended': 'Staff suspended an order.',
	'order.completed': 'Staff completed a suspended order.',
	'subscription_plan.created': 'A price was created.',
	'subscription_plan.updated': 'A price changed.',
	'subscription_plan.deleted': 'A price was deleted.',
	'download.created': 'A download was created.',
	'download.updated': 'A download changed.',
	'download.deleted': 'A download was deleted.',
};
const ref = z.union([z.number(), z.string()]);
const maybeId = ref.nullish().catch(undefined);

const linked = z.object({ id: maybeId }).nullish().catch(undefined);
const subscription = z
	.object({
		id: maybeId,
		active: z.boolean().nullish().catch(undefined),
		member: linked,
		member_id: maybeId,
		pass: linked,
		subscription_plan: linked,
		subscription: linked,
	})
	.nullish()
	.catch(undefined);
const incoming = z.object({
	event: z.string(),
	member: linked,
	subscription,
	order: z
		.object({
			uuid: z.string().nullish(),
			status: z.string().nullish(),
			member: linked,
			subscriptions: z.array(subscription).nullish().catch(undefined),
		})
		.nullish()
		.catch(undefined),
	product: linked,
	changed: z.record(z.string(), z.json()).nullish().catch(undefined),
});
const optionalId = ref.nullish();
const normalized = z.object({
	kind: z.enum(Object.keys(events) as Event[]),
	memberId: optionalId,
	managerId: optionalId,
	subscriptionId: optionalId,
	active: z.boolean().nullish(),
	passId: optionalId,
	planId: optionalId,
	orderUuid: z.string().nullish(),
	status: z.string().nullish(),
	downloadId: optionalId,
	changedFields: z.array(z.string()).optional(),
});

type Payload = z.output<typeof normalized>;
type Incoming = z.input<typeof incoming>;
// JSON may arrive raw from the receiver or already decoded by the SDK.
function parse(body: unknown, _headers?: RawWebhookRequest['headers']) {
	try {
		const v = incoming.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		if (!Object.hasOwn(events, v.event)) return;
		const kind = v.event as Event;
		// Price events reuse the subscription key for the price itself.
		const sub = kind.startsWith('subscription_plan.')
			? undefined
			: (v.subscription ?? v.order?.subscriptions?.[0]);
		return normalized.parse({
			kind,
			memberId: v.member?.id ?? sub?.member?.id ?? v.order?.member?.id,
			managerId: sub?.member_id,
			subscriptionId: sub?.id,
			active: sub?.active,
			passId: sub?.pass?.id ?? v.subscription?.pass?.id,
			planId: kind.startsWith('subscription_plan.')
				? v.subscription?.id
				: (sub?.subscription_plan?.id ?? sub?.subscription?.id),
			orderUuid: v.order?.uuid,
			status: v.order?.status,
			downloadId: v.product?.id,
			changedFields: v.changed ? Object.keys(v.changed) : undefined,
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

	const given = header(headers, 'x-memberful-webhook-signature');
	if (!rawBody || !secret?.trim() || !given || !/^[a-f0-9]{64}$/i.test(given))
		return false;
	return timingSafeEqual(
		Buffer.from(given, 'hex'),
		createHmac('sha256', secret.trim()).update(rawBody).digest(),
	);
}
export function match(req: RawWebhookRequest) {
	return Boolean(
		header(req.headers, 'x-memberful-webhook-signature') && parse(req.body),
	);
}
// Requests protectHooks already verified. A slow before hook must not make them look stale.
const transformed = new WeakMap<WebhookRequest, Payload>();
function receive(
	event: Event,
): CorsairWebhook<MemberfulContext, Incoming, Payload> {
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
					error: 'Invalid Memberful signature',
				};
			const data = transformed.has(request)
				? normalized.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Memberful event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	members: {
		signedUp: receive('member_signup'),
		updated: receive('member_updated'),
		deleted: receive('member.deleted'),
		taxIdUpdated: receive('tax_id.updated'),
		customFieldsUpdated: receive('custom_fields.updated'),
	},
	subscriptions: {
		created: receive('subscription.created'),
		updated: receive('subscription.updated'),
		renewed: receive('subscription.renewed'),
		activated: receive('subscription.activated'),
		reactivated: receive('subscription.reactivated'),
		deactivated: receive('subscription.deactivated'),
		deleted: receive('subscription.deleted'),
	},
	orders: {
		purchased: receive('order.purchased'),
		refunded: receive('order.refunded'),
		suspended: receive('order.suspended'),
		completed: receive('order.completed'),
	},
	plans: {
		created: receive('subscription_plan.created'),
		updated: receive('subscription_plan.updated'),
		deleted: receive('subscription_plan.deleted'),
	},
	downloads: {
		created: receive('download.created'),
		updated: receive('download.updated'),
		deleted: receive('download.deleted'),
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
type Result = BeforeHookResult<MemberfulContext, WebhookRequest<Payload>>;
type SafeHook = {
	before?: (
		ctx: MemberfulContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: MemberfulContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};
type Hooks = MemberfulPlugin<MemberfulPluginOptions>['webhookHooks'];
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
								ctx: MemberfulContext,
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
