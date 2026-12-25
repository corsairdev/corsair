import { randomInt } from 'node:crypto';
import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { request } from '../client';

type Context = { key: string };

const hook = z.looseObject({
	id: z.string().min(1),
	url: z.string().nullish(),
});
const page = z.looseObject({
	results: z.array(hook),
	endAt: z.string().nullish(),
});

async function call<T extends z.ZodType>(
	ctx: Context,
	id: Parameters<typeof request>[1],
	args: Parameters<typeof request>[2],
	shape: T,
): Promise<z.output<T>> {
	try {
		const reply = shape.safeParse(await request(ctx.key, id, args));
		if (!reply.success)
			throw new Error(
				`Waitwhile ${id} answered in an unknown shape. Check webhooks.list before retrying.`,
			);
		return reply.data;
	} catch (error) {
		if (error instanceof ApiError && error.status === 403)
			throw new WebhookSubscribeError('needs_admin');
		throw error;
	}
}

/** The webhooks at an address. Each connection has an address of its own, so these are ours. */
async function at(ctx: Context, target: string) {
	const found: string[] = [];
	let startAfter: string | null | undefined;
	do {
		const { results, endAt } = await call(
			ctx,
			'webhooks.list',
			{ limit: 100, ...(startAfter && { startAfter }) },
			page,
		);
		for (const { id, url } of results) if (url === target) found.push(id);
		// A mark that does not move on would never end.
		startAfter =
			results.length === 100 && endAt !== startAfter ? endAt : undefined;
	} while (startAfter);
	return found;
}

async function remove(ctx: Context, webhookId: string) {
	try {
		await call(ctx, 'webhooks.delete', { webhookId }, z.json());
	} catch (error) {
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	}
}

const LETTERS =
	'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
/** Waitwhile takes a key of exactly 24 letters and digits. */
const newKey = () =>
	Array.from({ length: 24 }, () => LETTERS[randomInt(LETTERS.length)]).join('');

export const subscriber = (eventTypes: string[]) => ({
	async subscribe(
		ctx: Context,
		{ target, secret, current }: WebhookSubscribeRequest,
	): Promise<WebhookSubscription> {
		const [saved = ''] = secret.split(' ');
		const key = current && /^[a-zA-Z0-9]{24}$/.test(saved) ? saved : newKey();
		const found = await at(ctx, target);
		const wanted = { eventTypes, isActive: true, secret: key };
		// Waitwhile switches a webhook off after three days of failures, so setup switches ours on again.
		const kept = found[0];
		const { id } = kept
			? await call(ctx, 'webhooks.update', { webhookId: kept, ...wanted }, hook)
			: await call(ctx, 'webhooks.create', { url: target, ...wanted }, hook);
		// The webhook works by now. A leftover is refused for its old key, and the next setup removes it.
		for (const other of found)
			if (other !== id) await remove(ctx, other).catch(() => undefined);
		// The signature covers the address, so it is kept with the key.
		return { vendorId: target, secret: `${key} ${target}` };
	},
	async unsubscribe(ctx: Context, { vendorId }: { vendorId: string }) {
		for (const id of await at(ctx, vendorId)) await remove(ctx, id);
	},
});
