import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { target as account } from './client';
import type { Raw, Route } from './transport';
import { run } from './transport';

const hook = z.object({
	id: z.string().min(1),
	url: z.string(),
	eventTypes: z.array(z.string()),
	// The SDK takes a missing value for true.
	active: z.boolean().default(true),
	signingSecret: z.string().min(1),
});

function client(resolved: string) {
	const ask = (
		method: Route['method'],
		path: string,
		args: Record<string, Raw> = {},
	) =>
		run(
			'webhook setup',
			{
				method,
				path,
				riskLevel: method === 'GET' ? 'read' : 'destructive',
				description: 'Webhook setup',
				...('eventTypes' in args && { body: 'json' }),
				...((method === 'DELETE' || path.endsWith('/activate')) && {
					empty: true,
				}),
			},
			account(resolved),
			args,
			() => ({}),
		);
	return {
		/** The webhooks at one address. Others are not looked at. */
		async at(url: string) {
			const { data } = z
				.object({ data: z.array(z.looseObject({ url: z.string() })) })
				.parse(await ask('GET', '/webhooks'));
			return data
				.filter((one) => one.url === url)
				.map((one) => hook.parse(one));
		},
		create: async (url: string, eventTypes: string[]) =>
			hook.parse(await ask('POST', '/webhooks', { url, eventTypes })),
		update: (id: string, eventTypes: string[]) =>
			ask('PATCH', '/webhooks/{id}', { id, eventTypes }),
		activate: (id: string) => ask('PATCH', '/webhooks/{id}/activate', { id }),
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

/** Time for another setup at the same moment to save its webhook too. */
const SETTLE = 1500;

/**
 * One webhook carries all events. A working one is kept, and only what it lacks is changed.
 * PushPress makes the signing secret.
 */
export async function subscribe(
	ctx: { key: string },
	{ target, current }: WebhookSubscribeRequest,
	events: string[],
): Promise<WebhookSubscription> {
	const pushpress = client(ctx.key);
	let there = await pushpress.at(target);
	if (!there.length) {
		const made = await pushpress.create(target, events);
		await new Promise((done) => setTimeout(done, SETTLE));
		there = await pushpress.at(target);
		if (!there.some(({ id }) => id === made.id)) there.push(made);
	}
	// Two setups at the same moment see the same webhooks, so both keep the same one.
	there.sort((a, b) => (a.id < b.id ? -1 : 1));
	const kept =
		there.find(({ id }) => save(id, target) === current?.vendorId) ?? there[0]!;
	if (events.some((event) => !kept.eventTypes.includes(event)))
		await pushpress.update(kept.id, events);
	if (!kept.active) await pushpress.activate(kept.id);
	for (const { id } of there)
		if (id !== kept.id)
			// A second one only sends events twice, and the next setup tries again.
			await pushpress.remove(id).catch(() => undefined);
	return { vendorId: save(kept.id, target), secret: kept.signingSecret };
}

export async function unsubscribe(
	ctx: { key: string },
	{ vendorId }: { vendorId: string },
): Promise<void> {
	const pushpress = client(ctx.key);
	const url = vendorId.slice(vendorId.indexOf(' ') + 1);
	for (const { id } of await pushpress.at(url)) await pushpress.remove(id);
}
