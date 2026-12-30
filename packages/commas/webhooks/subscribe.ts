import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { request } from '../client';

type Context = { key: string };
const id = z.union([z.string().min(1), z.number()]).transform(String);
const many = z.looseObject({
	data: z.array(z.looseObject({ id, webhook_url: z.string().nullish() })),
});
const one = z.looseObject({
	data: z.looseObject({ id, secret_key: z.string().min(1) }),
});

/** Without the permission for webhooks, a person has to add it to the key. */
async function asked<T>(call: Promise<T>) {
	try {
		return await call;
	} catch (error) {
		if (error instanceof ApiError && error.status === 403)
			throw new WebhookSubscribeError(
				'missing_scope',
				'webhooks',
				'The Commas API key lacks the webhooks permission.',
			);
		throw error;
	}
}

/** The webhooks at an address. Each connection has an address of its own, so these are ours. */
async function at(ctx: Context, target: string) {
	const { data } = many.parse(
		await asked(request(ctx.key, 'webhooks.list', {})),
	);
	return data.filter(({ webhook_url }) => webhook_url === target);
}

async function remove(ctx: Context, webhookSubscriptionId: string) {
	try {
		await request(ctx.key, 'webhooks.delete', { webhookSubscriptionId });
	} catch (error) {
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	}
}

export const subscriber = (events: string[]) => ({
	async subscribe(
		ctx: Context,
		{ target }: WebhookSubscribeRequest,
	): Promise<WebhookSubscription> {
		const old = await at(ctx, target);
		// Commas shows the secret only once, so an earlier webhook cannot be used again.
		const made = one.parse(
			await asked(
				request(ctx.key, 'webhooks.create', {
					webhook_url: target,
					event_types: events,
				}),
			),
		).data;
		// The new one works, so the old ones can go. One that stays is removed next time.
		await Promise.allSettled(old.map((row) => remove(ctx, row.id)));
		// The address is saved too: a new key can belong to another account.
		return { vendorId: `${made.id} ${target}`, secret: made.secret_key };
	},
	async unsubscribe(ctx: Context, { vendorId }: { vendorId: string }) {
		const target = vendorId.split(' ')[1];
		if (!target) return;
		// Every webhook at our address goes, also one that an earlier setup could not remove.
		const done = await Promise.allSettled(
			(await at(ctx, target)).map((row) => remove(ctx, row.id)),
		);
		const failed = done.find((one) => one.status === 'rejected');
		if (failed) throw failed.reason;
		// An answer without an error does not say that the webhook is gone, so the list decides.
		if (done.length && (await at(ctx, target)).length)
			throw new Error(
				'Commas still lists the webhook at our address after the deletion, so it can go on sending.',
			);
	},
});
