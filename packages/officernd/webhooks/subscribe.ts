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
const hook = z.looseObject({
	_id: z.string(),
	url: z.string(),
	eventTypes: z.array(z.string()).nullish(),
	secret: z.string().nullish(),
	isEnabled: z.boolean().nullish(),
});
type Hook = z.output<typeof hook>;
const page = z.looseObject({
	results: z.array(hook),
	cursorNext: z.string().nullish(),
});

// Each caller reads the reply with its own schema.
async function call(
	ctx: Context,
	id: `webhooks.${'list' | 'get' | 'create' | 'update' | 'delete'}`,
	args: Parameters<typeof request>[2],
) {
	try {
		return await request(ctx.key, id, args);
	} catch (error) {
		if (error instanceof ApiError && error.status === 403)
			throw new WebhookSubscribeError(
				'missing_scope',
				'flex.settings.webhooks.read, .create, .update and .delete',
			);
		throw error;
	}
}

/** The webhooks at an address. Each connection has an address of its own, so these are ours. */
async function at(ctx: Context, target: string) {
	const found: Hook[] = [];
	let cursorNext: string | null | undefined;
	do {
		const { results, cursorNext: next } = page.parse(
			await call(ctx, 'webhooks.list', {
				limit: 50,
				...(cursorNext && { cursorNext }),
			}),
		);
		found.push(...results.filter(({ url }) => url === target));
		// A cursor that does not move on would never end.
		cursorNext = next === cursorNext ? undefined : next;
	} while (cursorNext);
	return found;
}

async function remove(ctx: Context, webhookId: string) {
	try {
		await call(ctx, 'webhooks.delete', { webhookId });
	} catch (error) {
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	}
}

/** The saved id holds the address too: after new credentials the organization can be another one. */
const pack = (id: string, target: string) => `${id} ${target}`;

/** The one to keep: OfficeRnD makes the secret and shows it again, so one with the right events can stay. Setups that run at the same moment agree on it, whatever the order of the list. */
const best = (hooks: Hook[], events: string[]) =>
	hooks
		.filter(
			({ eventTypes, secret }) =>
				secret &&
				eventTypes?.length === events.length &&
				events.every((event) => eventTypes.includes(event)),
		)
		.sort((a, b) => (a._id < b._id ? -1 : 1))[0];

/** Makes a webhook and returns it with its secret. */
async function create(ctx: Context, target: string, eventTypes: string[]) {
	const made = hook.parse(
		await call(ctx, 'webhooks.create', {
			url: target,
			eventTypes,
			description: 'Corsair events',
			isEnabled: true,
		}),
	);
	if (made.secret) return made;
	// The answer to a new webhook may come without the secret.
	const shown = hook.parse(
		await call(ctx, 'webhooks.get', { webhookId: made._id }),
	);
	if (shown.secret) return shown;
	await remove(ctx, made._id);
	throw new Error('OfficeRnD Flex gave no signing secret for the webhook.');
}

/** Leaves one webhook at the address, switched on and with these events. */
async function keepOne(ctx: Context, target: string, events: string[]) {
	let found = await at(ctx, target);
	let ours = best(found, events);
	if (!ours) {
		const made = await create(ctx, target, events);
		// A setup on another server can have made one too since the look above.
		found = await at(ctx, target);
		const others = found.filter(({ _id }) => _id !== made._id);
		ours = best([...others, { ...made, eventTypes: events }], events)!;
	}
	const { _id: id, secret, isEnabled } = ours;
	if (isEnabled === false)
		await call(ctx, 'webhooks.update', { webhookId: id, isEnabled: true });
	// This one works, so the others at this address can go. One that stays is removed next time.
	await Promise.allSettled(
		found.filter(({ _id }) => _id !== id).map(({ _id }) => remove(ctx, _id)),
	);
	return { vendorId: pack(id, target), secret: secret! };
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
			for (const { _id } of await at(ctx, target))
				if (_id === saved) await remove(ctx, saved);
		});
	},
});
