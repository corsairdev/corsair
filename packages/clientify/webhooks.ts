import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Unchecked } from './client';
import { send, sendAuthorized } from './client';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import type { ClientifyContext, ClientifyPluginOptions } from './index';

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
	'contacts.saved': 'contact.saved',
	'contacts.deleted': 'contact.deleted',
	'companies.saved': 'company.saved',
	'companies.deleted': 'company.deleted',
	'deals.saved': 'deal.saved',
	'deals.deleted': 'deal.deleted',
	'tasks.saved': 'task.saved',
	'tasks.deleted': 'task.deleted',
	'quotes.saved': 'budget.saved',
	'quotes.deleted': 'budget.deleted',
	'products.saved': 'product.saved',
	'products.deleted': 'product.deleted',
} as const;
const describe = (event: Event) => {
	const [record, action] = event.split('.');
	return action === 'saved'
		? 'One of the ' +
				record +
				' was created or changed. Read it again before you act on it.'
		: 'One of the ' + record + ' was deleted.';
};
// Clientify sends the whole record. Only its ID is used.
const payload = z.looseObject({
	hook: z.looseObject({ id: z.number().nullish(), event: z.string() }),
	data: z.looseObject({ id: z.union([z.number(), z.string()]) }),
});
const response = z.object({ event: z.string(), id: z.string() });
const typeOf = (_: Headers, body: Unchecked) =>
	payload.safeParse(body).data?.hook.event;
const dataOf = (_: Headers, body: Unchecked) => {
	const found = payload.safeParse(body).data;
	return found && { event: found.hook.event, id: String(found.data.id) };
};
// Clientify adds no header of its own. This is the one its guide suggests, and
// subscribe sets it.
const SECRET = 'x-clientify-secret';
const fromVendor = (headers: Headers) => header(headers, SECRET) !== undefined;
const digest = (value: string) => createHash('sha256').update(value).digest();
function verify({ headers }: Delivery, secret: string) {
	const given = header(headers, SECRET);
	// Equal lengths, so the comparison says nothing about the secret.
	return (
		Boolean(secret && given) &&
		timingSafeEqual(digest(given ?? ''), digest(secret))
	);
}

type Account = Parameters<typeof sendAuthorized>[0];
const markOf = (target: string) => digest(target).toString('hex').slice(0, 16);
const slot = z.looseObject({
	entity: z.enum([
		'contacts',
		'companies',
		'deals',
		'tasks',
		'budgets',
		'products',
	]),
	target: z.string().nullish(),
});
// One that is gone already is cleared.
async function clear(ctx: Account, entity: string) {
	try {
		await sendAuthorized(ctx, 'webhooks.clear', { entity });
	} catch (error) {
		if (!(error instanceof ApiError) || error.status !== 404) throw error;
	}
}
// The operation hides the addresses. Here they tell our own webhooks from others.
async function slotsOf(ctx: Account) {
	const { maskUrls: _, ...route }: Route = routes['webhooks.list'];
	return z.array(slot).parse(await send(ctx.key, 'webhooks.list', {}, route));
}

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
	eventName: ({ headers, rawBody }) => eventOf(headers, rawBody) ?? null,
	// There is one webhook for each kind of record. This takes the free ones and never
	// touches an address that isn't ours.
	async subscribe(ctx: Account, { target, secret, current }) {
		const slots = await slotsOf(ctx);
		const ours = slots.filter((s) => s.target === target);
		const free = slots.filter((s) => !s.target);
		if (!ours.length && !free.length)
			throw new WebhookSubscribeError(
				'limit',
				undefined,
				'All six webhooks of the Clientify account send to another address. Clear one with webhooks.clear first.',
			);
		// The renewal of what works already leaves ours alone, also one that somebody switched
		// off. Without it, ours may still have an older secret.
		const stale = current?.vendorId === markOf(target) ? [] : ours;
		const set = (entity: string) =>
			sendAuthorized(ctx, 'webhooks.set', {
				entity,
				body: { target, headers: { 'X-Clientify-Secret': secret } },
			});
		const taken: string[] = [];
		let emptied: string | undefined;
		try {
			for (const { entity } of free) {
				// Noted first, because Clientify can save it and the reply can still get lost.
				taken.push(entity);
				await set(entity);
			}
			for (const { entity } of stale) {
				// A saved webhook can't be changed. Noted first here too: it can be empty when
				// the reply gets lost.
				emptied = entity;
				await clear(ctx, entity);
				await set(entity);
				emptied = undefined;
			}
		} catch (error) {
			// Nothing would know about the new ones, so they go again, but only while they are
			// still ours. A webhook that worked before gets another try. The first error says
			// what went wrong.
			const now = await slotsOf(ctx).catch(() => []);
			// Set again only when the list shows it empty: it may never have been cleared, and
			// somebody else may have taken it.
			const empty = now.some((s) => s.entity === emptied && !s.target);
			await Promise.allSettled([
				...now
					.filter((s) => s.target === target && taken.includes(s.entity))
					.map((s) => clear(ctx, s.entity)),
				...(emptied && empty ? [set(emptied)] : []),
			]);
			throw error;
		}
		return { vendorId: markOf(target) };
	},
	async unsubscribe(ctx: Account, { vendorId }) {
		for (const { entity, target } of await slotsOf(ctx))
			if (target && markOf(target) === vendorId) await clear(ctx, entity);
	},
} satisfies PluginWebhookContract;

function hook(
	event: Event,
): CorsairWebhook<ClientifyContext, z.infer<typeof payload>, Data> {
	return {
		match: ({ headers, body }) => eventOf(headers, body) === event,
		handler: async (ctx, request) => {
			if (!request.hubVerified && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Clientify signature',
				};
			const body = json(request.rawBody) ?? request.payload;
			const data = response.safeParse(dataOf(request.headers, body));
			if (eventOf(request.headers, body) !== event || !data.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Clientify event',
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
	contacts: {
		saved: hook('contacts.saved'),
		deleted: hook('contacts.deleted'),
	},
	companies: {
		saved: hook('companies.saved'),
		deleted: hook('companies.deleted'),
	},
	deals: { saved: hook('deals.saved'), deleted: hook('deals.deleted') },
	tasks: { saved: hook('tasks.saved'), deleted: hook('tasks.deleted') },
	quotes: { saved: hook('quotes.saved'), deleted: hook('quotes.deleted') },
	products: {
		saved: hook('products.saved'),
		deleted: hook('products.deleted'),
	},
};

type Hooks = ClientifyPluginOptions['webhookHooks'];
type Tree = Record<string, Record<string, ReturnType<typeof guard>>>;
// Every event has the same types, so one of them stands for all.
type EventHook = NonNullable<
	NonNullable<NonNullable<Hooks>['contacts']>['saved']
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
