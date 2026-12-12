import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { FundmomentumContext } from '../index';

const entry = z.object({
	id: z.string().min(1),
	url: z.url(),
	secret: z.string().min(1),
});
const record = z.record(z.string(), entry);
const subscription = z.object({
	subscription_id: z.string().min(1),
	secret: z.string().nullish(),
});

export async function readSubscriptions(ctx: FundmomentumContext) {
	const raw = await tryGetStoredKey(() => ctx.keys?.get_webhook_secrets?.());
	return raw ? record.parse(JSON.parse(raw)) : {};
}

export function callbackSlot(address: string, tenant: string) {
	const url = URL.parse(address);
	const hooks = url?.searchParams.getAll('hook') ?? [];
	const hook = hooks[0];
	if (
		!url ||
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		url.hash ||
		url.searchParams.getAll('tenantId').length !== 1 ||
		url.searchParams.get('tenantId') !== tenant ||
		hooks.length !== 1 ||
		!hook ||
		!/^[A-Za-z0-9_-]{1,64}$/.test(hook)
	) {
		throw new Error(
			'Use an HTTPS callback URL with tenantId for this connection and a unique hook value',
		);
	}
	return hook;
}

const pending = new Map<string, Promise<unknown>>();

export async function withSubscriptionLock<T>(
	ctx: FundmomentumContext,
	action: () => Promise<T>,
): Promise<T> {
	if (!ctx.keys?.get_dek || !ctx.keys?.set_webhook_secrets) {
		throw new Error(
			'Connect Fund Momentum to an encrypted account store before managing subscriptions',
		);
	}
	const account = await ctx.$getAccountId();
	const previous = pending.get(account);
	const running = (async () => {
		await previous?.catch(() => undefined);
		await ctx.keys.get_dek();
		return action();
	})();
	pending.set(account, running);
	try {
		return await running;
	} finally {
		if (pending.get(account) === running) pending.delete(account);
	}
}

export async function subscribe(
	ctx: FundmomentumContext,
	address: string,
	request: () => Promise<unknown>,
) {
	return withSubscriptionLock(ctx, async () => {
		const hook = callbackSlot(address, ctx.tenantId ?? 'default');
		const current = await readSubscriptions(ctx);
		const previous = Object.hasOwn(current, hook) ? current[hook] : undefined;
		if (previous && previous.url !== address)
			throw new Error('Choose a different hook value for this callback URL');
		const result = await request();
		const parsed = subscription.safeParse(result);
		if (parsed.success && parsed.data.secret) {
			const { subscription_id: id, secret } = parsed.data;
			await ctx.keys.set_webhook_secrets(
				JSON.stringify({ ...current, [hook]: { id, secret, url: address } }),
			);
		}
		return result;
	});
}

export async function unsubscribe(
	ctx: FundmomentumContext,
	target: { subscription_id?: string; url?: string },
	request: () => Promise<unknown>,
) {
	return withSubscriptionLock(ctx, async () => {
		const current = await readSubscriptions(ctx);
		const result = await request();
		const next = Object.fromEntries(
			Object.entries(current).filter(([, item]) =>
				target.subscription_id
					? item.id !== target.subscription_id
					: item.url !== target.url,
			),
		);
		await ctx.keys.set_webhook_secrets(JSON.stringify(next));
		return result;
	});
}
