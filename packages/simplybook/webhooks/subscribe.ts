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
	args: Record<string, string> = {},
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
	const all = await call(ctx, 'webhooks.list');
	const active = all.filter((hook) => hook.is_active);
	// Hub gives each connection its own address, so a webhook with this one is ours.
	const kept = EVENTS.map((event) =>
		active.find((hook) => hook.url === target && hook.event === event),
	);
	const missing = EVENTS.filter((_, place) => !kept[place]);
	if (
		missing.some(
			(event) =>
				active.filter((hook) => hook.event === event).length >= PER_EVENT,
		)
	)
		throw new WebhookSubscribeError('limit');
	const ids = kept.flatMap((hook) => (hook ? [String(hook.id)] : []));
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
	ids.push(...made);
	// What is left at this address was switched off or is there twice, and the old address no longer counts.
	const old = new Set([
		...all.filter((hook) => hook.url === target).map((hook) => String(hook.id)),
		...(current?.vendorId ?? '').split(',').filter(Boolean),
	]);
	for (const id of ids) old.delete(id);
	// One that could not be deleted stays in the list, so the next setup or the removal of the connection tries again.
	for (const id of old) await remove(ctx, id).catch(() => ids.push(id));
	return { vendorId: ids.join(','), secret };
}

export async function unsubscribe(
	ctx: Context,
	{ vendorId }: { vendorId: string },
) {
	for (const id of vendorId.split(',').filter(Boolean)) await remove(ctx, id);
}
