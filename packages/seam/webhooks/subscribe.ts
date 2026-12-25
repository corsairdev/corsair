import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { request } from '../client';
import { inTurn } from './turns';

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

type Hook = z.output<typeof hook>;

/** The webhooks at an address. Each connection has an address of its own, so these are ours. */
async function at(ctx: Context, target: string) {
	const { webhooks } = many.parse(await request(ctx.key, 'webhooks.list', {}));
	return webhooks.filter(({ url }) => url === target);
}

/** The one to keep. Seam makes the secret, so it has to show it. Setups that run at the same moment agree on it, whatever the order of the list. */
const best = (hooks: Hook[]) =>
	hooks
		.filter(({ secret }) => secret)
		.sort((a, b) => (a.webhook_id < b.webhook_id ? -1 : 1))[0];

async function remove(ctx: Context, webhook_id: string) {
	try {
		done.parse(await request(ctx.key, 'webhooks.delete', { webhook_id }));
	} catch (error) {
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	}
}

/** The saved id holds the address too: a new key can belong to another workspace. */
const pack = (id: string, target: string) => `${id} ${target}`;

/** Makes a webhook and returns it with its secret. */
async function create(ctx: Context, target: string, events: string[]) {
	const made = one.parse(
		await request(ctx.key, 'webhooks.create', {
			url: target,
			event_types: events,
		}),
	).webhook;
	if (made.secret) return made;
	// The answer to a new webhook may come without the secret.
	const shown = one.parse(
		await request(ctx.key, 'webhooks.get', { webhook_id: made.webhook_id }),
	).webhook;
	if (shown.secret) return shown;
	await remove(ctx, made.webhook_id);
	throw new Error('Seam gave no signing secret for the webhook.');
}

/** Leaves one webhook at the address, with these events. */
async function keepOne(ctx: Context, target: string, events: string[]) {
	let found = await at(ctx, target);
	let ours = best(found);
	if (!ours) {
		const made = await create(ctx, target, events);
		// A setup on another server can have made one too since the look above.
		found = await at(ctx, target);
		ours = best([
			...found.filter(({ webhook_id }) => webhook_id !== made.webhook_id),
			made,
		])!;
	}
	const { webhook_id: id, event_types } = ours;
	const had = event_types ?? [];
	if (
		had.length !== events.length ||
		!events.every((event) => had.includes(event))
	)
		done.parse(
			await request(ctx.key, 'webhooks.update', {
				webhook_id: id,
				event_types: events,
			}),
		);
	// This one works, so the others at this address can go. One that stays is removed next time.
	await Promise.allSettled(
		found
			.filter(({ webhook_id }) => webhook_id !== id)
			.map(({ webhook_id }) => remove(ctx, webhook_id)),
	);
	return { vendorId: pack(id, target), secret: ours.secret! };
}

export const subscriber = (events: string[]) => ({
	subscribe: (
		ctx: Context,
		{ target }: WebhookSubscribeRequest,
	): Promise<WebhookSubscription> =>
		inTurn(target, () => keepOne(ctx, target, events)),
	async unsubscribe(ctx: Context, { vendorId }: { vendorId: string }) {
		const [saved, target] = vendorId.split(' ');
		if (!saved || !target) return;
		await inTurn(target, async () => {
			for (const { webhook_id } of await at(ctx, target))
				if (webhook_id === saved) await remove(ctx, saved);
		});
	},
});
