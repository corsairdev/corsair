import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { request } from '../client';
import { niftyEndpointOutputSchemas as outputs } from '../endpoints/types';
import { inTurn } from './turns';

type Context = { key: string };
type Operation =
	| 'webhooks.list'
	| 'webhooks.create'
	| 'webhooks.update'
	| 'webhooks.delete';

async function call<K extends Operation>(
	ctx: Context,
	id: K,
	args: Parameters<typeof request>[2],
): Promise<z.output<(typeof outputs)[K]>> {
	try {
		const reply = outputs[id].safeParse(await request(ctx.key, id, args));
		if (!reply.success)
			throw new Error(
				`Nifty ${id} answered in an unknown shape. Check webhooks.list before retrying.`,
			);
		// The schema of this id checked the value; indexing widened its type.
		return reply.data as z.output<(typeof outputs)[K]>;
	} catch (error) {
		if (error instanceof ApiError && error.status === 403)
			throw new WebhookSubscribeError(
				'missing_scope',
				'webhooks:read, webhooks:write and webhooks:delete, and the role permission to manage webhooks',
			);
		throw error;
	}
}

/** The webhooks at an address. Each connection has an address of its own, so these are ours. */
async function at(ctx: Context, target: string) {
	const found: z.output<(typeof outputs)['webhooks.list']>['data'] = [];
	let cursor: string | number | null | undefined;
	do {
		const page = await call(ctx, 'webhooks.list', {
			url: target,
			limit: 200,
			...(cursor && { cursor }),
		});
		found.push(...page.data.filter(({ url }) => url === target));
		const next = page.nextCursor;
		// A cursor that does not move on would never end.
		cursor = next === cursor ? undefined : next;
	} while (cursor);
	return found;
}

async function remove(ctx: Context, id: string) {
	try {
		await call(ctx, 'webhooks.delete', { id });
	} catch (error) {
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	}
}

/** vendorId holds the address too, because deleting needs both to match: after a new sign-in the workspace can be another one. */
const pack = (id: string, target: string) => `${id} ${target}`;

/** Leaves one webhook at the address, switched on and with these events. */
async function keepOne(
	ctx: Context,
	events: string[],
	{ target, secret, current }: WebhookSubscribeRequest,
): Promise<WebhookSubscription> {
	const found = await at(ctx, target);
	// Nifty shows the secret once, so only the webhook whose secret was saved can be kept.
	const kept = secret
		? found.find(({ id }) => current?.vendorId === pack(String(id), target))
		: undefined;
	if (kept) {
		const have = Array.isArray(kept.events) ? kept.events.map(String) : [];
		if (
			kept.active !== true ||
			have.length !== events.length ||
			!events.every((event) => have.includes(event))
		)
			await call(ctx, 'webhooks.update', {
				id: kept.id,
				events,
				active: true,
			});
	}
	const made = kept
		? undefined
		: await call(ctx, 'webhooks.create', {
				name: 'Corsair',
				url: target,
				events,
			});
	if (made && !made.secret) {
		await remove(ctx, String(made.id));
		throw new Error('Nifty gave no signing secret for the webhook.');
	}
	const id = String((kept ?? made)?.id);
	// A setup on another server can have made one too since the look above.
	const now = made ? await at(ctx, target) : found;
	const before = new Set(found.map((hook) => hook.id));
	const rival = now.some(
		(hook) => !before.has(hook.id) && String(hook.id) < id,
	);
	if (made && rival) {
		// Only the setup that made the other one knows its secret, so this one gives way.
		await remove(ctx, id);
		throw new Error(
			'Another setup of this webhook ran at the same moment and made it. Try again.',
		);
	}
	// The others at this address come from tries whose secret was never saved. One that stays is removed next time.
	await Promise.allSettled(
		now
			.filter((hook) => String(hook.id) !== id)
			.map((hook) => remove(ctx, String(hook.id))),
	);
	return {
		vendorId: pack(id, target),
		...(made?.secret && { secret: String(made.secret) }),
	};
}

export const subscriber = (events: string[]) => ({
	subscribe: (
		ctx: Context,
		request: WebhookSubscribeRequest,
	): Promise<WebhookSubscription> =>
		inTurn(request.target, () => keepOne(ctx, events, request)),
	async unsubscribe(ctx: Context, { vendorId }: { vendorId: string }) {
		const [saved, target] = vendorId.split(' ');
		if (!saved || !target) return;
		await inTurn(target, async () => {
			for (const { id } of await at(ctx, target))
				if (String(id) === saved) await remove(ctx, saved);
		});
	},
});
