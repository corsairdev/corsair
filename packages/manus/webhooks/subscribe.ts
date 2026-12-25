import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { request } from '../client';
import { manusEndpointOutputSchemas as outputs } from '../endpoints/types';

type Context = { key: string };
type Operation =
	| 'webhooks.list'
	| 'webhooks.create'
	| 'webhooks.delete'
	| 'webhooks.getPublicKey';

async function call<K extends Operation>(
	ctx: Context,
	id: K,
	args: Record<string, string> = {},
): Promise<z.output<(typeof outputs)[K]>> {
	try {
		const reply = outputs[id].safeParse(await request(ctx.key, id, args));
		if (!reply.success)
			throw new Error(
				`Manus ${id} answered in an unknown shape. Check webhooks.list before retrying.`,
			);
		// The schema of this id checked the value; indexing widened its type.
		return reply.data as z.output<(typeof outputs)[K]>;
	} catch (error) {
		// Manus lets only API keys and trusted apps set up webhooks.
		if (error instanceof ApiError && error.status === 403)
			throw new WebhookSubscribeError('not_supported');
		throw error;
	}
}

export async function unsubscribe(
	ctx: Context,
	{ vendorId }: { vendorId: string },
) {
	try {
		await call(ctx, 'webhooks.delete', { webhook_id: vendorId });
	} catch (error) {
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	}
}

export async function subscribe(
	ctx: Context,
	{ target, current }: WebhookSubscribeRequest,
): Promise<WebhookSubscription> {
	const { public_key: secret } = await call(ctx, 'webhooks.getPublicKey');
	const { data } = await call(ctx, 'webhooks.list');
	// Hub gives each connection its own address, so a webhook with this one is ours.
	const ours = data.filter((webhook) => webhook.url === target);
	const active = ours.filter((webhook) => webhook.status === 'active');
	const kept =
		active.find((webhook) => webhook.id === current?.vendorId) ??
		active[0] ??
		(await call(ctx, 'webhooks.create', { url: target })).webhook;
	if (!kept.id)
		throw new Error(
			'Manus did not return the new webhook. Check webhooks.list before retrying.',
		);
	// The next try finds this one by its address and removes it.
	if (kept.status === 'inactive')
		throw new Error(
			'Manus made the webhook but did not activate it, so no events would arrive. Its test request must get status 200.',
		);
	const vendorId = String(kept.id);
	const old = new Set(ours.map((webhook) => String(webhook.id)));
	// The one Hub had before may point at an older address.
	if (current) old.add(current.vendorId);
	old.delete(vendorId);
	for (const id of old) await unsubscribe(ctx, { vendorId: id });
	return { vendorId, secret: String(secret) };
}
