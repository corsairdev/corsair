import type {
	PluginWebhookContract,
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { asRecord } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { sendRequest } from '../client';
import type { ZernioContext } from '../index';
import { verifyZernioSignature } from './index';

/** Zernio's event names, and where each one sits in the plugin's webhook tree. */
const EVENT_PATHS: Readonly<Record<string, string>> = {
	'post.scheduled': 'posts.scheduled',
	'post.pending_approval': 'posts.pendingApproval',
	'post.published': 'posts.published',
	'post.failed': 'posts.failed',
	'post.partial': 'posts.partial',
	'post.cancelled': 'posts.cancelled',
	'post.recycled': 'posts.recycled',
	'webhook.test': 'webhooks.test',
};

/** `webhook.test` isn't one to ask for: Zernio sends it to any webhook when someone presses Test. */
export const ZERNIO_SUBSCRIBED_EVENTS = Object.keys(EVENT_PATHS).filter(
	(event) => event !== 'webhook.test',
);

const SETTINGS = '/v1/webhooks/settings';

// unknown: a catch can hold anything; only an ApiError is read.
const notFound = (error: unknown) =>
	error instanceof ApiError && error.status === 404;

async function idOfUrl(
	ctx: ZernioContext,
	url: string,
): Promise<string | undefined> {
	const answer = asRecord(
		await sendRequest(ctx, 'webhookEndpoints.list', {
			method: 'GET',
			url: SETTINGS,
		}),
	);
	if (!Array.isArray(answer?.webhooks))
		throw new Error('Zernio did not return its webhooks');
	const id = answer.webhooks
		.map(asRecord)
		.find((hook) => hook?.url === url)?._id;
	return typeof id === 'string' ? id : undefined;
}

async function subscribe(
	ctx: ZernioContext,
	{ target, secret, current }: WebhookSubscribeRequest,
): Promise<WebhookSubscription> {
	const settings = {
		url: target,
		secret,
		events: ZERNIO_SUBSCRIBED_EVENTS,
		isActive: true,
	};
	const write = (
		method: 'POST' | 'PUT',
		body: typeof settings & { name?: string; webhookId?: string },
	) =>
		sendRequest(
			ctx,
			method === 'POST' ? 'webhookEndpoints.create' : 'webhookEndpoints.update',
			{ method, url: SETTINGS, body, mediaType: 'application/json' },
		);

	// Zernio takes our secret, so writing all of it again also repairs a webhook someone changed or switched off.
	if (current) {
		try {
			await write('PUT', { webhookId: current.vendorId, ...settings });
			return { vendorId: current.vendorId };
		} catch (error) {
			if (!notFound(error)) throw error;
		}
	}
	const have = await idOfUrl(ctx, target);
	if (have) {
		await write('PUT', { webhookId: have, ...settings });
		return { vendorId: have };
	}
	const made = asRecord(
		asRecord(await write('POST', { name: 'Corsair', ...settings }))?.webhook,
	);
	if (typeof made?._id !== 'string')
		throw new Error('Zernio did not return the new webhook');
	return { vendorId: made._id };
}

async function unsubscribe(
	ctx: ZernioContext,
	{ vendorId }: { vendorId: string; resource: string },
): Promise<void> {
	try {
		await sendRequest(ctx, 'webhookEndpoints.delete', {
			method: 'DELETE',
			url: SETTINGS,
			query: { webhookId: vendorId },
		});
	} catch (error) {
		if (!notFound(error)) throw error;
	}
}

export const zernioWebhookContract = {
	verify: ({ headers, rawBody }, secret) =>
		verifyZernioSignature({ headers, rawBody }, secret),
	// From the signed body: the x-zernio-event header isn't covered by the signature.
	eventName: ({ rawBody }) => {
		try {
			const event = asRecord(JSON.parse(rawBody))?.event;
			return typeof event === 'string' && Object.hasOwn(EVENT_PATHS, event)
				? (EVENT_PATHS[event] ?? null)
				: null;
		} catch {
			return null;
		}
	},
	subscribe,
	unsubscribe,
} satisfies PluginWebhookContract;
