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
	SystemeioContext,
	SystemeioPlugin,
	SystemeioPluginOptions,
} from '../index';

const events = {
	CONTACT_CREATED: 'contact.created',
	CONTACT_OPT_IN: 'contact.optIn',
	CONTACT_TAG_ADDED: 'contact.tagAdded',
	CONTACT_TAG_REMOVED: 'contact.tagRemoved',
	SALE_NEW: 'sale.created',
	SALE_CANCELED: 'sale.canceled',
	SUBSCRIPTION_PAYMENT_SUCCESSFUL: 'subscription.paymentSuccessful',
	SUBSCRIPTION_PAYMENT_FAILED: 'subscription.paymentFailed',
} as const;
type Event = keyof typeof events;
const id = z.union([z.number(), z.string().min(1)]);
const linked = z.object({ id: id.nullish() });
const entry = z.object({
	orderId: id.nullish(),
	orderItemId: id.nullish(),
	subscriptionItemId: id.nullish(),
	pricePlan: linked.nullish(),
});
const incoming = z.object({
	contact: linked.extend({ contact: linked.nullish() }).nullish(),
	tag: linked.nullish(),
	customer: linked.extend({ contactId: id.nullish() }).nullish(),
	order: linked.nullish(),
	orderItem: linked.nullish(),
	funnelStep: linked.extend({ funnel: linked.nullish() }).nullish(),
	funnel: linked.nullish(),
	payment: linked.nullish(),
	subscriptionId: id.nullish(),
	items: z.array(entry).nullish(),
});
const normalized = z.object({
	kind: z.enum(Object.keys(events) as Event[]),
	messageId: z.string().optional(),
	deliveryId: z.string().optional(),
	contactId: id.nullish(),
	tagId: id.nullish(),
	customerId: id.nullish(),
	orderId: id.nullish(),
	orderItemId: id.nullish(),
	funnelStepId: id.nullish(),
	funnelId: id.nullish(),
	paymentId: id.nullish(),
	subscriptionId: id.nullish(),
	items: z.array(entry).nullish(),
});
type Incoming = z.input<typeof incoming>;
type Payload = z.output<typeof normalized>;
function header(headers: RawWebhookRequest['headers'], key: string) {
	const matches = Object.entries(headers).filter(
		([n]) => n.toLowerCase() === key,
	);
	const value = matches[0]?.[1];
	return matches.length === 1 && typeof value === 'string' ? value : undefined;
}

// A direct delivery supplies raw JSON, while Hub can supply a parsed body.
function parse(body: unknown, headers: RawWebhookRequest['headers']) {
	try {
		const event = header(headers, 'x-webhook-event');
		if (!event || !Object.hasOwn(events, event)) return;
		const v = incoming.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		const contactId =
			v.contact?.contact?.id ?? v.contact?.id ?? v.customer?.contactId;
		if (
			(event.startsWith('CONTACT_') && contactId == null) ||
			(event.startsWith('CONTACT_TAG_') && v.tag?.id == null) ||
			(event.startsWith('SALE_') && v.orderItem?.id == null) ||
			(event.startsWith('SUBSCRIPTION_') && v.subscriptionId == null)
		)
			return;
		return normalized.parse({
			kind: event,
			contactId,
			tagId: v.tag?.id,
			messageId: header(headers, 'x-webhook-message-id'),
			deliveryId: header(headers, 'x-webhook-delivery-attempt-id'),
			customerId: v.customer?.id,
			orderId: v.order?.id,
			orderItemId: v.orderItem?.id,
			funnelStepId: v.funnelStep?.id,
			funnelId: v.funnelStep?.funnel?.id ?? v.funnel?.id,
			paymentId: v.payment?.id,
			subscriptionId: v.subscriptionId,
			items: v.items,
		});
	} catch {
		return;
	}
}
function verify(
	{
		headers,
		rawBody,
	}: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const digest = header(headers, 'x-webhook-signature');
	return (
		!!secret?.trim() &&
		!!rawBody &&
		!!digest &&
		/^[a-f0-9]{64}$/.test(digest) &&
		timingSafeEqual(
			Buffer.from(digest, 'hex'),
			createHmac('sha256', secret).update(rawBody).digest(),
		) &&
		!!parse(rawBody, headers)
	);
}
export function match(req: RawWebhookRequest) {
	return Boolean(
		header(req.headers, 'x-webhook-signature') && parse(req.body, req.headers),
	);
}
const transformed = new WeakMap<WebhookRequest, Payload>();
function receive(
	event: Event,
): CorsairWebhook<SystemeioContext, Incoming, Payload> {
	return {
		match: (req) => match(req) && parse(req.body, req.headers)?.kind === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Systemeio signature',
				};
			const data = transformed.has(request)
				? normalized.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Systemeio event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	contact: {
		created: receive('CONTACT_CREATED'),
		optIn: receive('CONTACT_OPT_IN'),
		tagAdded: receive('CONTACT_TAG_ADDED'),
		tagRemoved: receive('CONTACT_TAG_REMOVED'),
	},
	sale: { created: receive('SALE_NEW'), canceled: receive('SALE_CANCELED') },
	subscription: {
		paymentSuccessful: receive('SUBSCRIPTION_PAYMENT_SUCCESSFUL'),
		paymentFailed: receive('SUBSCRIPTION_PAYMENT_FAILED'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([name, path]) => [
		path,
		{
			// What the hooks receive. The vendor's own shape is `incoming`.
			payload: normalized.extend({ kind: z.literal(name) }),
			response: normalized.extend({ kind: z.literal(name) }),
			description: 'Signed systeme.io ' + name + ' notification.',
		},
	]),
);
const subscriptions = Object.keys(events).map((event) => ({
	event,
	schemaVersion: 1,
}));
// Other webhooks of the account pass through here too, so only what is used is checked.
const hook = z.object({
	id,
	url: z.string().nullish(),
	name: z.string().nullish(),
});
function marker(url: string) {
	return (
		'Corsair ' + createHash('sha256').update(url).digest('hex').slice(0, 24)
	);
}
async function all(key: string) {
	const page = z
		.object({ items: z.array(hook) })
		.parse(await send(key, 'webhooks.list', {}));
	return page.items;
}
async function remove(key: string, id: string | number) {
	try {
		await send(key, 'webhooks.delete', { id });
	} catch (e) {
		if (!(e instanceof ApiError && e.status === 404)) throw e;
	}
}
async function admin<T>(run: () => Promise<T>) {
	try {
		return await run();
	} catch (e) {
		if (e instanceof ApiError && e.status === 403)
			throw new WebhookSubscribeError('missing_scope', 'webhooks');
		throw e;
	}
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const p = parse(req.rawBody, req.headers);
		return p ? events[p.kind] : null;
	},
	async subscribe({ key }: { key: string }, { target, secret, current }) {
		return admin(async () => {
			const records = (await all(key)).filter((h) => h.url === target);
			const same = records.filter((h) => h.name === marker(target));
			// The ID Hub stored is ours, even if someone renamed the webhook.
			const have =
				records.find((h) => String(h.id) === current?.vendorId) ?? same[0];
			const body = {
				secret,
				active: true,
				subscriptions,
				name: marker(target),
			};
			const make = async () => {
				const made = z.object({ id }).parse(
					await send(key, 'webhooks.create', {
						body: { ...body, url: target },
					}),
				);
				return String(made.id);
			};
			let vendorId = have && String(have.id);
			if (vendorId) {
				// Reads leave the secret out, so it is always sent again.
				const saved = z
					.object({
						subscriptions: z
							.array(z.object({ disabledAt: z.string().nullish() }))
							.nullish(),
					})
					.parse(await send(key, 'webhooks.update', { id: vendorId, body }));
				// Systeme.io switches off events after too many failures. If saving
				// didn't switch them on again, a new webhook takes over.
				if (saved.subscriptions?.some((s) => s.disabledAt))
					vendorId = await make();
			} else vendorId = await make();
			// Systeme.io can't change an address, so the old webhook goes once the new one works.
			const old = new Set(same.map((h) => String(h.id)));
			if (current?.vendorId) old.add(current.vendorId);
			old.delete(vendorId);
			for (const h of old) await remove(key, h);
			return { vendorId };
		});
	},
	async unsubscribe({ key }: { key: string }, { vendorId }) {
		// The ID Hub stored for the webhook that subscribe made, whatever it is called now.
		return admin(() => remove(key, vendorId));
	},
};
type Result = BeforeHookResult<SystemeioContext, WebhookRequest<Payload>>;
type SafeHook = {
	before?: (
		ctx: SystemeioContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: SystemeioContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};
type Hooks = SystemeioPlugin<SystemeioPluginOptions>['webhookHooks'];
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
								ctx: SystemeioContext,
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
											headers: { ...request.headers },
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
