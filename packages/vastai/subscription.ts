import { createHmac } from 'node:crypto';
import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { call } from './client';
import type { Route } from './transport';

const ROOT = 'https://console.vast.ai/api/v0';
const route = (method: Route['method'], path: string): Route => ({
	method,
	path: `${ROOT}${path}`,
	riskLevel: method === 'GET' ? 'read' : 'destructive',
	description: 'Webhook setup',
	...(method === 'POST' || method === 'PUT' ? { body: 'json' } : {}),
});
const hook = z.object({
	id: z.number(),
	name: z.string().nullish(),
	webhook_url: z.string(),
	event_types: z.array(z.string()),
});
const hooks = z.object({ webhooks: z.array(hook) });
const types = z.object({
	notification_types: z.array(z.object({ key: z.string(), slug: z.string() })),
});
const made = z.object({
	webhook: z.object({ id: z.number(), webhook_secret: z.string().min(1) }),
});
/** The name of a webhook this setup makes. Only who holds the saved secret can write it, so nobody has it by accident. */
const named = (secret: string, target: string) =>
	`Corsair ${createHmac('sha256', secret).update(target).digest('hex').slice(0, 24)}`;
/** Vast.ai allows 4 webhooks per user. */
const MOST = 4;

async function ask(
	key: string,
	method: Route['method'],
	path: string,
	args: Record<string, string | number | string[]> = {},
) {
	try {
		return await call(key, 'webhook setup', route(method, path), args);
	} catch (error) {
		if (error instanceof ApiError && error.status === 403)
			throw new WebhookSubscribeError('missing_scope');
		throw error;
	}
}
const list = async (key: string) =>
	hooks.parse(await ask(key, 'GET', '/webhooks/')).webhooks;

/** One that is gone already is removed too. */
async function remove(key: string, id: number) {
	try {
		await ask(key, 'DELETE', '/webhooks/{id}/', { id });
	} catch (error) {
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	}
}

// The saved ID holds the address too, so a webhook of someone else is never touched.
const save = (id: number, target: string) => `${id} ${target}`;
const ours = (vendorId: string) => {
	const at = vendorId.indexOf(' ');
	return { id: Number(vendorId.slice(0, at)), target: vendorId.slice(at + 1) };
};

export async function subscribe(
	key: string,
	{ target, secret, current }: WebhookSubscribeRequest,
	slugs: readonly string[],
): Promise<WebhookSubscription> {
	// The account decides which events there are: hosts have more.
	const wanted = types
		.parse(await ask(key, 'GET', '/notification-types/'))
		.notification_types.filter(({ slug }) => slugs.includes(slug))
		.map((one) => one.key);
	if (!wanted.length) throw new WebhookSubscribeError('not_supported');
	const all = await list(key);
	const same = all.filter((one) => one.webhook_url === target);
	const kept =
		current && same.find((one) => save(one.id, target) === current.vendorId);
	if (kept) {
		if (
			kept.event_types.length !== wanted.length ||
			!wanted.every((one) => kept.event_types.includes(one))
		)
			await ask(key, 'PUT', '/webhooks/{id}/', {
				id: kept.id,
				event_types: wanted,
			});
		return { vendorId: save(kept.id, target) };
	}
	// Left by a try whose answer never came. The secret of that try is saved before the first call,
	// so the name proves whose it is. Its own secret is shown only once, so it is no use.
	const name = named(secret, target);
	const left = same.filter((one) => one.name === name);
	const foreign = same.find((one) => !left.includes(one));
	if (foreign)
		throw new WebhookSubscribeError(
			'not_supported',
			undefined,
			`Vast.ai has webhook ${foreign.id} at this address already, and this connection has no record of making it, so it was left alone. Delete it in Vast.ai, then try again.`,
		);
	if (all.length - same.length >= MOST)
		throw new WebhookSubscribeError('limit');
	for (const { id } of left) await remove(key, id);
	const { webhook } = made.parse(
		await ask(key, 'POST', '/webhooks/', {
			name,
			webhook_url: target,
			event_types: wanted,
		}),
	);
	return { vendorId: save(webhook.id, target), secret: webhook.webhook_secret };
}

export async function unsubscribe(key: string, vendorId: string) {
	const { id, target } = ours(vendorId);
	const there = (await list(key)).some(
		(one) => one.id === id && one.webhook_url === target,
	);
	if (there) await remove(key, id);
}
