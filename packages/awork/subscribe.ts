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

/** awork signs nothing. It sends this header with each event, and the setup gives it the secret. */
export const HEADER = 'x-awork-secret';

const hook = z.looseObject({
	id: z.string().min(1),
	name: z.string().nullish(),
	uri: z.string(),
	/** Names with commas between them. */
	events: z.string(),
	isActive: z.boolean(),
	onlyTriggerForMainEntityChanges: z.boolean().nullish(),
	authenticationType: z.string().nullish(),
	authentication: z.string().nullish(),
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
					...(method === 'GET' && { query: ['page', 'pageSize'] }),
					...('uri' in args && { body: 'json' }),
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
					'workspace:write',
					'awork lets only admins set up events, with a key or sign-in that has write access to Workspace settings.',
				);
			throw error;
		}
	};
	return {
		/** The webhooks at one address. Others are not looked at. */
		async at(url: string) {
			const found: Hook[] = [];
			for (let page = 1; ; page++) {
				const some = z
					.array(z.looseObject({ uri: z.string().nullish() }))
					.parse(await ask('GET', '/webhooks', { page, pageSize: PAGE }));
				for (const one of some)
					if (one.uri === url) found.push(hook.parse(one));
				if (some.length < PAGE) return found;
			}
		},
		/** What this workspace can send. Its product decides about some of them. */
		offered: async () =>
			new Set(
				z.array(z.string()).parse(await ask('GET', '/webhooks/eventtypes')),
			),
		create: async (form: Record<string, Raw>) =>
			hook.parse(await ask('POST', '/webhooks', form)),
		update: async (id: string, form: Record<string, Raw>) =>
			// awork's description doesn't promise the ID in this reply.
			hook.parse({
				id,
				...Object(await ask('PUT', '/webhooks/{id}', { id, ...form })),
			}),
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
const names = (text: string) =>
	text
		.split(',')
		.map((name) => name.trim())
		.sort()
		.join();

/** One webhook carries all events. A working one is kept, and changed only when something is not right. */
export async function subscribe(
	ctx: { key: string },
	{ target, secret, current }: WebhookSubscribeRequest,
	wanted: string[],
): Promise<WebhookSubscription> {
	const awork = client(ctx.key);
	const [there, offered] = [await awork.at(target), await awork.offered()];
	const events = wanted.filter((event) => offered.has(event)).join();
	if (!events)
		throw new WebhookSubscribeError(
			'not_supported',
			undefined,
			'This awork workspace offers none of the events.',
		);
	const kept =
		there.find(({ id }) => save(id, target) === current?.vendorId) ?? there[0];
	const form = {
		name: kept?.name || 'Corsair',
		uri: target,
		events,
		isActive: true,
		onlyTriggerForMainEntityChanges:
			kept?.onlyTriggerForMainEntityChanges ?? false,
		authenticationType: 'header',
		authentication: `${HEADER}=${secret}`,
	};
	// One that stays switched off sends nothing. The next setup finds it and tries again.
	const on = ({ id, isActive }: { id: string; isActive: boolean }) => {
		if (!isActive)
			throw new Error(
				'awork webhook setup: the webhook could not be switched on.',
			);
		return { vendorId: save(id, target) };
	};
	if (!kept) return on(await awork.create(form));
	if (
		!kept.isActive ||
		kept.authenticationType !== form.authenticationType ||
		kept.authentication !== form.authentication ||
		names(kept.events) !== names(events)
	)
		// The others stay until this one works.
		on(await awork.update(kept.id, form));
	for (const { id } of there)
		if (id !== kept.id)
			// A second one only sends events twice, and the next setup tries again.
			await awork.remove(id).catch(() => undefined);
	return { vendorId: save(kept.id, target) };
}

export async function unsubscribe(
	ctx: { key: string },
	{ vendorId }: { vendorId: string },
): Promise<void> {
	const awork = client(ctx.key);
	const url = vendorId.slice(vendorId.indexOf(' ') + 1);
	for (const { id } of await awork.at(url)) await awork.remove(id);
}
