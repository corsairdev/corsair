import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { call } from '../client';
import {
	createSubscription,
	receiverUrl,
	updateSubscription,
} from '../endpoints';
import { id } from '../endpoints/resources';
import { triggers } from './events';

const hook = z.object({
	type: z.literal('webhook'),
	id,
	attributes: z.object({
		uri: z.string(),
		secret: z.string().min(1).nullish(),
		triggers: z.array(z.string()),
		paused: z.boolean(),
	}),
});
const list = z.object({
	data: z.array(hook),
	meta: z
		.object({
			pagination: z
				.object({
					cursors: z.object({ next: z.string().nullish() }).nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
type Hook = z.infer<typeof hook>;
const campaigns = z.object({
	data: z.array(z.object({ type: z.literal('campaign'), id })),
	meta: z
		.object({
			pagination: z
				.object({
					total: z.union([z.string(), z.number()]).nullish(),
					cursors: z.object({ next: z.string().nullish() }).nullish(),
				})
				.nullish(),
		})
		.nullish(),
});

// Webhook bodies are untrusted until the event parser has checked their shape.
function read<T>(schema: z.ZodType<T>, response: unknown): T {
	const parsed = schema.safeParse(response);
	if (!parsed.success)
		throw new Error('Unexpected Patreon webhook configuration.');
	return parsed.data;
}

async function permitted<T>(scope: string, request: () => Promise<T>) {
	try {
		return await request();
	} catch (error) {
		if (error instanceof ApiError && error.status === 403)
			throw new WebhookSubscribeError('missing_scope', scope);
		throw error;
	}
}

// There is no get-by-id endpoint. Scan this client's subscriptions before creating
// one, including after a timeout when Hub didn't receive the last creation result.
async function find(key: string, { target, current }: WebhookSubscribeRequest) {
	let cursor: string | undefined;
	let previous: Hook | undefined;
	const seen = new Set<string>();
	do {
		const query = new URLSearchParams({
			'fields[webhook]': 'uri,triggers,paused,secret',
		});
		if (cursor) query.set('page[cursor]', cursor);
		const page = read(list, await call(key, 'webhooks', { query }));
		for (const item of page.data) {
			if (item.attributes.uri === target) {
				if (!current?.vendorId) return item;
				if (item.id !== current.vendorId)
					throw new Error(
						'A different Patreon webhook already uses this receiver.',
					);
			}
			if (item.id === current?.vendorId) previous = item;
		}
		cursor = page.meta?.pagination?.cursors?.next ?? undefined;
		if (cursor) {
			if (seen.has(cursor) || seen.size >= 100)
				throw new Error('Cannot finish listing Patreon webhooks.');
			seen.add(cursor);
		}
	} while (cursor);
	return previous;
}

function ready(hook: Hook, target: string) {
	const { uri, paused, triggers: subscribed } = hook.attributes;
	return (
		uri === target &&
		!paused &&
		subscribed.length === triggers.length &&
		triggers.every((event) => subscribed.includes(event))
	);
}

async function campaignId(key: string) {
	const result = await permitted('campaigns', async () =>
		read(campaigns, await call(key, 'campaigns')),
	);
	const page = result.meta?.pagination;
	const first = result.data[0];
	if (
		!first ||
		result.data.length !== 1 ||
		page?.cursors?.next ||
		Number(page?.total) > 1
	)
		throw new WebhookSubscribeError(
			'not_supported',
			undefined,
			'Automatic setup requires exactly one Patreon campaign.',
		);
	return first.id;
}

export async function subscribe(
	{ key }: { key: string },
	request: WebhookSubscribeRequest,
): Promise<WebhookSubscription> {
	const target = read(receiverUrl, request.target);
	return permitted('w:campaigns.webhook', async () => {
		const existing = await find(key, request);
		// Patreon can omit the signing secret on list responses. Unrelated
		// receivers can be ignored, but never activate a receiver we cannot verify.
		if (existing && !existing.attributes.secret && !request.current?.vendorId)
			throw new WebhookSubscribeError(
				'not_supported',
				undefined,
				'Verify the existing Patreon webhook in the creator portal before connecting. Its secret was not returned.',
			);
		let selected: Hook;
		if (!existing) {
			if (request.current?.vendorId)
				throw new Error('The Patreon webhook to renew was not found.');
			const result = await createSubscription(
				key,
				await campaignId(key),
				target,
				triggers,
			);
			selected = read(z.object({ data: hook }), result).data;
		} else if (ready(existing, target)) {
			selected = existing;
		} else {
			// PATCH can redeliver queued events. Do it only for the current ID
			// or this exact receiver URL, and only if the settings changed.
			await updateSubscription(key, existing.id, {
				uri: target,
				triggers,
				paused: false,
			});
			const updated = await find(key, request);
			if (!updated || updated.id !== existing.id)
				throw new Error('Patreon webhook update was not confirmed.');
			selected = updated;
		}
		if (!ready(selected, target))
			throw new Error(
				'Patreon did not confirm the requested webhook settings.',
			);
		if (selected.attributes.secret)
			return { vendorId: selected.id, secret: selected.attributes.secret };
		if (request.current?.vendorId === selected.id)
			return { vendorId: selected.id };
		throw new WebhookSubscribeError(
			'not_supported',
			undefined,
			'Patreon did not return the signing secret. Reconcile the webhook in the creator portal.',
		);
	});
}

export async function unsubscribe(
	{ key }: { key: string },
	{ vendorId }: { vendorId: string },
): Promise<void> {
	try {
		const result = await permitted('w:campaigns.webhook', () =>
			call(key, 'webhooks/' + read(id, vendorId), { method: 'DELETE' }),
		);
		read(z.object({ status: z.literal(204) }), result);
	} catch (error) {
		if (error instanceof ApiError && error.status === 404) return;
		throw error;
	}
}
