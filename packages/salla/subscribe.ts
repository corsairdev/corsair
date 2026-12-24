import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { send, withRenewal } from './client';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import { events } from './events';

type Context = Parameters<typeof withRenewal>[0];
const page = z.looseObject({
	data: z.array(z.looseObject({ url: z.string().nullish() })),
	pagination: z.looseObject({ totalPages: z.number().optional() }).nullish(),
});
const removeAll: Route = { ...routes['webhooks.delete'], query: ['url'] };

async function call(
	ctx: Context,
	name: string,
	route: Route,
	args: Record<string, unknown>,
) {
	try {
		return await withRenewal(ctx, 'destructive', (key) =>
			send(key, name, args, route),
		);
	} catch (error) {
		if (error instanceof ApiError && error.status === 403)
			throw new WebhookSubscribeError('missing_scope', 'webhooks.read_write');
		throw error;
	}
}

/** Whether our own address already gets events. Other webhooks are left alone. */
async function exists(ctx: Context, target: string) {
	for (let number = 1; ; number++) {
		const { data, pagination } = page.parse(
			await call(ctx, 'webhooks.list', routes['webhooks.list'], {
				page: number,
			}),
		);
		if (data.some(({ url }) => url === target)) return true;
		if (!data.length || number >= (pagination?.totalPages ?? 1)) return false;
	}
}

/**
 * Salla keeps one webhook for each event, so this makes one for every event the
 * plugin handles, all with the same address and secret. The address is unique
 * to the connection and stands for the whole set.
 */
export async function subscribe(
	ctx: Context,
	{ target, secret }: WebhookSubscribeRequest,
): Promise<WebhookSubscription> {
	// Salla doesn't say which secret an old webhook signs with, so none are kept.
	if (await exists(ctx, target)) await unsubscribe(ctx, { vendorId: target });
	const names = Object.values(events);
	// Four at a time stays under the 120 calls a minute of Salla's smallest plan.
	for (let i = 0; i < names.length; i += 4)
		await Promise.all(
			names.slice(i, i + 4).map((event) =>
				call(ctx, 'webhooks.create', routes['webhooks.create'], {
					body: {
						name: 'Corsair',
						event,
						url: target,
						version: 2,
						security_strategy: 'signature',
						secret,
					},
				}),
			),
		);
	return { vendorId: target };
}

export async function unsubscribe(
	ctx: Context,
	{ vendorId }: { vendorId: string },
): Promise<void> {
	try {
		await call(ctx, 'webhooks.delete', removeAll, { url: vendorId });
	} catch (error) {
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	}
}
