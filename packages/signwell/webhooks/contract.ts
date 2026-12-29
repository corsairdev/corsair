import type {
	PluginWebhookContract,
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { asRecord } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { makeSignwellRequest, segment } from '../client';
import type { SignwellEventType } from './events';
import { verifySignwellWebhook } from './events';

/** Where each of SignWell's event types sits in the plugin's webhook tree. */
const EVENT_PATHS: Readonly<Record<SignwellEventType, string>> = {
	document_created: 'document.created',
	document_sent: 'document.sent',
	document_viewed: 'document.viewed',
	document_in_progress: 'document.inProgress',
	document_recipients_updated: 'document.recipientsUpdated',
	document_signed: 'document.signed',
	document_completed: 'document.completed',
	document_expired: 'document.expired',
	document_declined: 'document.declined',
	document_canceled: 'document.canceled',
};

type SubscribeContext = { key: string };
type Hook = { id: string; url: string };

// unknown: whatever was posted to the address, read before it is verified.
function parse(rawBody: string): Record<string, unknown> | null {
	try {
		return asRecord(JSON.parse(rawBody)) ?? null;
	} catch {
		return null;
	}
}

// unknown: one hook of SignWell's answer, read field by field.
function hookOf(value: unknown): Hook | null {
	const record = asRecord(value);
	return typeof record?.id === 'string' &&
		typeof record.callback_url === 'string'
		? { id: record.id, url: record.callback_url }
		: null;
}

async function remove(ctx: SubscribeContext, id: string): Promise<void> {
	try {
		await makeSignwellRequest(ctx.key, {
			method: 'DELETE',
			path: `/v1/hooks/${segment(id)}`,
		});
	} catch (error) {
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	}
}

/**
 * SignWell sends every event to a webhook, and signs with the webhook's id. So the id is the secret, and the one
 * already there for this address is as good as a new one.
 */
async function subscribe(
	ctx: SubscribeContext,
	{ target, current }: WebhookSubscribeRequest,
): Promise<WebhookSubscription> {
	const hooks = await makeSignwellRequest(ctx.key, {
		method: 'GET',
		path: '/v1/hooks',
	});
	if (!Array.isArray(hooks))
		throw new Error('SignWell did not return its webhooks');
	const have = hooks.map(hookOf).find((hook) => hook?.url === target);
	const hook =
		have ??
		hookOf(
			await makeSignwellRequest(ctx.key, {
				method: 'POST',
				path: '/v1/hooks',
				body: { callback_url: target },
			}),
		);
	if (!hook) throw new Error('SignWell did not return the new webhook');
	// SignWell can't change a webhook's address, so one for an old address is replaced.
	if (current && current.vendorId !== hook.id)
		await remove(ctx, current.vendorId);
	return { vendorId: hook.id, secret: hook.id };
}

export const signwellWebhookContract = {
	verify: ({ headers, rawBody }, secret) =>
		verifySignwellWebhook({ payload: parse(rawBody), headers, rawBody }, secret)
			.valid,
	eventName: ({ rawBody }) => {
		const type = asRecord(parse(rawBody)?.event)?.type;
		return typeof type === 'string' && Object.hasOwn(EVENT_PATHS, type)
			? EVENT_PATHS[type as SignwellEventType]
			: null;
	},
	subscribe,
	unsubscribe: (ctx: SubscribeContext, { vendorId }) => remove(ctx, vendorId),
} satisfies PluginWebhookContract;
