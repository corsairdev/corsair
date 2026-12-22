import { createHash } from 'node:crypto';
import { generateUUID } from '../core/utils';
import type { RawWebhookRequest } from '../core/webhooks';
import type { CorsairDatabase } from '../db/kysely/database';

/**
 * Remembers which accounts already handled a webhook event that several of them
 * share. When one fails, the sender delivers the event again, and only the
 * accounts that still need it should run.
 *
 * Everything here is best effort: if the database can't answer, an account may
 * handle the event twice, which is what happens without this.
 */

const EVENT_TYPE = 'corsair.webhook.handled:';
// Longer than senders keep retrying (Stripe stops after three days).
const KEEP_MS = 7 * 24 * 60 * 60 * 1000;

// Headers that hold one id per event and repeat it on every retry.
const EVENT_ID_HEADERS = [
	'webhook-id',
	'svix-id',
	'x-github-delivery',
	'x-gitlab-event-uuid',
	'x-shopify-webhook-id',
	'linear-delivery',
	'idempotency-key',
	'message-id',
];

function eventIdOf(request: RawWebhookRequest): string | undefined {
	for (const name of EVENT_ID_HEADERS) {
		const value = request.headers[name];
		if (typeof value === 'string' && value) return value;
	}
	const body = request.body as Record<string, unknown> | null;
	// Slack
	if (typeof body?.event_id === 'string' && body.event_id) return body.event_id;
	// Stripe. A plain `id` is usually the record that changed, not the event.
	if (body?.object === 'event' && typeof body.id === 'string') return body.id;
	return undefined;
}

/**
 * Names one event of one plugin, or undefined when the sender gives it no id.
 * Two different events can have the same body, so the body alone is not enough:
 * skipping a new event would lose it.
 */
export function sharedEventKey(
	pluginId: string,
	request: RawWebhookRequest,
): string | undefined {
	const id = eventIdOf(request);
	if (!id) return undefined;
	return createHash('sha256')
		.update(JSON.stringify([pluginId, id, request.body]))
		.digest('hex');
}

/** The accounts among `accountIds` that already handled this event. */
export async function accountsThatHandled(
	database: CorsairDatabase,
	key: string,
	accountIds: string[],
): Promise<Set<string>> {
	try {
		const rows = await database.db
			.selectFrom('corsair_events')
			.select('account_id')
			.where('account_id', 'in', accountIds)
			.where('event_type', '=', EVENT_TYPE + key)
			.execute();
		return new Set(rows.map((row) => row.account_id));
	} catch (error) {
		console.warn('[corsair:webhooks] Could not read handled events:', error);
		return new Set();
	}
}

/** Called when another account failed, so the sender will deliver this again. */
export async function rememberHandled(
	database: CorsairDatabase,
	key: string,
	accountIds: string[],
): Promise<void> {
	if (accountIds.length === 0) return;
	const now = new Date();
	try {
		await database.db
			.insertInto('corsair_events')
			.values(
				accountIds.map((account_id) => ({
					id: generateUUID(),
					created_at: now,
					updated_at: now,
					account_id,
					event_type: EVENT_TYPE + key,
					payload: {},
					status: 'completed' as const,
				})),
			)
			.execute();
		// Events whose sender gave up are never delivered again to clear them.
		await database.db
			.deleteFrom('corsair_events')
			.where('account_id', 'in', accountIds)
			.where('event_type', 'like', `${EVENT_TYPE}%`)
			.where('created_at', '<', new Date(now.getTime() - KEEP_MS))
			.execute();
	} catch (error) {
		console.warn('[corsair:webhooks] Could not save handled events:', error);
	}
}

/** Called once every account is done with the event. */
export async function forgetHandled(
	database: CorsairDatabase,
	key: string,
	accountIds: string[],
): Promise<void> {
	try {
		await database.db
			.deleteFrom('corsair_events')
			.where('account_id', 'in', accountIds)
			.where('event_type', '=', EVENT_TYPE + key)
			.execute();
	} catch (error) {
		console.warn('[corsair:webhooks] Could not clear handled events:', error);
	}
}
