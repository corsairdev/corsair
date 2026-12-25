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

type Webhook = z.output<(typeof outputs)['webhooks.get']>;

const armed = (webhook: Webhook, target: string) =>
	webhook.url === target &&
	webhook.is_active &&
	topics.every((topic) => webhook.topics.includes(topic));

async function find(ctx: Context, target: string) {
	for (let page = 1; ; page++) {
		const { results, next } = await call(ctx, 'webhooks.list', {
			page,
			page_size: 100,
		});
		const found = results.find((webhook) => webhook.url === target);
		if (found || !next || !results.length) return found;
	}
}

export async function subscribe(
	ctx: Context,
	{ target }: WebhookSubscribeRequest,
): Promise<WebhookSubscription> {
	const url = new URL(target);
	if (url.protocol !== 'https:' || url.username || url.password)
		throw new Error('Expected an HTTPS webhook target');
	// Lulu has no separate signing secret: it signs with the client secret of
	// the account, so Hub needs that one to check deliveries.
	const { key: secret } = z
		.object({ key: z.string().min(1) })
		.parse(JSON.parse(ctx.key));
	// Lulu keeps one webhook per URL, so one with this URL is ours from an earlier try.
	const existing = await find(ctx, target);
	const saved = !existing
		? await call(ctx, 'webhooks.create', { topics, url: target })
		: armed(existing, target)
			? existing
			: await call(ctx, 'webhooks.update', {
					id: existing.id,
					topics,
					url: target,
					is_active: true,
				});
	if (!armed(saved, target))
		throw new Error(
			'Lulu did not switch the webhook on. Check webhooks before retrying.',
		);
	return { vendorId: saved.id, secret };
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
