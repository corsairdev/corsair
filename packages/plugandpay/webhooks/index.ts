import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { send } from '../client';
import type {
	PlugAndPayContext,
	PlugAndPayPlugin,
	PlugAndPayPluginOptions,
} from '../index';

/** Vendor event name to its place in this plugin's webhook tree. */
const events = {
	order_created: 'order.created',
	order_payment_initiated: 'order.paymentStarted',
	order_payment_completed: 'order.paid',
	order_payment_failed: 'order.paymentFailed',
	order_invoice_created: 'order.invoiceCreated',
	subscription_created: 'subscription.created',
	subscription_changed: 'subscription.changed',
	subscription_cancelled: 'subscription.canceled',
	subscription_ended: 'subscription.ended',
	installment_started: 'installment.started',
	installment_ended: 'installment.ended',
	affiliate_accepted: 'affiliate.accepted',
	affiliate_denied: 'affiliate.denied',
	affiliate_quit: 'affiliate.quit',
	form_submitted: 'form.submitted',
} as const;
type Event = keyof typeof events;
const descriptions: Record<Event, string> = {
	order_created: 'An order was placed. It may not be paid yet.',
	order_payment_initiated: 'A buyer started a payment.',
	order_payment_completed: 'An order was paid.',
	order_payment_failed: 'A payment or direct debit failed.',
	order_invoice_created: 'An order got its invoice.',
	subscription_created: 'A subscription started.',
	subscription_changed: 'A subscription was changed.',
	subscription_cancelled:
		'A subscription was canceled. It can still run until its end date.',
	subscription_ended: 'A subscription ended.',
	installment_started: 'A payment plan started.',
	installment_ended: 'A payment plan ended.',
	affiliate_accepted: 'An affiliate was accepted.',
	affiliate_denied: 'An affiliate was turned down.',
	affiliate_quit: 'An affiliate left.',
	form_submitted: 'Someone filled in a form.',
};

const id = z.union([z.string(), z.number()]);

// What the vendor sends, as far as this plugin reads it.
const incoming = z.object({
	event: z.object({
		trigger_type: z.string(),
		triggerable_id: id,
		triggerable_type: z.string().nullish(),
	}),
	rule_id: id,
	sent_at: z.string().nullish(),
	tenant_id: id,
});
// What a hook receives: IDs to look the record up with, and no personal data.
const delivery = z.object({
	event: z.enum(Object.keys(events) as Event[]),
	/** ID for orders.get or subscriptions.get, as `type` says. */
	id,
	type: z.string().nullish(),
	ruleId: id,
	tenantId: id,
	sentAt: z.string().nullish(),
});
type Incoming = z.input<typeof incoming>;
type Delivery = z.output<typeof delivery>;

function header(headers: RawWebhookRequest['headers'], name: string) {
	const found = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = found[0]?.[1];
	return found.length === 1 && typeof value === 'string' ? value : undefined;
}

// A direct delivery supplies the raw text, while Hub can supply a parsed body.
// The body is whatever was sent. The schemas read it field by field.
function parse(body: unknown, headers: RawWebhookRequest['headers']) {
	try {
		const v = incoming.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		if (!Object.hasOwn(events, v.event.trigger_type)) return undefined;
		return delivery.parse({
			event: v.event.trigger_type,
			id: v.event.triggerable_id,
			type: v.event.triggerable_type,
			ruleId: v.rule_id,
			tenantId: v.tenant_id,
			sentAt: v.sent_at,
		});
	} catch {
		return undefined;
	}
}

/** Compares bytes, since an odd character can make equal texts differ in length. */
function sameText(sent: string, expected: string) {
	const [a, b] = [Buffer.from(sent), Buffer.from(expected)];
	return a.length === b.length && timingSafeEqual(a, b);
}

function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const sent = header(request.headers, 'x-signature');
	if (!secret?.trim() || !request.rawBody || !sent) return false;
	const expected = createHmac('sha256', secret)
		.update(request.rawBody)
		.digest('hex');
	return sameText(sent.toLowerCase(), expected);
}

export function match(request: RawWebhookRequest) {
	return Boolean(
		header(request.headers, 'x-signature') &&
			parse(request.body, request.headers),
	);
}

// Remembers what a before hook changed, so the handler doesn't parse the original again.
const changed = new WeakMap<WebhookRequest, Delivery>();

function receive(
	event: (typeof events)[Event],
): CorsairWebhook<PlugAndPayContext, Incoming, Delivery> {
	return {
		match: (request) => {
			const kind =
				match(request) && parse(request.body, request.headers)?.event;
			return Boolean(kind) && events[kind as Event] === event;
		},
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'The Plug&Pay signature is missing or wrong',
				};
			const data = changed.has(request)
				? delivery.safeParse(changed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || events[data.event] !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'The body is not this Plug&Pay event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	order: {
		created: receive('order.created'),
		paymentStarted: receive('order.paymentStarted'),
		paid: receive('order.paid'),
		paymentFailed: receive('order.paymentFailed'),
		invoiceCreated: receive('order.invoiceCreated'),
	},
	subscription: {
		created: receive('subscription.created'),
		changed: receive('subscription.changed'),
		canceled: receive('subscription.canceled'),
		ended: receive('subscription.ended'),
	},
	installment: {
		started: receive('installment.started'),
		ended: receive('installment.ended'),
	},
	affiliate: {
		accepted: receive('affiliate.accepted'),
		denied: receive('affiliate.denied'),
		quit: receive('affiliate.quit'),
	},
	form: { submitted: receive('form.submitted') },
};

export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([name, path]) => [
		path,
		{
			// What the hooks receive. The vendor's own shape is `incoming`.
			payload: delivery.extend({ event: z.literal(name) }),
			response: delivery.extend({ event: z.literal(name) }),
			description: descriptions[name as Event],
		},
	]),
);

const ruleList = z.object({
	data: z.array(
		z.object({
			id,
			name: z.string().nullish(),
			trigger_type: z.string().nullish(),
		}),
	),
	meta: z.object({ last_page: z.number().nullish() }).nullish(),
});

// Our rules carry this mark in their name, so nobody else's rule is ever touched.
const markOf = (target: string) =>
	`Corsair ${createHash('sha256').update(target).digest('hex').slice(0, 24)}`;

async function rulesWith(key: string, mark: string) {
	const found: z.output<typeof ruleList>['data'] = [];
	for (let page = 1, last = 1; page <= last; page++) {
		const reply = ruleList.parse(
			await send(key, 'rules.list', {
				driver: 'webhooks_v2',
				limit: 100,
				page,
			}),
		);
		last = reply.meta?.last_page ?? 1;
		found.push(...reply.data.filter((rule) => rule.name?.startsWith(mark)));
	}
	return found;
}

/** Runs a few calls at a time, to stay easy on the vendor's API. */
async function each<T, R>(items: T[], run: (item: T) => Promise<R>) {
	for (let start = 0; start < items.length; start += 4)
		await Promise.all(items.slice(start, start + 4).map(run));
}

async function removeRule(key: string, ruleId: string | number) {
	try {
		await send(key, 'rules.delete', { id: ruleId });
	} catch (error) {
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	}
}

async function removeRules(key: string, mark: string) {
	await each(await rulesWith(key, mark), (rule) => removeRule(key, rule.id));
}

async function needsAccess<T>(run: () => Promise<T>) {
	try {
		return await run();
	} catch (error) {
		if (error instanceof ApiError && error.status === 403)
			throw new WebhookSubscribeError('missing_scope', 'rules');
		throw error;
	}
}

export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(request) {
		const data = parse(request.rawBody, request.headers);
		return data ? events[data.event] : null;
	},
	async subscribe({ key }: { key: string }, { target, secret, current }) {
		return needsAccess(async () => {
			const mark = markOf(target);
			const ours = await rulesWith(key, mark);
			const kept = new Set<string | number>();
			// Plug&Pay has one trigger per rule. Saving each one again also repairs its key.
			await each(Object.keys(events), async (trigger) => {
				const rule = {
					name: `${mark} ${trigger}`,
					driver: 'webhooks_v2',
					action_type: 'call_webhook_v2',
					action_data: { hook_url: target, api_key: secret },
					trigger_type: trigger,
					condition_data: {},
				};
				// Found by name, since someone may have changed what triggers it.
				const known = ours.find((r) => r.name === rule.name);
				if (known) kept.add(known.id);
				if (known) await send(key, 'rules.update', { id: known.id, ...rule });
				else await send(key, 'rules.create', rule);
			});
			await each(
				ours.filter((rule) => !kept.has(rule.id)),
				(rule) => removeRule(key, rule.id),
			);
			if (current?.vendorId && current.vendorId !== mark)
				await removeRules(key, current.vendorId);
			return { vendorId: mark };
		});
	},
	async unsubscribe({ key }: { key: string }, { vendorId }) {
		if (!/^Corsair [a-f0-9]{24}$/.test(vendorId)) return;
		await needsAccess(() => removeRules(key, vendorId));
	},
};

type Before = BeforeHookResult<PlugAndPayContext, WebhookRequest<Delivery>>;
type SafeHook = {
	before?: (
		ctx: PlugAndPayContext,
		request: WebhookRequest<Delivery>,
	) => Before | Promise<Before>;
	after?: (
		ctx: PlugAndPayContext,
		response: WebhookResponse<Delivery>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};

/** Runs a before hook only after the delivery has proved where it came from. */
export function protectHooks(
	hooks: SafeHooks | undefined,
): PlugAndPayPlugin<PlugAndPayPluginOptions>['webhookHooks'] {
	if (!hooks) return hooks;
	const guard = (path: string, hook: SafeHook | undefined) => {
		const before = hook?.before;
		if (!before) return hook;
		return {
			...hook,
			async before(ctx: PlugAndPayContext, request: WebhookRequest<Incoming>) {
				const proven = request.hubVerified === true || verify(request, ctx.key);
				const payload = proven
					? parse(request.rawBody ?? request.payload, request.headers)
					: undefined;
				if (!payload || events[payload.event] !== path)
					return { ctx, args: request, continue: true };
				const next = await before(ctx, {
					headers: { ...request.headers },
					query: request.query,
					payload,
				});
				const args = { ...request };
				changed.set(args, next.args.payload);
				return { ...next, args };
			},
		};
	};
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([action, hook]) => [
					action,
					guard(`${group}.${action}`, hook),
				]),
			),
		]),
		// The guarded hooks keep the shape the caller passed in.
	) as PlugAndPayPlugin<PlugAndPayPluginOptions>['webhookHooks'];
}
