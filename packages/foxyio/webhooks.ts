import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Unchecked } from './client';
import { sendAuthorized } from './client';
import { routes } from './endpoints/routes';
import type { FoxyioContext, FoxyioPluginOptions } from './index';

type Headers = RawWebhookRequest['headers'];
type Delivery = { headers: Headers; rawBody?: string; url?: string };

// A header given twice is ambiguous, so it counts as missing.
function header(headers: Headers, name: string) {
	const found = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = found[0]?.[1];
	return found.length === 1 && typeof value === 'string' ? value : undefined;
}
// The body is untrusted until the signature is checked.
function json(body: Unchecked): Unchecked {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return;
	}
}

const events = {
	'transactions.created': 'transaction/created',
	'transactions.modified': 'transaction/modified',
	'transactions.captured': 'transaction/captured',
	'transactions.refunded': 'transaction/refunded',
	'transactions.voided': 'transaction/voided',
	'transactions.refeed': 'transaction/refeed',
	'subscriptions.created': 'subscription/created',
	'subscriptions.modified': 'subscription/modified',
	'subscriptions.cancelled': 'subscription/cancelled',
	'subscriptions.refeed': 'subscription/refeed',
	'customers.created': 'customer/created',
	'customers.modified': 'customer/modified',
	'customers.refeed': 'customer/refeed',
} as const;
// Foxy lists each event as resource/action.
const describe = (event: Event) =>
	'Foxy sends this for ' +
	events[event] +
	'. Foxy signs the record, not the name of the event or the store. Read the record with its ID before you act on it.' +
	(event.endsWith('.refeed')
		? ' Someone sent it by hand. You may have it already, or it may be one that never arrived.'
		: '') +
	(event === 'subscriptions.cancelled'
		? ' It comes on the day the subscription ends, not when the customer cancels.'
		: '');
// The record itself. What it holds depends on the query of the webhook.
const payload = z.looseObject({
	id: z.union([z.number(), z.string()]).nullish(),
	_links: z
		.looseObject({ self: z.looseObject({ href: z.string() }).nullish() })
		.nullish(),
	status: z.string().nullish(),
	date_modified: z.string().nullish(),
});
const response = z.object({
	event: z.string(),
	id: z.string().describe('The transaction, subscription or customer.'),
	storeId: z.string().optional(),
	modifiedAt: z.string().optional(),
	resent: z
		.boolean()
		.describe('Foxy says it sent this delivery again on request.'),
});
// The event name is not part of the signed text, so the record has to fit it.
const kinds: Record<string, string> = {
	transaction: 'total_order',
	subscription: 'next_transaction_date',
	customer: 'is_anonymous',
};
const typeOf = (headers: Headers, body: Unchecked) => {
	const name = header(headers, 'foxy-webhook-event');
	const mark = kinds[name?.split('/')[0] ?? ''];
	return mark && body && typeof body === 'object' && mark in body
		? name
		: undefined;
};
const dataOf = (headers: Headers, body: Unchecked) => {
	const record = payload.safeParse(body).data;
	if (!record) return;
	const id = record.id ?? /\/(\d+)$/.exec(record._links?.self?.href ?? '')?.[1];
	return {
		event: header(headers, 'foxy-webhook-event'),
		id: id === undefined ? undefined : String(id),
		storeId: header(headers, 'foxy-store-id'),
		modifiedAt: record.date_modified ?? undefined,
		resent: /^(1|true)$/i.test(header(headers, 'foxy-webhook-refeed') ?? ''),
	};
};
const fromVendor = (headers: Headers) =>
	header(headers, 'foxy-webhook-signature') !== undefined;

function verify({ headers, rawBody }: Delivery, secret: string) {
	const signature = header(headers, 'foxy-webhook-signature');
	if (
		!secret ||
		rawBody === undefined ||
		!/^[0-9a-f]{64}$/i.test(signature ?? '')
	)
		return false;
	return timingSafeEqual(
		Buffer.from(signature!, 'hex'),
		createHmac('sha256', secret).update(rawBody).digest(),
	);
}

const LABEL = 'Corsair';
const resources = [
	...new Set(Object.values(events).map((name) => name.split('/')[0]!)),
];
const row = z.looseObject({
	id: z.number(),
	url: z.string().nullish(),
	format: z.string().nullish(),
	event_resource: z.string().nullish(),
	is_active: z.union([z.boolean(), z.number()]).nullish(),
});
type Hook = z.infer<typeof row>;
type Account = Parameters<typeof sendAuthorized>[0];

async function storeOf(ctx: Account) {
	const home = z
		.looseObject({ related: z.looseObject({ store: z.number() }) })
		.parse(await sendAuthorized(ctx, 'account.get', {}));
	return home.related.store;
}
async function hooksAt(ctx: Account, store_id: number, target: string) {
	const found: Hook[] = [];
	for (let offset = 0; ; offset += 300) {
		const { items } = z
			.looseObject({ items: z.array(row) })
			.parse(
				await sendAuthorized(
					ctx,
					'webhooks.list',
					{ store_id, limit: 300, offset },
					{ ...routes['webhooks.list'], rawUrls: true },
				),
			);
		found.push(...items);
		if (items.length < 300) return found.filter((h) => h.url === target);
	}
}
// Kept beside the IDs, so that a webhook is only deleted while it still sends here.
const markOf = (target: string) =>
	createHash('sha256').update(target).digest('hex').slice(0, 16);
// Someone may have pointed a webhook elsewhere since, or signed in to another store.
async function remove(ctx: Account, webhook_id: string, mark?: string) {
	try {
		const hook = await sendAuthorized(
			ctx,
			'webhooks.get',
			{ webhook_id },
			{ ...routes['webhooks.get'], rawUrls: true },
		);
		const { url } = row.partial().safeParse(hook).data ?? {};
		if (url && markOf(url) === mark)
			await sendAuthorized(ctx, 'webhooks.delete', { webhook_id });
	} catch (error) {
		if (!missing(error)) throw error;
	}
}
const missing = (error: Unchecked) =>
	error instanceof ApiError && error.status === 404;

type Event = keyof typeof events;
type Data = z.infer<typeof response>;

function eventOf(headers: Headers, body: Unchecked): Event | undefined {
	const type = typeOf(headers, json(body));
	// Object.keys widens the names of our own constant to string.
	return (Object.keys(events) as Event[]).find((name) => events[name] === type);
}
export const match = ({ headers, body }: RawWebhookRequest) =>
	fromVendor(headers) && eventOf(headers, body) !== undefined;

export const webhookContract = {
	verify: (request, secret) => verify(request, secret),
	eventName: ({ headers, rawBody }) => eventOf(headers, rawBody) ?? null, // A Foxy webhook covers one kind of record, so this makes one for each. The
	// address belongs to this connection, so every webhook on it is ours.
	async subscribe(ctx: Account, { target, secret }) {
		const made: string[] = [];
		try {
			const store_id = await storeOf(ctx);
			const before = await hooksAt(ctx, store_id, target);
			const kept: string[] = [];
			for (const event_resource of resources) {
				const good = before.find(
					(h) =>
						h.event_resource === event_resource &&
						h.format === 'json' &&
						Boolean(h.is_active),
				);
				if (good) {
					// It may still have an older key.
					await sendAuthorized(ctx, 'webhooks.update', {
						webhook_id: good.id,
						body: { encryption_key: secret },
					});
					kept.push(String(good.id));
					continue;
				}
				const { id } = z.looseObject({ id: z.number() }).parse(
					await sendAuthorized(ctx, 'webhooks.create', {
						store_id,
						body: {
							name: LABEL + ' ' + event_resource,
							url: target,
							event_resource,
							encryption_key: secret,
							format: 'json',
						},
					}),
				);
				made.push(String(id));
				kept.push(String(id));
			}
			// These work by now, so the setup is done. What is left of an older try can go,
			// and one that can't be removed now is saved too, so that unsubscribe tries again.
			for (const { id } of before)
				if (!kept.includes(String(id)))
					await remove(ctx, String(id), markOf(target)).catch(() => {
						kept.push(String(id));
					});
			return { vendorId: kept.join(',') + '@' + markOf(target) };
		} catch (error) {
			// Nothing would know about these. The first error says what went wrong.
			await Promise.allSettled(
				made.map((id) => remove(ctx, id, markOf(target))),
			);
			if (error instanceof ApiError && error.status === 403)
				throw new WebhookSubscribeError('missing_scope', 'webhooks_write');
			throw error;
		}
	},
	async unsubscribe(ctx: Account, { vendorId }) {
		const [ids = '', mark] = vendorId.split('@');
		let failed: Unchecked;
		for (const webhook_id of ids.split(',').filter((v) => /^\d+$/.test(v)))
			await remove(ctx, webhook_id, mark).catch((error) => {
				failed ??= error;
			});
		if (failed) throw failed;
	},
} satisfies PluginWebhookContract;

function hook(
	event: Event,
): CorsairWebhook<FoxyioContext, z.infer<typeof payload>, Data> {
	return {
		match: ({ headers, body }) => eventOf(headers, body) === event,
		handler: async (ctx, request) => {
			if (!request.hubVerified && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Foxy signature',
				};
			const body = json(request.rawBody) ?? request.payload;
			const data = response.safeParse(dataOf(request.headers, body));
			if (eventOf(request.headers, body) !== event || !data.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Foxy event',
				};
			return { success: true, data: data.data };
		},
	};
}

// Built from the names in events, so each one is there. fromEntries only knows strings.
export const webhookSchemas = Object.fromEntries(
	(Object.keys(events) as Event[]).map((event) => [
		event,
		{ payload, response, description: describe(event) },
	]),
) as Record<
	Event,
	{ description: string; payload: typeof payload; response: typeof response }
>;

export const webhooks = {
	transactions: {
		created: hook('transactions.created'),
		modified: hook('transactions.modified'),
		captured: hook('transactions.captured'),
		refunded: hook('transactions.refunded'),
		voided: hook('transactions.voided'),
		refeed: hook('transactions.refeed'),
	},
	subscriptions: {
		created: hook('subscriptions.created'),
		modified: hook('subscriptions.modified'),
		cancelled: hook('subscriptions.cancelled'),
		refeed: hook('subscriptions.refeed'),
	},
	customers: {
		created: hook('customers.created'),
		modified: hook('customers.modified'),
		refeed: hook('customers.refeed'),
	},
};

type Hooks = FoxyioPluginOptions['webhookHooks'];
type Tree = Record<string, Record<string, ReturnType<typeof guard>>>;
// Every event has the same types, so one of them stands for all.
type EventHook = NonNullable<
	NonNullable<NonNullable<Hooks>['transactions']>['created']
>;

// A `before` hook would otherwise run on a delivery nobody has checked yet.
function guard(hook: EventHook): EventHook {
	const { before } = hook;
	if (!before) return hook;
	return {
		...hook,
		before: async (ctx, request) =>
			request.hubVerified || verify(request, ctx.key)
				? before(ctx, request)
				: { ctx, args: request, continue: true },
	};
}
export function protect(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	const tree: Tree = {};
	for (const [group, entries] of Object.entries(hooks)) {
		tree[group] = {};
		// Every event shares one hook type. Object.entries loses which one it was.
		for (const [name, entry] of Object.entries(entries ?? {}))
			if (entry) tree[group][name] = guard(entry as EventHook);
	}
	return tree;
}
