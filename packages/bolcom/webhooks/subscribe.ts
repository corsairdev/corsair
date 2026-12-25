import { createHash } from 'node:crypto';
import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { send } from '../client';
import { bolcomEndpointOutputSchemas as outputs } from '../endpoints/types';

type Context = { key: string; _refreshAuth?: () => Promise<string> };
type Operation =
	| 'subscriptions.list'
	| 'subscriptions.create'
	| 'subscriptions.update'
	| 'subscriptions.delete'
	| 'subscriptions.getKeys'
	| 'retailers.get';
// Request records vary by operation. Parse every response before using it.
async function call<K extends Operation>(
	ctx: Context,
	id: K,
	args: Record<string, unknown> = {},
): Promise<z.output<(typeof outputs)[K]>> {
	try {
		const result = outputs[id].safeParse(
			await send(ctx.key, id, args, ctx._refreshAuth),
		);
		if (!result.success)
			throw new Error(
				'Invalid bol ' + id + ' response. Check subscriptions before retrying.',
			);
		return result.data as z.output<(typeof outputs)[K]>;
	} catch (e) {
		if (e instanceof ApiError && e.status === 403)
			throw new WebhookSubscribeError(
				'missing_scope',
				id === 'retailers.get'
					? 'retailer-info.read'
					: id === 'subscriptions.list' || id === 'subscriptions.getKeys'
						? 'subscriptions.read'
						: 'subscriptions.manage',
			);
		throw e;
	}
}
const resources = ['ORDER', 'SHIPMENT', 'PROCESS_STATUS'];
// Bind a saved handle to the exact HTTPS destination. A reused ID pointing elsewhere is never ours.
const handle = (id: string | number, url: string) =>
	String(id) + '.' + createHash('sha256').update(url).digest('hex');
export async function subscribe(
	ctx: Context,
	{ target }: WebhookSubscribeRequest,
): Promise<WebhookSubscription> {
	const url = new URL(target);
	if (url.protocol !== 'https:' || url.username || url.password)
		throw new Error('Expected an HTTPS webhook target');
	const { retailerId } = await call(ctx, 'retailers.get', {
		retailerId: 'current',
	});
	const { signatureKeys } = await call(ctx, 'subscriptions.getKeys');
	if (
		retailerId == null ||
		!signatureKeys.some((k) => k.publicKey && k.id != null && k.type === 'RSA')
	)
		throw new Error('Missing bol retailer or signature keys');
	const secret = JSON.stringify({ retailerId, signatureKeys });
	const { subscriptions } = await call(ctx, 'subscriptions.list');
	const existing = subscriptions.find(
		(s) => s.eventDestination === target && s.subscriptionType === 'WEBHOOK',
	);
	if (existing?.id != null) {
		if (
			existing.enabled === false ||
			existing.resources?.length !== resources.length ||
			!resources.every((r) => existing.resources?.includes(r))
		)
			await call(ctx, 'subscriptions.update', {
				subscriptionId: existing.id,
				body: { resources, enabled: true },
			});
		return { vendorId: handle(existing.id, target), secret };
	}
	const created = await call(ctx, 'subscriptions.create', {
		body: {
			resources,
			subscriptionType: 'WEBHOOK',
			eventDestination: target,
			enabled: true,
		},
	});
	if (created.id == null)
		throw new Error(
			'Check bol subscriptions before retrying. No ID was returned.',
		);
	return { vendorId: handle(created.id, target), secret };
}
export async function unsubscribe(
	ctx: Context,
	{ vendorId }: { vendorId: string },
) {
	const { subscriptions } = await call(ctx, 'subscriptions.list');
	const owned = subscriptions.find(
		(s) =>
			s.subscriptionType === 'WEBHOOK' &&
			s.id != null &&
			s.eventDestination &&
			handle(s.id, s.eventDestination) === vendorId,
	);
	if (owned?.id == null) return;
	try {
		await call(ctx, 'subscriptions.delete', { subscriptionId: owned.id });
	} catch (e) {
		if (!(e instanceof ApiError && e.status === 404)) throw e;
	}
}
