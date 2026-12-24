import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { send } from '../client';
import { luluEndpointOutputSchemas as outputs } from '../endpoints/types';

type Context = { key: string };
type Operation =
	| 'webhooks.list'
	| 'webhooks.create'
	| 'webhooks.update'
	| 'webhooks.delete';
const topics = ['PRINT_JOB_STATUS_CHANGED'];

async function call<K extends Operation>(
	ctx: Context,
	id: K,
	// Each route takes other fields; the client sends them as they are.
	args: Record<string, unknown> = {},
): Promise<z.output<(typeof outputs)[K]>> {
	try {
		const result = outputs[id].safeParse(await send(ctx.key, id, args));
		if (!result.success)
			throw new Error(
				'Invalid Lulu ' + id + ' response. Check webhooks before retrying.',
			);
		// The schema of this ID checked the value; indexing widened its type.
		return result.data as z.output<(typeof outputs)[K]>;
	} catch (error) {
		if (error instanceof ApiError && error.status === 403)
			throw new WebhookSubscribeError('missing_scope', 'webhooks');
		throw error;
	}
}

export async function subscribe(
	ctx: Context,
	{ target }: WebhookSubscribeRequest,
): Promise<WebhookSubscription> {
	const url = new URL(target);
	if (url.protocol !== 'https:' || url.username || url.password)
		throw new Error('Expected an HTTPS webhook target');
	// Lulu signs with the client secret of the account.
	const { key: secret } = z
		.object({ key: z.string().min(1) })
		.parse(JSON.parse(ctx.key));
	const { results } = await call(ctx, 'webhooks.list');
	// Lulu keeps one webhook per URL, so this one is ours from an earlier try.
	const existing = results.find((webhook) => webhook.url === target);
	if (existing) {
		if (
			!existing.is_active ||
			!topics.every((topic) => existing.topics.includes(topic))
		)
			await call(ctx, 'webhooks.update', {
				id: existing.id,
				topics,
				is_active: true,
			});
		return { vendorId: existing.id, secret };
	}
	const created = await call(ctx, 'webhooks.create', { topics, url: target });
	return { vendorId: created.id, secret };
}

export async function unsubscribe(
	ctx: Context,
	{ vendorId }: { vendorId: string },
) {
	try {
		await call(ctx, 'webhooks.delete', { id: vendorId });
	} catch (error) {
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	}
}
