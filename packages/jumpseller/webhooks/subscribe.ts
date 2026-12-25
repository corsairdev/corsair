import { randomBytes } from 'node:crypto';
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
	hook: z.looseObject({
		id: z.union([z.number(), z.string()]),
		event: z.string(),
		url: z.string(),
	}),
});
const store = z.looseObject({
	store: z.looseObject({ hooks_token: z.string().nullish() }),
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
				`Jumpseller ${id} answered in an unknown shape. Check webhooks.list before retrying.`,
			);
		return reply.data;
	} catch (error) {
		if (error instanceof ApiError && error.status === 403)
			throw new WebhookSubscribeError(
				'missing_scope',
				'read_store, read_hooks and write_hooks for an app, or the permissions Hooks and Settings for an account',
			);
		throw error;
	}
}

/** The webhooks at an address. Each connection has an address of its own, so these are ours. */
const at = async (ctx: Context, target: string) =>
	(await call(ctx, 'webhooks.list', {}, z.array(hook)))
		.map((row) => row.hook)
		.filter(({ url }) => url === target);

async function remove(ctx: Context, id: string | number) {
	try {
		await call(ctx, 'webhooks.delete', { id }, z.json());
	} catch (error) {
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	}
}

/**
 * Deliveries are signed with the token of the store, except for OAuth apps made after 14 December 2026.
 * Those cannot read that token, and sign with one we choose.
 */
async function signingToken(
	ctx: Context,
	{ secret, current }: WebhookSubscribeRequest,
) {
	const { store: info } = await call(
		ctx,
		'store.getInfo',
		{ fields: 'code,hooks_token' },
		store,
	);
	const shared = info.hooks_token;
	// A masked token could never match a signature.
	if (shared && !shared.includes('*')) return { secret: shared };
	// With a login, the token of the store always signs. Without it every event would be refused later.
	if (!('token' in JSON.parse(ctx.key)))
		throw new WebhookSubscribeError(
			'missing_scope',
			'the permission Settings, to read the signing token of the store',
		);
	const token =
		current && /^[0-9a-f]{32}$/.test(secret)
			? secret
			: randomBytes(16).toString('hex');
	return { secret: token, token };
}

export const subscriber = (events: readonly string[]) => ({
	async subscribe(
		ctx: Context,
		wanted: WebhookSubscribeRequest,
	): Promise<WebhookSubscription> {
		const { target } = wanted;
		const { secret, token } = await signingToken(ctx, wanted);
		const found = await at(ctx, target);
		const kept = new Set<string | number>();
		const made: (string | number)[] = [];
		// Jumpseller has one webhook for each event, and pauses one whose address failed too often.
		try {
			for (const event of events) {
				const have = found.find((one) => one.event === event);
				const fields = { event, url: target, ...(token && { token }) };
				if (have) {
					kept.add(have.id);
					await call(
						ctx,
						'webhooks.update',
						{ id: have.id, ...fields, enabled: true },
						hook,
					);
				} else {
					const { hook: added } = await call(
						ctx,
						'webhooks.create',
						{ name: 'Corsair', ...fields },
						hook,
					);
					made.push(added.id);
				}
			}
		} catch (error) {
			// Nobody has the signing key of a setup that broke off, so what it made goes again.
			if (!wanted.current)
				await Promise.allSettled(made.map((id) => remove(ctx, id)));
			throw error;
		}
		// A second one for the same event delivers it twice. The setup works by now, so one that cannot be removed waits for the next setup.
		for (const { id } of found)
			if (!kept.has(id)) await remove(ctx, id).catch(() => undefined);
		return { vendorId: target, secret };
	},
	async unsubscribe(ctx: Context, { vendorId }: { vendorId: string }) {
		for (const { id } of await at(ctx, vendorId)) await remove(ctx, id);
	},
});
