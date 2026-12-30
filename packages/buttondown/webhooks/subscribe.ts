import type { WebhookSubscribeRequest } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { send } from '../client';
import { events } from './index';

const record = z.object({ id: z.string().min(1), url: z.string() });
const pageSchema = z.object({
	results: z.array(record),
	next: z.string().nullish(),
});
type Context = { key: string };
// JavaScript can throw arbitrary values. Only narrow recognized errors before reading their fields.
const missing = (e: unknown) => e instanceof ApiError && e.status === 404;
export async function subscribe(
	ctx: Context,
	request: WebhookSubscribeRequest,
) {
	const { target, secret, current } = request;
	const u = new URL(target);
	if (
		u.protocol !== 'https:' ||
		u.hash ||
		u.username ||
		u.password ||
		!secret.trim() ||
		secret.length > 255
	)
		throw new Error('Invalid Buttondown receiver configuration');
	const body = {
		url: target,
		signing_key: secret,
		status: 'enabled',
		event_types: Object.keys(events),
	};
	// Only a stored receiver ID authorizes rotation. A URL match alone may
	// belong to a separately managed webhook on the same newsletter.
	let id = current?.vendorId;
	if (id) {
		try {
			const found = record.safeParse(
				await send(ctx.key, 'webhooks.get', { id }),
			);
			if (!found.success || found.data.id !== id || found.data.url !== target)
				throw new Error('Buttondown receiver mismatch');
		} catch (e) {
			if (!missing(e)) throw e;
			id = undefined;
		}
	}
	if (!id) {
		for (let page = 1; page <= 100; page++) {
			const result = pageSchema.safeParse(
				await send(ctx.key, 'webhooks.list', { page }),
			);
			if (!result.success)
				throw new Error('Invalid Buttondown webhook listing');
			if (result.data.results.some((x) => x.url === target))
				throw new Error(
					'An existing Buttondown receiver uses this URL. Verify ownership before registering.',
				);
			if (!result.data.next) break;
			if (page === 100)
				throw new Error('Incomplete Buttondown webhook listing');
		}
	}
	const reply = record.safeParse(
		id
			? await send(ctx.key, 'subscription.update', { id, body })
			: await send(ctx.key, 'subscription.create', { body }),
	);
	if (
		!reply.success ||
		reply.data.url !== target ||
		(id && reply.data.id !== id)
	)
		throw new Error('Check the Buttondown receiver before retrying.');
	return { vendorId: reply.data.id };
}
export async function unsubscribe(
	ctx: Context,
	{ vendorId }: { vendorId: string },
) {
	try {
		if ((await send(ctx.key, 'webhooks.remove', { id: vendorId })) !== null)
			throw new Error('Check webhook removal before retrying.');
	} catch (e) {
		if (!missing(e)) throw e;
	}
}
