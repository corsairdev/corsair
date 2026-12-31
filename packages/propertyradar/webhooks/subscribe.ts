import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { request } from '../client';

type Context = { key: string };
const id = z.union([z.number(), z.string().min(1)]);
const many = z.looseObject({
	results: z.array(
		z.looseObject({
			WebhookID: id,
			HookUrl: z.string(),
			Secret: z.string().nullish(),
		}),
	),
});
const one = z.looseObject({
	results: z.array(z.looseObject({ WebhookID: id })).length(1),
});
const PAGE = 100;

/** The webhooks at an address. Each connection has an address of its own, so these are ours. */
async function at(ctx: Context, target: string) {
	const found: z.output<typeof many>['results'] = [];
	for (let Start = 0; ; Start += PAGE) {
		const { results } = many.parse(
			await request(ctx.key, 'webhooks.list', { Start, Limit: PAGE }),
		);
		found.push(...results.filter(({ HookUrl }) => HookUrl === target));
		if (results.length < PAGE) return found;
	}
}

async function remove(ctx: Context, WebhookID: string | number) {
	try {
		await request(ctx.key, 'webhooks.delete', { WebhookID });
	} catch (error) {
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	}
}

export const subscriber = {
	async subscribe(
		ctx: Context,
		{ target, secret }: WebhookSubscribeRequest,
	): Promise<WebhookSubscription> {
		const found = await at(ctx, target);
		// Automations name a webhook by its id, so one that still works is kept.
		const kept = found.find(({ Secret }) => Secret);
		const saved = kept
			? { id: kept.WebhookID, secret: kept.Secret! }
			: {
					id: one.parse(
						await request(ctx.key, 'webhooks.create', {
							HookUrl: target,
							WebhookName: 'Corsair',
							Secret: secret,
						}),
					).results[0]!.WebhookID,
					secret,
				};
		// One without a secret cannot be trusted. One that stays is removed next time.
		await Promise.allSettled(
			found
				.filter(({ Secret }) => !Secret)
				.map(({ WebhookID }) => remove(ctx, WebhookID)),
		);
		// The address is saved too: a new key can belong to another account.
		return { vendorId: `${saved.id} ${target}`, secret: saved.secret };
	},
	async unsubscribe(ctx: Context, { vendorId }: { vendorId: string }) {
		const [saved, target] = vendorId.split(' ');
		if (!saved || !target) return;
		for (const { WebhookID } of await at(ctx, target))
			if (String(WebhookID) === saved) await remove(ctx, WebhookID);
	},
};
