import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { request } from '../client';
import { inTurn } from './turns';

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
		// The oldest first, so setups that run at the same moment agree on the one to keep.
		if (page.length < PAGE) return mine.sort((a, b) => a - b);
	}
}

async function remove(ctx: Context, id: number) {
	await call(ctx, 'integrations.delete', { id }).catch(gone);
}

/** The saved id holds the address too: after a new key the organization can be another one, where the number belongs to something else. */
const pack = (id: number, target: string) => `${id} ${target}`;

/** Leaves one webhook at the address: the oldest, with these settings. Returns its id. */
async function keepOne(
	ctx: Context,
	target: string,
	settings: Record<string, string | boolean | string[]>,
) {
	const save = (id: number) =>
		call(ctx, 'integrations.update', { id, ...settings });
	let found = await at(ctx, target);
	if (found.length) await save(found[0]!);
	else {
		const { id } = row.parse(
			await call(ctx, 'integrations.create', {
				type: 'event_webhook',
				...settings,
			}),
		);
		// A setup on another server can have made one too since the look above.
		found = await at(ctx, target);
		if (!found.includes(id)) found = [...found, id].sort((a, b) => a - b);
		if (found[0] !== id) await save(found[0]!);
	}
	const [kept, ...others] = found;
	// The kept one works. One that can't be removed now is removed next time.
	await Promise.allSettled(others.map((id) => remove(ctx, id)));
	return kept!;
}

export const subscriber = (events: string[]) => ({
	subscribe: (
		ctx: Context,
		{ target, secret }: WebhookSubscribeRequest,
	): Promise<WebhookSubscription> =>
		inTurn(target, async () => ({
			// We choose the signing key, so the webhook that is there is set right again. Kisi switches one off after errors.
			vendorId: pack(
				await keepOne(ctx, target, {
					name: NAME,
					enabled: true,
					url: target,
					enabled_events: events,
					signature_key: secret,
				}),
				target,
			),
		})),
	async unsubscribe(ctx: Context, { vendorId }: { vendorId: string }) {
		const [saved, target] = vendorId.split(' ');
		if (!saved || !target) return;
		await inTurn(target, async () => {
			const found = await call(ctx, 'integrations.get', { id: saved }).catch(
				gone,
			);
			if (!found) return;
			const { id, type, url } = row.parse(found);
			// Somebody may have given it another name, so only its address counts.
			if (type === 'event_webhook' && url === target) await remove(ctx, id);
		});
	},
});
