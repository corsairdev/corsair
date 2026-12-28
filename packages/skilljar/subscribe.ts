import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { target as account, problem } from './client';
import type { Raw, Route } from './transport';
import { run } from './transport';

/** Skilljar signs nothing. It sends this header with each event, and the setup gives it the secret. */
export const HEADER = 'x-skilljar-secret';

const hook = z.looseObject({
	id: z.string().min(1),
	target_url: z.string(),
	active: z.boolean().nullish(),
	/** One event, or null for all of them. */
	event_type: z.string().nullish(),
	additional_headers: z
		.record(z.string(), z.string())
		.nullish()
		.catch(undefined),
});
type Hook = z.output<typeof hook>;
const PAGE = 100;

function client(resolved: string) {
	const ask = async (
		method: Route['method'],
		path: string,
		args: Record<string, Raw> = {},
	) => {
		try {
			return await run(
				'webhook setup',
				{
					method,
					path,
					riskLevel: method === 'GET' ? 'read' : 'destructive',
					description: 'Webhook setup',
					...(method === 'GET' && { query: ['page', 'page_size'] }),
					...((method === 'POST' || method === 'PATCH') && { body: 'json' }),
					...(method === 'DELETE' && { empty: true }),
				},
				account(resolved),
				args,
				problem,
			);
		} catch (error) {
			if (error instanceof ApiError && error.status === 403)
				throw new WebhookSubscribeError(
					'missing_scope',
					undefined,
					'Skilljar sets up events only with an API key that can make changes. A read-only key cannot.',
				);
			throw error;
		}
	};
	return {
		/** The webhooks at one address. Others are not looked at. */
		async at(url: string) {
			const found: Hook[] = [];
			for (let page = 1; ; page++) {
				const { results, next } = z
					.looseObject({
						results: z.array(
							z.looseObject({ target_url: z.string().nullish() }),
						),
						next: z.string().nullish(),
					})
					.parse(await ask('GET', '/webhooks', { page, page_size: PAGE }));
				for (const one of results)
					if (one.target_url === url) found.push(hook.parse(one));
				if (!next || !results.length) return found;
			}
		},
		create: async (form: Record<string, Raw>) =>
			hook.parse(await ask('POST', '/webhooks', form)),
		update: async (id: string, form: Record<string, Raw>) =>
			hook.parse(await ask('PATCH', '/webhooks/{id}', { id, ...form })),
		async remove(id: string) {
			try {
				await ask('DELETE', '/webhooks/{id}', { id });
			} catch (error) {
				if (!(error instanceof ApiError && error.status === 404)) throw error;
			}
		},
	};
}

// The saved ID holds the address too, so a webhook of someone else is never touched.
const save = (id: string, url: string) => `${id} ${url}`;

const sends = ({ additional_headers }: Hook, secret: string) =>
	Object.entries(additional_headers ?? {}).some(
		([name, value]) => name.toLowerCase() === HEADER && value === secret,
	);

/**
 * One webhook carries all events. A working one is kept, and changed only when something is not right.
 * Skilljar switches a webhook off after one refused delivery, and this switches it on again.
 */
export async function subscribe(
	ctx: { key: string },
	{ target, secret, current }: WebhookSubscribeRequest,
): Promise<WebhookSubscription> {
	const skilljar = client(ctx.key);
	const there = await skilljar.at(target);
	const kept =
		there.find(({ id }) => save(id, target) === current?.vendorId) ?? there[0];
	const form = {
		active: true,
		event_type: null,
		additional_headers: { [HEADER]: secret },
	};
	// One that stays switched off sends nothing. The next setup finds it and tries again.
	const on = ({ id, active }: Hook) => {
		if (active === false)
			throw new Error(
				'Skilljar webhook setup: the webhook could not be switched on.',
			);
		return { vendorId: save(id, target) };
	};
	if (!kept) return on(await skilljar.create({ target_url: target, ...form }));
	if (!kept.active || kept.event_type || !sends(kept, secret))
		// The others stay until this one works.
		on(await skilljar.update(kept.id, form));
	for (const { id } of there)
		if (id !== kept.id)
			// A second one only sends events twice, and the next setup tries again.
			await skilljar.remove(id).catch(() => undefined);
	return { vendorId: save(kept.id, target) };
}

export async function unsubscribe(
	ctx: { key: string },
	{ vendorId }: { vendorId: string },
): Promise<void> {
	const skilljar = client(ctx.key);
	const url = vendorId.slice(vendorId.indexOf(' ') + 1);
	for (const { id } of await skilljar.at(url)) await skilljar.remove(id);
}
