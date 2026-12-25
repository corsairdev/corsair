import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { request } from '../client';

type Context = { key: string };
const NAME = 'Corsair events';
const PAGE = 250;
const row = z.looseObject({
	id: z.number(),
	type: z.string(),
	name: z.string().nullish(),
	url: z.string().nullish(),
});

// Each caller reads the reply with its own schema.
async function call(
	ctx: Context,
	id: `integrations.${'list' | 'get' | 'create' | 'update' | 'delete'}`,
	args: Parameters<typeof request>[2],
) {
	try {
		return await request(ctx.key, id, args);
	} catch (error) {
		if (error instanceof ApiError && error.status === 403)
			throw new WebhookSubscribeError(
				'needs_admin',
				'an API key of an organization owner or administrator',
			);
		throw error;
	}
}

// Whatever the request was refused with.
function gone(error: unknown) {
	if (error instanceof ApiError && error.status === 404) return undefined;
	throw error;
}

/** Our webhooks at an address. The list has no addresses, so each one with our name is read. */
async function at(ctx: Context, target: string) {
	const mine: number[] = [];
	for (let offset = 0; ; offset += PAGE) {
		const page = z
			.array(row)
			.parse(await call(ctx, 'integrations.list', { limit: PAGE, offset }));
		for (const { id, type, name } of page) {
			if (type !== 'event_webhook' || name !== NAME) continue;
			// One that was deleted since the list was read is gone.
			const one = await call(ctx, 'integrations.get', { id }).catch(gone);
			if (one && row.parse(one).url === target) mine.push(id);
		}
		if (page.length < PAGE) return mine;
	}
}

async function remove(ctx: Context, id: number) {
	await call(ctx, 'integrations.delete', { id }).catch(gone);
}

/** The saved id holds the address too: after a new key the organization can be another one, where the number belongs to something else. */
const pack = (id: number, target: string) => `${id} ${target}`;

export const subscriber = (events: string[]) => ({
	async subscribe(
		ctx: Context,
		{ target, secret, current }: WebhookSubscribeRequest,
	): Promise<WebhookSubscription> {
		const found = await at(ctx, target);
		const settings = {
			name: NAME,
			enabled: true,
			url: target,
			enabled_events: events,
			signature_key: secret,
		};
		const kept =
			found.find((id) => current?.vendorId === pack(id, target)) ?? found[0];
		let id = kept;
		// We choose the signing key, so the webhook that is there is set right again. Kisi switches one off after errors.
		if (kept !== undefined)
			await call(ctx, 'integrations.update', { id: kept, ...settings });
		else
			id = row.parse(
				await call(ctx, 'integrations.create', {
					type: 'event_webhook',
					...settings,
				}),
			).id;
		// This one works, so the others at this address can go. One that stays is removed next time.
		await Promise.allSettled(
			found.filter((other) => other !== id).map((other) => remove(ctx, other)),
		);
		return { vendorId: pack(id!, target) };
	},
	async unsubscribe(ctx: Context, { vendorId }: { vendorId: string }) {
		const [saved, target] = vendorId.split(' ');
		if (!saved || !target) return;
		for (const id of await at(ctx, target))
			if (String(id) === saved) await remove(ctx, id);
	},
});
