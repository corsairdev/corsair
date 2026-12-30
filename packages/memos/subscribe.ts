import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { server } from './client';
import type { Route } from './transport';
import { run } from './transport';

const hook = z.object({
	name: z.string().min(1),
	url: z.string(),
	signingSecretSet: z.boolean().optional(),
});
const hooks = z.object({ webhooks: z.array(hook).optional() });
const me = z.object({ user: z.object({ name: z.string().min(1) }) });
const secret = z.object({ signingSecret: z.string().min(1) });

function client(resolved: string) {
	const { baseUrl, key } = JSON.parse(resolved);
	const target = {
		base: `${server(baseUrl)}/api`,
		headers: { Authorization: `Bearer ${key}` },
		secrets: [key],
	};
	const ask = (
		method: Route['method'],
		path: string,
		args: Record<string, string> = {},
	) =>
		run(
			'webhook setup',
			{
				method,
				path,
				riskLevel: method === 'GET' ? 'read' : 'destructive',
				description: 'Webhook setup',
				...(method === 'POST' && { body: 'json' }),
			},
			target,
			args,
			() => ({}),
		);
	return {
		user: async () => me.parse(await ask('GET', '/auth/me')).user.name,
		list: async (user: string) =>
			hooks.parse(await ask('GET', '/{user}/webhooks', { user })).webhooks ??
			[],
		create: async (user: string, url: string) =>
			hook.parse(
				await ask('POST', '/{user}/webhooks', {
					user,
					url,
					displayName: 'Corsair',
				}),
			),
		secret: async (name: string) =>
			secret.parse(await ask('GET', '/{name}:getSigningSecret', { name }))
				.signingSecret,
		async remove(name: string) {
			try {
				await ask('DELETE', '/{name}', { name });
			} catch (error) {
				if (!(error instanceof ApiError && error.status === 404)) throw error;
			}
		},
	};
}

// The saved ID holds the address too, so a webhook of someone else is never touched.
const save = (name: string, target: string) => `${name} ${target}`;

/** Time for another setup at the same moment to save its webhook too. */
const SETTLE = 1500;

/**
 * Every webhook of a user gets all events about the memos of that user, so one is enough.
 * The server adds a new one at the end of the list. Two setups at the same moment both keep
 * the first, and give the same secret.
 */
export async function subscribe(
	ctx: { key: string },
	{ target, current }: WebhookSubscribeRequest,
): Promise<WebhookSubscription> {
	const memos = client(ctx.key);
	const user = await memos.user();
	const ours = async () =>
		(await memos.list(user)).filter(({ url }) => url === target);
	let there = await ours();
	if (!there.some(({ signingSecretSet }) => signingSecretSet)) {
		// Memos makes a secret of its own.
		await memos.create(user, target);
		await new Promise((done) => setTimeout(done, SETTLE));
		there = await ours();
	}
	const signed = there.filter(({ signingSecretSet }) => signingSecretSet);
	const kept =
		signed.find(({ name }) => save(name, target) === current?.vendorId) ??
		signed[0];
	if (!kept)
		throw new Error('Memos did not keep the new webhook. Set it up again.');
	for (const { name } of there)
		if (name !== kept.name) await memos.remove(name);
	// Someone may have changed the secret since, so it is read each time.
	return {
		vendorId: save(kept.name, target),
		secret: await memos.secret(kept.name),
	};
}

export async function unsubscribe(
	ctx: { key: string },
	{ vendorId }: { vendorId: string },
): Promise<void> {
	const memos = client(ctx.key);
	const all = await memos.list(await memos.user());
	const ours = all.find(({ name, url }) => save(name, url) === vendorId);
	if (ours) await memos.remove(ours.name);
}
