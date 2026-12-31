import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { request } from '../client';

type Context = { key: string };
/** What Kiwify calls the events the plugin handles. An abandoned cart cannot be told from other calls, so it is left out. */
export const triggers = [
	'boleto_gerado',
	'pix_gerado',
	'compra_recusada',
	'compra_aprovada',
	'compra_reembolsada',
	'chargeback',
	'subscription_canceled',
	'subscription_late',
	'subscription_renewed',
	'subscription_trial_started',
	'subscription_trial_canceled',
	'subscription_plan_changed',
];
const row = z.looseObject({ id: z.string().min(1), url: z.string().nullish() });
const page = z.looseObject({ data: z.array(row) });

/** Without the permission for webhooks, a person has to make a key that has it. */
async function asked<T>(call: Promise<T>) {
	try {
		return await call;
	} catch (error) {
		// Only the request itself can say this. A sign-in or a firewall that turns the plugin away is tried again later.
		if (
			error instanceof ApiError &&
			error.message.includes('lacks the permission')
		)
			throw new WebhookSubscribeError(
				'missing_scope',
				'webhooks',
				'The Kiwify API key lacks the webhooks permission.',
			);
		throw error;
	}
}

/** The webhooks at an address. Each connection has an address of its own, so these are ours. */
async function at(ctx: Context, target: string) {
	const seen = new Map<string, z.output<typeof row>['url']>();
	// Kiwify does not say how many fit on a page, so only a page with nothing new is the end.
	for (let number = 1; number <= 40; number++) {
		const { data } = page.parse(
			await asked(
				request(ctx.key, 'webhooks.list', {
					page_number: number,
					page_size: 50,
				}),
			),
		);
		const fresh = data.filter(({ id }) => !seen.has(id));
		if (!fresh.length)
			return [...seen].filter(([, url]) => url === target).map(([id]) => id);
		for (const { id, url } of fresh) seen.set(id, url);
	}
	// "Not found" would be a guess here, and a webhook of ours could go on sending.
	throw new Error(
		'Kiwify webhooks.list: there are too many webhooks to find the one at our address.',
	);
}

async function remove(ctx: Context, id: string) {
	try {
		await request(ctx.key, 'webhooks.delete', { id });
	} catch (error) {
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	}
}

export const subscriber = {
	async subscribe(
		ctx: Context,
		{ target, secret }: WebhookSubscribeRequest,
	): Promise<WebhookSubscription> {
		const [old, ...more] = await at(ctx, target);
		const wanted = {
			name: 'Corsair',
			url: target,
			products: 'all',
			triggers,
			token: secret,
		};
		// One that is there already gets the new secret, so no event is missed or sent twice.
		const { id } = row.parse(
			await asked(
				old
					? request(ctx.key, 'webhooks.update', { id: old, ...wanted })
					: request(ctx.key, 'webhooks.create', wanted),
			),
		);
		// Copies left by an earlier try. One that stays is removed next time.
		await Promise.allSettled(more.map((copy) => remove(ctx, copy)));
		// The address is saved too: a new key can belong to another account.
		return { vendorId: `${id} ${target}` };
	},
	async unsubscribe(ctx: Context, { vendorId }: { vendorId: string }) {
		const target = vendorId.split(' ')[1];
		if (!target) return;
		// Every webhook at our address goes, also one that an earlier setup could not remove.
		const done = await Promise.allSettled(
			(await at(ctx, target)).map((id) => remove(ctx, id)),
		);
		const failed = done.find((one) => one.status === 'rejected');
		if (failed) throw failed.reason;
		// An answer can be a message that does not say what happened, so the list decides.
		if (done.length && (await at(ctx, target)).length)
			throw new Error(
				'Kiwify still lists the webhook at our address after the deletion, so it can go on sending.',
			);
	},
};
