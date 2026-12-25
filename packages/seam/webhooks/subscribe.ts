import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { request } from '../client';

type Context = { key: string };
const hook = z.looseObject({
	webhook_id: z.string(),
	url: z.string(),
	event_types: z.array(z.string()).nullish(),
	secret: z.string().nullish(),
});
const one = z.looseObject({ webhook: hook });
const done = z.looseObject({ ok: z.literal(true) });
const many = z.looseObject({ webhooks: z.array(hook) });

/** The webhooks at an address. Each connection has an address of its own, so these are ours. */
async function at(ctx: Context, target: string) {
	const { webhooks } = many.parse(await request(ctx.key, 'webhooks.list', {}));
	return webhooks.filter(({ url }) => url === target);
}

async function remove(ctx: Context, webhook_id: string) {
	try {
		done.parse(await request(ctx.key, 'webhooks.delete', { webhook_id }));
	} catch (error) {
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	}
}

/** The saved id holds the address too: a new key can belong to another workspace. */
const pack = (id: string, target: string) => `${id} ${target}`;

export const subscriber = (events: string[]) => ({
	async subscribe(
		ctx: Context,
		{ target }: WebhookSubscribeRequest,
	): Promise<WebhookSubscription> {
		const found = await at(ctx, target);
		// Seam makes the secret. A webhook that still shows it can be kept.
		let ours = found.find(({ secret }) => secret);
		if (ours) {
			const had = ours.event_types ?? [];
			if (
				had.length !== events.length ||
				!events.every((event) => had.includes(event))
			)
				done.parse(
					await request(ctx.key, 'webhooks.update', {
						webhook_id: ours.webhook_id,
						event_types: events,
					}),
				);
		} else {
			const made = one.parse(
				await request(ctx.key, 'webhooks.create', {
					url: target,
					event_types: events,
				}),
			).webhook;
			// The answer to a new webhook may come without the secret.
			ours = made.secret
				? made
				: one.parse(
						await request(ctx.key, 'webhooks.get', {
							webhook_id: made.webhook_id,
						}),
					).webhook;
		}
		const { webhook_id: id, secret } = ours;
		if (!secret)
			throw new Error('Seam gave no signing secret for the webhook.');
		// This one works, so the others at this address can go. One that stays is removed next time.
		await Promise.allSettled(
			found
				.filter(({ webhook_id }) => webhook_id !== id)
				.map(({ webhook_id }) => remove(ctx, webhook_id)),
		);
		return { vendorId: pack(id, target), secret };
	},
	async unsubscribe(ctx: Context, { vendorId }: { vendorId: string }) {
		const [saved, target] = vendorId.split(' ');
		if (!saved || !target) return;
		for (const { webhook_id } of await at(ctx, target))
			if (webhook_id === saved) await remove(ctx, saved);
	},
});
