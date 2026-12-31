import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Step } from './client';
import { target as server } from './client';
import type { Route } from './transport';
import { run } from './transport';

const pal = z.object({
	pal_id: z.string().min(1),
	callback_url: z.string().nullish(),
});

function client(resolved: string, pal_id: string) {
	let gone = false;
	const ask = (method: Route['method'], args: { body?: Step[] } = {}) =>
		run(
			'webhook setup',
			{
				method,
				path: '/v2/pals/{pal_id}',
				riskLevel: method === 'GET' ? 'read' : 'destructive',
				description: 'Webhook setup',
				...(method === 'PATCH' && { body: 'json', whole: true }),
			},
			server(resolved),
			{ pal_id, ...args },
			(status, body) => {
				const { message, error, conflict } = Object(body);
				// Tavus answers 400 for a PAL that is not there.
				gone ||=
					status === 404 || /Invalid pal_id/i.test(`${message} ${error}`);
				if (gone) return { text: 'there is no such PAL' };
				return {
					text: /maker_changes/.test(String(conflict))
						? 'somebody changed this PAL in the PAL Maker and has not saved it yet. Save or drop that there first'
						: undefined,
				};
			},
		);
	return {
		gone: () => gone,
		address: async () => pal.parse(await ask('GET')).callback_url,
		async save(body: Step[]) {
			try {
				await ask('PATCH', { body });
			} catch (error) {
				// The PAL has these values already.
				if (!(error instanceof ApiError && error.status === 304)) throw error;
			}
		},
	};
}

const taken = () =>
	new WebhookSubscribeError(
		'limit',
		undefined,
		'This PAL sends its events to another address already. Take that out in Tavus first.',
	);

/** `resource` is the id of a PAL. Its conversations from now on send their events here. */
export async function subscribe(
	ctx: { key: string },
	{ target, secret, resource }: WebhookSubscribeRequest,
): Promise<WebhookSubscription> {
	if (!/^[A-Za-z0-9][A-Za-z0-9_-]{1,63}$/.test(resource))
		throw new WebhookSubscribeError(
			'not_supported',
			undefined,
			'Choose the PAL whose conversations you want to hear of, by its pal_id.',
		);
	const tavus = client(ctx.key, resource);
	const now = await tavus.address();
	// A PAL has room for one address, so somebody else's is never replaced.
	if (now && now !== target) throw taken();
	// Tavus never shows the secret, so it is set again each time.
	try {
		await tavus.save([
			// Tavus then refuses it when somebody has just put in another one.
			...(now === undefined
				? []
				: [{ op: 'test' as const, path: '/callback_url', value: now }]),
			{ op: 'add', path: '/callback_url', value: target },
			{ op: 'add', path: '/callback_secret', value: secret },
		]);
	} catch (error) {
		const then = tavus.gone()
			? undefined
			: await tavus.address().catch(() => undefined);
		if (then && then !== target) throw taken();
		throw error;
	}
	if (now === undefined) {
		// There was nothing to compare then, so this looks whether somebody else came after.
		const then = await tavus.address().catch(() => undefined);
		if (then && then !== target) throw taken();
	}
	return { vendorId: `${resource} ${target}` };
}

export async function unsubscribe(
	ctx: { key: string },
	{ vendorId }: { vendorId: string },
): Promise<void> {
	const [resource = '', target] = vendorId.split(' ');
	const tavus = client(ctx.key, resource);
	try {
		// Somebody may have put in another address since.
		if (!target || (await tavus.address()) !== target) return;
		await tavus.save([
			// Tavus then refuses it when somebody has just put in another one.
			{ op: 'test', path: '/callback_url', value: target },
			{ op: 'add', path: '/callback_url', value: null },
			{ op: 'add', path: '/callback_secret', value: null },
		]);
	} catch (error) {
		if (!tavus.gone()) throw error;
	}
}
