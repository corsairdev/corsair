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
	externalId: z.string().min(1),
	targetUrl: z.string(),
});
const many = z.looseObject({ result: z.array(hook) });
const one = z.looseObject({
	result: z.looseObject({
		externalId: z.string().min(1),
		secretKey: z.string().min(1),
	}),
});

/** Without the role for webhooks, a person has to add it to the key. */
async function asked<T>(call: Promise<T>) {
	try {
		return await call;
	} catch (error) {
		if (error instanceof ApiError && error.status === 403)
			throw new WebhookSubscribeError(
				'missing_scope',
				undefined,
				'The HYROS API key lacks the roles to create, get and delete webhook subscriptions.',
			);
		throw error;
	}
}

/** The webhooks at an address. Each connection has an address of its own, so these are ours. */
async function at(ctx: Context, target: string) {
	const { result } = many.parse(
		await asked(request(ctx.key, 'webhooks.list', {})),
	);
	return result.filter(({ targetUrl }) => targetUrl === target);
}

async function remove(ctx: Context, externalId: string) {
	try {
		await request(ctx.key, 'webhooks.delete', { externalId });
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
		// HYROS shows the signing key only once, so an earlier webhook cannot be used again.
		const { externalId, secretKey } = one.parse(
			await asked(
				request(ctx.key, 'webhooks.create', {
					name: 'Corsair',
					targetUrl: target,
					eventTypes: events,
				}),
			),
		).result;
		// The new one works, so the old ones can go. One that stays is removed next time.
		await Promise.allSettled(old.map((row) => remove(ctx, row.externalId)));
		// The address is saved too: a new key can belong to another account.
		return { vendorId: `${externalId} ${target}`, secret: secretKey };
	},
	async unsubscribe(ctx: Context, { vendorId }: { vendorId: string }) {
		const [saved, target] = vendorId.split(' ');
		if (!saved || !target) return;
		for (const { externalId } of await at(ctx, target))
			if (externalId === saved) await remove(ctx, saved);
	},
});
