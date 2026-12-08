import type { KeyObject } from 'node:crypto';
import { createPublicKey, verify } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { KickContext } from '../index';

const payloadSchema = z.looseObject({
	broadcaster: z.looseObject({ user_id: z.number().int().positive() }),
});
type Event = z.infer<typeof payloadSchema>;

const eventTypes = {
	chatMessage: 'chat.message.sent',
	channelFollowed: 'channel.followed',
	subscriptionRenewed: 'channel.subscription.renewal',
	subscriptionGifted: 'channel.subscription.gifts',
	subscriptionCreated: 'channel.subscription.new',
	rewardRedeemed: 'channel.reward.redemption.updated',
	livestreamStatusUpdated: 'livestream.status.updated',
	livestreamMetadataUpdated: 'livestream.metadata.updated',
	moderationBanned: 'moderation.banned',
	kicksGifted: 'kicks.gifted',
} as const;
const knownEvents = new Set<string>(Object.values(eventTypes));

function header(headers: RawWebhookRequest['headers'], name: string) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = entries.length === 1 ? entries[0]?.[1] : undefined;
	return typeof value === 'string'
		? value
		: Array.isArray(value) && value.length === 1
			? value[0]
			: undefined;
}

export function matchKickWebhook(request: RawWebhookRequest) {
	return (
		header(request.headers, 'kick-event-version') === '1' &&
		knownEvents.has(header(request.headers, 'kick-event-type') ?? '')
	);
}

function link(id: number): WebhookTenantMatch {
	return { linkType: 'kick_broadcaster_id', externalId: String(id) };
}

export function matchKickTenant(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	if (!matchKickWebhook(request)) return null;
	const event = payloadSchema.safeParse(request.body).data;
	return event ? link(event.broadcaster.user_id) : null;
}

export async function resolveKickOAuthTenant(tokens: {
	access_token?: string;
}) {
	if (!tokens.access_token) return null;
	const response = await fetch('https://api.kick.com/public/v1/users', {
		headers: { Authorization: `Bearer ${tokens.access_token}` },
		redirect: 'error',
		signal: AbortSignal.timeout(15_000),
	});
	if (!response.ok) return null;
	const users = z.object({
		data: z.array(z.object({ user_id: z.number().int().positive() })),
	});
	const account = users.safeParse(await response.json()).data?.data[0];
	return account ? link(account.user_id) : null;
}

let publicKey: Promise<KeyObject> | undefined;
let keyExpiresAt = 0;

function kickPublicKey() {
	if (publicKey && keyExpiresAt > Date.now()) return publicKey;
	keyExpiresAt = Date.now() + 300_000;
	const pending = fetch('https://api.kick.com/public/v1/public-key', {
		redirect: 'error',
		signal: AbortSignal.timeout(15_000),
	}).then(async (response) => {
		if (!response.ok) throw new Error('Kick public key is unavailable');
		const key = z.object({ data: z.object({ public_key: z.string().min(1) }) });
		return createPublicKey(key.parse(await response.json()).data.public_key);
	});
	publicKey = pending;
	void pending.catch(() => {
		if (publicKey === pending) publicKey = undefined;
	});
	return pending;
}

function eventHandler(
	eventType: string,
): CorsairWebhook<KickContext, Event, Event> {
	return {
		match: (request) =>
			matchKickWebhook(request) &&
			header(request.headers, 'kick-event-type') === eventType,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true) {
				const id = header(request.headers, 'kick-event-message-id');
				const timestamp = header(
					request.headers,
					'kick-event-message-timestamp',
				);
				const signature = header(request.headers, 'kick-event-signature');
				if (!id || !timestamp || !signature || request.rawBody === undefined) {
					return {
						success: false,
						statusCode: 401,
						error: 'Missing Kick signature headers or raw body',
					};
				}
				let valid: boolean;
				try {
					valid = verify(
						'RSA-SHA256',
						Buffer.from(`${id}.${timestamp}.${request.rawBody}`),
						await kickPublicKey(),
						Buffer.from(signature, 'base64'),
					);
				} catch {
					return {
						success: false,
						statusCode: 503,
						error: 'Kick verification key is unavailable',
					};
				}
				if (!valid)
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Kick signature',
					};
			}
			const parsed = payloadSchema.safeParse(request.payload);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Kick event payload',
				};
			const getter = ctx.keys?.get_kick_broadcaster_id;
			const stored = getter ? await tryGetStoredKey(getter) : undefined;
			if (stored && stored !== String(parsed.data.broadcaster.user_id)) {
				return {
					success: false,
					statusCode: 403,
					error: 'Kick event belongs to a different broadcaster',
				};
			}
			return { success: true, statusCode: 200, data: parsed.data };
		},
	};
}

type EventName = keyof typeof eventTypes;
export const kickWebhooksNested = {
	events: Object.fromEntries(
		Object.entries(eventTypes).map(([name, event]) => [
			name,
			eventHandler(event),
		]),
	) as Record<EventName, CorsairWebhook<KickContext, Event, Event>>,
};
export const kickWebhookSchemas = Object.fromEntries(
	Object.entries(eventTypes).map(([name, event]) => [
		`events.${name}`,
		{
			description: `Receives the Kick ${event} event.`,
			payload: payloadSchema,
			response: payloadSchema,
		},
	]),
);
