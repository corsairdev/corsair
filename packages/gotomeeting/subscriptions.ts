import { createHash } from 'node:crypto';
import type { WebhookSubscribeRequest } from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { sendAuthorized } from './client';
import { events } from './events';

type Context = {
	_refreshAuth?: () => Promise<string>;
	key: string;
	authType?: string;
	keys?: {
		get_webhook_signature?: () => Promise<string | null | undefined>;
	};
	tenantId?: string;
	hasExplicitAccount?: boolean;
	options?: { webhookSecret?: string };
};
const key = z.string().min(1);
const hook = z.object({
	product: z.string(),
	eventName: key,
	eventVersion: key,
	callbackUrl: key,
	webhookKey: key,
	state: key,
});
const sub = hook.omit({ state: true }).extend({
	userSubscriptionKey: key,
	userSubscriptionState: key,
	activationState: key,
});
const hooks = z.object({ _embedded: z.object({ webhooks: z.array(hook) }) });
const subs = z.object({
	_embedded: z.object({ userSubscriptions: z.array(sub) }),
});
const ownership = z.object({
	digest: z.string().regex(/^[a-f0-9]{64}$/),
	hooks: z.array(key),
	subs: z.array(key),
});
type Owner = z.infer<typeof ownership>;
function digest(url: string) {
	return createHash('sha256').update(new URL(url).href).digest('hex');
}
function owned(url: string, hash: string) {
	try {
		return digest(url) === hash;
	} catch {
		return false;
	}
}
async function call(
	ctx: Context,
	id: Parameters<typeof sendAuthorized>[1],
	body?: object,
) {
	try {
		return await sendAuthorized(
			ctx,
			id,
			body ? { body } : { product: 'g2w' },
			true,
		);
	} catch (e) {
		if (e instanceof ApiError && e.status === 403)
			throw new WebhookSubscribeError(
				'missing_scope',
				'collab:',
				'Grant GoTo Webinar access (collab:) and authorize the developer app for webhook administration.',
			);
		if (
			e instanceof ApiError &&
			e.status === 404 &&
			(id === 'unsubscribeUser' || id === 'deleteHooks')
		)
			return;
		throw e;
	}
}
async function getSubs(ctx: Context) {
	return subs.parse(await call(ctx, 'webinarHooks.listSubscriptions'))._embedded
		.userSubscriptions;
}
async function getHooks(ctx: Context) {
	return hooks.parse(await call(ctx, 'webinarHooks.list'))._embedded.webhooks;
}
async function remove(ctx: Context, owner: Owner) {
	// A key alone is insufficient if someone has repointed the callback.
	if (owner.subs.length) {
		const rows = await getSubs(ctx);
		const ids = rows
			.filter(
				(x) =>
					owner.subs.includes(x.userSubscriptionKey) &&
					owned(x.callbackUrl, owner.digest) &&
					x.product === 'g2w',
			)
			.map((x) => x.userSubscriptionKey);
		if (ids.length) await call(ctx, 'unsubscribeUser', ids);
	}
	if (owner.hooks.length) {
		const rows = await getHooks(ctx);
		const ids = rows
			.filter(
				(x) =>
					owner.hooks.includes(x.webhookKey) &&
					owned(x.callbackUrl, owner.digest) &&
					x.product === 'g2w',
			)
			.map((x) => x.webhookKey);
		if (ids.length) await call(ctx, 'deleteHooks', ids);
	}
}
export async function unsubscribe(
	ctx: Context,
	{ vendorId }: { vendorId: string; resource: string },
) {
	await remove(ctx, ownership.parse(JSON.parse(vendorId)));
}
export async function subscribe(
	ctx: Context,
	{ current, target, resource }: WebhookSubscribeRequest,
) {
	const url = new URL(target);
	if (url.protocol !== 'https:' || url.username || url.password || url.hash)
		throw new Error('GoTo needs an HTTPS webhook target');
	// A signing key belongs to the entire developer app. Never rotate it as
	// a side effect of connecting another organizer.
	const secret =
		(await ctx.keys?.get_webhook_signature?.()) ??
		(ctx.authType !== 'managed' &&
		ctx.tenantId === 'default' &&
		ctx.hasExplicitAccount === false
			? ctx.options?.webhookSecret
			: undefined);
	// Events are optional, and reconnecting cannot supply this key.
	if (!secret)
		throw new WebhookSubscribeError(
			'not_supported',
			undefined,
			'Save the GoTo application signing key as webhook_signature before connecting organizers.',
		);
	// The optional resource contains shared event keys, never a signing secret.
	const configured = resource.trim().startsWith('{') ? resource : undefined;
	const shared = configured
		? z.record(z.string(), key).parse(JSON.parse(configured))
		: undefined;
	const names = Object.values(events);
	if (shared && names.some((n) => !shared[n]))
		throw new WebhookSubscribeError(
			'needs_admin',
			undefined,
			'Provide a developer webhook key for each supported event.',
		);
	// The marker distinguishes our callbacks from unrelated registrations
	// on the same endpoint. It contains no account credentials.
	url.searchParams.set('corsair_g2w', digest(target).slice(0, 24));
	const callbackUrl = url.href;
	const previous = current
		? ownership.parse(JSON.parse(current.vendorId))
		: undefined;
	const owner: Owner = { digest: digest(callbackUrl), hooks: [], subs: [] };
	const created: Owner = { ...owner, hooks: [], subs: [] };
	const known = shared ? [] : await getHooks(ctx);
	const subscriptions = await getSubs(ctx);
	try {
		for (const eventName of names) {
			const matches = (h: z.infer<typeof sub> | z.infer<typeof hook>) =>
				h.product === 'g2w' &&
				h.eventName === eventName &&
				h.eventVersion === '1.0.0' &&
				owned(h.callbackUrl, owner.digest);
			let webhookKey = shared?.[eventName];
			if (!webhookKey) {
				let row =
					known.find((x) => matches(x) && x.state === 'ACTIVE') ??
					known.find(matches);
				if (!row) {
					const made = await call(ctx, 'createHooks', [
						{
							product: 'g2w',
							eventName,
							eventVersion: '1.0.0',
							callbackUrl,
						},
					]);
					row = hooks.parse(made)._embedded.webhooks.find(matches);
					if (!row)
						throw new Error('GoTo did not confirm the requested webhook.');
					created.hooks.push(row.webhookKey);
				}
				webhookKey = row.webhookKey;
				if (row.state !== 'ACTIVE')
					await call(ctx, 'activateHooks', [{ webhookKey, state: 'ACTIVE' }]);
				owner.hooks.push(webhookKey);
			}
			const existing = subscriptions.find(
				(x) => matches(x) && x.webhookKey === webhookKey,
			);
			if (existing) {
				let state = existing.activationState;
				if (existing.userSubscriptionState !== 'ACTIVE') {
					await call(ctx, 'activateUser', [
						{
							webhookKey,
							userSubscriptionKey: existing.userSubscriptionKey,
							userSubscriptionState: 'ACTIVE',
						},
					]);
					// Read it again: the shared app webhook can still be off.
					if (shared)
						state =
							(await getSubs(ctx)).find(
								(x) => x.userSubscriptionKey === existing.userSubscriptionKey,
							)?.activationState ?? '';
				}
				if (state !== 'ACTIVE' && shared)
					throw new WebhookSubscribeError(
						'needs_admin',
						undefined,
						'Activate the shared GoTo developer webhook.',
					);
				owner.subs.push(existing.userSubscriptionKey);
				continue;
			}
			const made = await call(ctx, 'subscribeUser', [
				{ webhookKey, callbackUrl, userSubscriptionState: 'ACTIVE' },
			]);
			const row = subs
				.parse(made)
				._embedded.userSubscriptions.find(
					(x) => matches(x) && x.webhookKey === webhookKey,
				);
			if (!row) throw new Error('GoTo did not confirm this user subscription.');
			created.subs.push(row.userSubscriptionKey);
			if (
				row.activationState !== 'ACTIVE' ||
				row.userSubscriptionState !== 'ACTIVE'
			)
				throw new Error('GoTo user subscription is inactive.');
			owner.subs.push(row.userSubscriptionKey);
		}
	} catch (error) {
		if (created.subs.length || created.hooks.length) await remove(ctx, created);
		throw error;
	}
	// Recover stale records left by a lost reply only after every replacement is active.
	const obsolete = {
		digest: owner.digest,
		hooks: known
			.filter(
				(x) =>
					owned(x.callbackUrl, owner.digest) &&
					!owner.hooks.includes(x.webhookKey) &&
					names.some((name) => name === x.eventName),
			)
			.map((x) => x.webhookKey),
		subs: subscriptions
			.filter(
				(x) =>
					owned(x.callbackUrl, owner.digest) &&
					!owner.subs.includes(x.userSubscriptionKey) &&
					names.some((name) => name === x.eventName),
			)
			.map((x) => x.userSubscriptionKey),
	};
	if (obsolete.hooks.length || obsolete.subs.length)
		await remove(ctx, obsolete);
	if (previous && previous.digest !== owner.digest)
		await remove(ctx, {
			digest: previous.digest,
			hooks: previous.hooks.filter((k) => !owner.hooks.includes(k)),
			subs: previous.subs.filter((k) => !owner.subs.includes(k)),
		});
	return { vendorId: JSON.stringify(owner), secret };
}
