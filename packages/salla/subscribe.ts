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
	data: z.array(
		z.looseObject({
			id: z.union([z.number(), z.string()]),
			url: z.string().nullish(),
			event: z.string().nullish(),
		}),
	),
	pagination: z
		.looseObject({
			totalPages: z.union([z.number(), z.string()]).nullish(),
			links: z
				.looseObject({ next: z.string().nullish() })
				.nullish()
				.catch(null),
		})
		.nullish(),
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

/** The webhooks at our own address. Others are left alone. */
async function ours(ctx: Context, target: string) {
	const found: z.output<typeof page>['data'] = [];
	for (let number = 1; ; number++) {
		const { data, pagination } = page.parse(
			await call(ctx, 'webhooks.list', routes['webhooks.list'], {
				page: number,
			}),
		);
		found.push(...data.filter(({ url }) => url === target));
		const more = pagination?.totalPages
			? number < Number(pagination.totalPages)
			: Boolean(pagination?.links?.next);
		if (!data.length || !more) return found;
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
	const signing = { security_strategy: 'signature', secret };
	const have = await ours(ctx, target);
	const names = new Set(have.map(({ event }) => event));
	// Salla doesn't say which secret a webhook signs with, so each one gets this one.
	const steps = [
		...have.map(
			({ id }) =>
				() =>
					call(ctx, 'webhooks.update', routes['webhooks.update'], {
						id,
						body: { url: target, ...signing },
					}),
		),
		...Object.values(events)
			.filter((event) => !names.has(event))
			.map(
				(event) => () =>
					call(ctx, 'webhooks.create', routes['webhooks.create'], {
						body: {
							name: 'Corsair',
							event,
							url: target,
							version: 2,
							...signing,
						},
					}),
			),
	];
	// Four at a time stays under the 120 calls a minute of Salla's smallest plan.
	for (let i = 0; i < steps.length; i += 4) {
		const done = await Promise.allSettled(
			steps.slice(i, i + 4).map((step) => step()),
		);
		// Nothing is still on its way when this fails and Hub tries again.
		for (const one of done) if (one.status === 'rejected') throw one.reason;
	}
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
