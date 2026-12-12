import { createHash, randomUUID } from 'node:crypto';
import { decryptConfig, encryptConfig } from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { FundmomentumContext } from '../index';

const entry = z.object({
	id: z.string().min(1),
	url: z.url(),
	secret: z.string().min(1),
});
const record = z.record(z.string(), entry);
// Expiry allows another registration to take over this hook. A late reply
// can still save its one-time secret until a new owner actually takes over.
const reservations = z.array(
	z.object({ hook: z.string(), owner: z.string(), expires: z.number() }),
);
type Pending = z.infer<typeof reservations>;
const subscription = z.object({
	subscription_id: z.string().min(1),
	secret: z.string().nullish(),
});
const deletion = z.object({
	deleted: z.string(),
	deleted_count: z.number().int().nonnegative(),
});
type Subscriptions = z.infer<typeof record>;

export const FUND_MOMENTUM_WEBHOOK_ACCOUNT = 'webhook_account';
const routingKey = /^[0-9a-f]{64}$/;

export function webhookAccountFrom(value: unknown) {
	return typeof value === 'string' && routingKey.test(value)
		? value
		: undefined;
}

function parseSubscriptions(raw?: string | null): Subscriptions {
	return raw ? record.parse(JSON.parse(raw)) : {};
}

export async function readSubscriptions(
	ctx: FundmomentumContext,
): Promise<Subscriptions> {
	return parseSubscriptions(
		await tryGetStoredKey(() => ctx.keys?.get_webhook_secrets?.()),
	);
}

export function callbackSlot(address: string, tenant: string) {
	let url: URL;
	try {
		url = new URL(address);
	} catch {
		throw new Error(
			'Use an HTTPS callback URL with tenantId for this connection and a unique hook value',
		);
	}
	const hooks = url.searchParams.getAll('hook');
	const hook = hooks[0];
	if (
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

async function signingAccount(ctx: FundmomentumContext) {
	if (!ctx.database || !ctx.keys?.get_dek) {
		throw new Error(
			'Connect Fund Momentum to an encrypted account store before managing subscriptions',
		);
	}
	const id = await ctx.$getAccountId();
	const database = ctx.database.db;
	const row = await database
		.selectFrom('corsair_accounts')
		.select('dek')
		.where('id', '=', id)
		.executeTakeFirst();
	if (!row?.dek)
		throw new Error(
			'Fund Momentum subscription storage needs an account encryption key',
		);
	const dek = await ctx.keys.get_dek();
	// The callback identifier only routes to the encrypted account. It does not authenticate a delivery.
	const route = createHash('sha256').update(id).digest('hex');
	return {
		route,
		async update(
			change: (current: Subscriptions, pending: Pending) => Subscriptions,
		) {
			await database.transaction().execute(async (trx) => {
				// Touch the row first, as the core account key manager does, to serialize concurrent writers.
				await trx
					.updateTable('corsair_accounts')
					.set({ updated_at: new Date() })
					.where('id', '=', id)
					.execute();
				const current = await trx
					.selectFrom('corsair_accounts')
					.select(['config', 'dek'])
					.where('id', '=', id)
					.executeTakeFirst();
				if (!current || current.dek !== row.dek) {
					throw new Error(
						'Fund Momentum account encryption changed during subscription setup',
					);
				}
				const encrypted = (
					typeof current.config === 'string'
						? JSON.parse(current.config)
						: current.config
				) as Record<string, string> | null;
				const config = encrypted ? decryptConfig(encrypted, dek) : {};
				const pending = reservations.parse(
					JSON.parse(config.webhook_pending || '[]'),
				);
				const next = change(
					parseSubscriptions(config.webhook_secrets),
					pending,
				);
				await trx
					.updateTable('corsair_accounts')
					.set({
						config: encryptConfig(
							{
								...config,
								[FUND_MOMENTUM_WEBHOOK_ACCOUNT]: route,
								webhook_secrets: JSON.stringify(next),
								webhook_pending: JSON.stringify(pending),
							},
							dek,
						),
					})
					.where('id', '=', id)
					.execute();
			});
		},
	};
}

function routingAddress(address: string, route: string): string {
	const url = new URL(address);
	const existing = url.searchParams.getAll('account');
	if (existing.length > 1 || (existing.length === 1 && existing[0] !== route)) {
		throw new Error('Use the callback URL for this Fund Momentum account');
	}
	url.searchParams.set('account', route);
	return url.href;
}

export async function subscribe(
	ctx: FundmomentumContext,
	address: string,
	request: (url: string) => Promise<unknown>,
) {
	const hook = callbackSlot(address, ctx.tenantId ?? 'default');
	const account = await signingAccount(ctx);
	const routed = routingAddress(address, account.route);
	const owner = randomUUID();
	let url = routed;
	// Reserve in the same locked account row used for the final write. No
	// transaction stays open across the provider request.
	await account.update((latest, pending) => {
		const previous = pending.findIndex((item) => item.hook === hook);
		const now = Date.now();
		if (previous >= 0) {
			if (pending[previous]!.expires > now)
				throw new Error(
					'Subscription setup is already in progress for this hook',
				);
			pending.splice(previous, 1);
		}
		const existing = Object.hasOwn(latest, hook) ? latest[hook] : undefined;
		// Support registrations stored before the routing field was added.
		if (existing && existing.url === address) url = address;
		if (existing && existing.url !== url)
			throw new Error('Choose a different hook value for this callback URL');
		pending.push({ hook, owner, expires: now + 300_000 });
		return latest;
	});
	try {
		const result = await request(url);
		const parsed = subscription.safeParse(result);
		if (!parsed.success)
			throw new Error('Fund Momentum did not confirm subscription creation');
		const { subscription_id: id, secret } = parsed.data;
		await account.update((latest, pending) => {
			const index = pending.findIndex((item) => item.owner === owner);
			if (index < 0)
				throw new Error('Fund Momentum subscription setup reservation expired');
			pending.splice(index, 1);
			const before = Object.hasOwn(latest, hook) ? latest[hook] : undefined;
			if (secret) return { ...latest, [hook]: { id, secret, url } };
			if (before?.id === id) return latest;
			throw new Error(
				'Fund Momentum already has this callback without a locally saved signing secret. Delete and recreate the subscription to receive a new signing secret.',
			);
		});
		return result;
	} catch (error) {
		try {
			await account.update((latest, pending) => {
				const index = pending.findIndex((item) => item.owner === owner);
				if (index >= 0) pending.splice(index, 1);
				return latest;
			});
		} catch {
			// An abandoned reservation can be reclaimed after expiry. Preserve
			// the provider error, including its status and Retry-After value.
		}
		throw error;
	}
}

export async function unsubscribe(
	ctx: FundmomentumContext,
	target: { subscription_id?: string; url?: string },
	request: (target: {
		subscription_id?: string;
		url?: string;
	}) => Promise<unknown>,
) {
	const account = await signingAccount(ctx);
	const current = await readSubscriptions(ctx);
	const namedUrl = target.url;
	let url: string | undefined;
	if (!target.subscription_id && namedUrl) {
		callbackSlot(namedUrl, ctx.tenantId ?? 'default');
		url =
			Object.values(current).find((item) => item.url === namedUrl)?.url ??
			routingAddress(namedUrl, account.route);
	}
	const id = target.subscription_id;
	const selected = id ?? url;
	const storedId =
		id ?? Object.values(current).find((item) => item.url === url)?.id;
	const result = await request(id ? { subscription_id: id } : { url });
	const parsed = deletion.safeParse(result);
	if (!parsed.success || !selected || parsed.data.deleted !== selected)
		throw new Error(
			'Fund Momentum did not confirm deletion for this subscription',
		);
	if (storedId) {
		await account.update((latest) =>
			Object.fromEntries(
				Object.entries(latest).filter(([, item]) => item.id !== storedId),
			),
		);
	}
	return result;
}
