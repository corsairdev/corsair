import { createHash } from 'node:crypto';
import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { RegionContext } from '../client';
import { accountRegion, send } from '../client';
import { aikidoEndpointOutputSchemas as outputs } from '../endpoints/types';
import { events } from './events';

type Context = RegionContext & {
	key: string;
	_refreshAuth?: () => Promise<string>;
	keys?: { get_webhook_signature?: () => Promise<string | null> };
	options?: { webhookSecret?: string; authType?: string };
	hasExplicitAccount?: boolean;
};
type Id =
	| 'subscriptions.list'
	| 'subscriptions.create'
	| 'subscriptions.delete';
// The contract uses validated account credentials and only builds these three internal requests.
async function call(ctx: Context, id: Id, args: Record<string, unknown> = {}) {
	try {
		return await send(
			ctx.key,
			id,
			args,
			ctx._refreshAuth,
			await accountRegion(ctx),
			true,
		);
	} catch (error) {
		if (error instanceof ApiError && error.status === 403)
			throw new WebhookSubscribeError(
				'missing_scope',
				id === 'subscriptions.list' ? 'webhooks:read' : 'webhooks:write',
			);
		throw error;
	}
}
const list = async (ctx: Context) =>
	outputs['subscriptions.list'].parse(await call(ctx, 'subscriptions.list'));
function handle(id: string | number, target: string, event: string) {
	return (
		String(id) +
		'.' +
		createHash('sha256')
			.update(JSON.stringify([target, event]))
			.digest('hex')
	);
}
const owned = (row: Awaited<ReturnType<typeof list>>[number]) =>
	handle(row.id, row.target_url, row.event_type);
async function remove(ctx: Context, id: string | number) {
	try {
		await call(ctx, 'subscriptions.delete', { webhook_id: id });
	} catch (e) {
		if (!(e instanceof ApiError && e.status === 404)) throw e;
	}
}
export async function subscribe(
	ctx: Context,
	{ target, resource, current }: WebhookSubscribeRequest,
): Promise<WebhookSubscription> {
	const url = new URL(target);
	if (url.protocol !== 'https:' || url.username || url.password || url.hash)
		throw new Error('Expected an HTTPS callback.');
	const event = Object.entries(events).find(
		([wire, action]) => wire === resource || action === resource,
	)?.[0];
	if (!event)
		throw new WebhookSubscribeError(
			'not_supported',
			undefined,
			'Choose one supported Aikido event.',
		);
	// Aikido signs with one dashboard-generated workspace secret. Its POST API cannot install the Hub-generated secret.
	let saved: string | null | undefined;
	try {
		saved = await ctx.keys?.get_webhook_signature?.();
	} catch (e) {
		if (!(e instanceof Error && /no dek found/i.test(e.message))) throw e;
	}
	const secret =
		saved ||
		((!ctx.tenantId || ctx.tenantId === 'default') &&
		!ctx.hasExplicitAccount &&
		ctx.options?.authType === 'api_key'
			? ctx.options?.webhookSecret
			: undefined);
	if (!secret?.trim())
		throw new WebhookSubscribeError(
			'needs_admin',
			undefined,
			'Save the workspace HMAC secret as webhook_signature.',
		);
	const all = await list(ctx);
	const existing = all.find(
		(row) => row.target_url === target && row.event_type === event,
	);
	const old = all.find((row) => owned(row) === current?.vendorId);
	let vendorId: string;
	if (existing) vendorId = owned(existing);
	else {
		const result = z
			.object({ webhook_id: z.union([z.string().min(1), z.int()]) })
			.safeParse(
				await call(ctx, 'subscriptions.create', {
					body: { target_url: target, event_type: event },
				}),
			);
		if (!result.success)
			throw new Error(
				'Check Aikido webhook registrations before retrying. Missing registration ID.',
			);
		vendorId = handle(result.data.webhook_id, target, event);
	}
	if (old && owned(old) !== vendorId) await remove(ctx, old.id);
	return { vendorId, secret };
}
export async function unsubscribe(
	ctx: Context,
	{ vendorId }: { vendorId: string },
) {
	const row = (await list(ctx)).find((r) => owned(r) === vendorId);
	if (row) await remove(ctx, row.id);
}
