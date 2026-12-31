import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { request } from '../client';
import { simplybookEndpointOutputSchemas as outputs } from '../endpoints/types';

type Context = { key: string };
type Operation = 'webhooks.list' | 'webhooks.create' | 'webhooks.delete';

/** A webhook of SimplyBook.me gets one kind of event. A reminder has none of its own. */
const EVENTS = ['new_booking', 'change_booking', 'cancel_booking'] as const;
/** A sixth active webhook would silently switch off the oldest one, which may be someone else's. */
const PER_EVENT = 5;

async function call<K extends Operation>(
	ctx: Context,
	id: K,
	args: Record<string, string | number> = {},
): Promise<z.output<(typeof outputs)[K]>> {
	try {
		const reply = outputs[id].safeParse(await request(ctx.key, id, args));
		if (!reply.success)
			throw new Error(
				`SimplyBook.me ${id} answered in an unknown shape. Check webhooks.list before retrying.`,
			);
		// The schema of this id checked the value; indexing widened its type.
		return reply.data as z.output<(typeof outputs)[K]>;
	} catch (error) {
		if (error instanceof ApiError && error.status === 403)
			throw new WebhookSubscribeError('missing_scope', 'API settings');
		throw error;
	}
}

/** All webhooks of the company. The list holds only the active ones unless it is asked for the others. */
async function every(ctx: Context) {
	const lists = await Promise.all(
		[1, 0].map((is_active) => call(ctx, 'webhooks.list', { is_active })),
	);
	return lists.flat();
}

/** The webhooks a connection made: their address by id. */
// unknown: this is JSON from storage that nothing has checked, so each address is only compared.
function saved(vendorId = ''): Record<string, unknown> {
	try {
		return Object(JSON.parse(vendorId));
	} catch {
		return {};
	}
}

async function remove(ctx: Context, id: string) {
	try {
		// The answer to a delete is empty, so only a refusal matters.
		await request(ctx.key, 'webhooks.delete', { id });
	} catch (error) {
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	}
}

export async function subscribe(
	ctx: Context,
	{ target, current }: WebhookSubscribeRequest,
): Promise<WebhookSubscription> {
	// Deliveries are signed with a key that only the settings page shows.
	const secret: string | undefined = JSON.parse(ctx.key).webhookSecret?.trim();
	if (!secret)
		throw new WebhookSubscribeError(
			'missing_scope',
			'secret key (Custom Features > API)',
		);
	const all = await every(ctx);
	// The flag can come as text, where "0" would count as true.
	const active = all.filter((hook) =>
		['1', 'true'].includes(String(hook.is_active)),
	);
	// Hub gives each connection its own address, so a webhook with this one is ours.
	const kept = EVENTS.map((event) =>
		active.find((hook) => hook.url === target && hook.event === event),
	);
	const missing = EVENTS.filter((_, place) => !kept[place]);
	// After a new sign-in the company can be another one, where a saved id belongs to someone else. So its address has to match too.
	const before = saved(current?.vendorId);
	const full = (hooks: typeof active) =>
		missing.some(
			(event) =>
				hooks.filter((hook) => hook.event === event).length >= PER_EVENT,
		);
	let counted = active;
	if (full(counted))
		// Our own webhooks at an earlier address get nothing useful anymore, so they make room first.
		for (const hook of active) {
			if (hook.url === target || !hook.url) continue;
			if (before[String(hook.id)] !== hook.url) continue;
			await remove(ctx, String(hook.id)).then(
				() => {
					counted = counted.filter((other) => other !== hook);
				},
				// It keeps its place in the count.
				() => undefined,
			);
		}
	if (full(counted)) throw new WebhookSubscribeError('limit');
	const ours = Object.fromEntries(
		kept.flatMap((hook) => (hook ? [[String(hook.id), target]] : [])),
	);
	const made: string[] = [];
	try {
		for (const event of missing)
			made.push(
				String((await call(ctx, 'webhooks.create', { url: target, event })).id),
			);
	} catch (error) {
		await Promise.allSettled(made.map((id) => remove(ctx, id)));
		throw error;
	}
	for (const id of made) ours[id] = target;
	// What is left at this address was switched off or is there twice, and the old address no longer counts.
	for (const { id, url } of all) {
		const name = String(id);
		if (ours[name] || !url || (url !== target && before[name] !== url))
			continue;
		// One that could not be deleted stays saved, so the next setup or the removal of the connection tries again.
		await remove(ctx, name).catch(() => {
			ours[name] = String(url);
		});
	}
	return { vendorId: JSON.stringify(ours), secret };
}

export async function unsubscribe(
	ctx: Context,
	{ vendorId }: { vendorId: string },
) {
	const before = saved(vendorId);
	if (!Object.keys(before).length) return;
	for (const { id, url } of await every(ctx))
		if (url && before[String(id)] === url) await remove(ctx, String(id));
}
