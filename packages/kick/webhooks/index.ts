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

const actor = z.looseObject({
	user_id: z.number().int().nullish(),
	username: z.string().nullish(),
	channel_slug: z.string().nullish(),
	is_anonymous: z.boolean().nullish(),
	profile_picture: z.string().nullish(),
});
const base = z.looseObject({
	broadcaster: actor.extend({ user_id: z.number().int().positive() }),
});
const subscription = base.extend({
	subscriber: actor,
	duration: z.number().int().nullish(),
	created_at: z.string().nullish(),
	expires_at: z.string().nullish(),
});
const payloadSchemas = {
	chatMessage: base.extend({
		message_id: z.string(),
		sender: actor,
		content: z.string(),
		emotes: z
			.array(z.looseObject({ emote_id: z.string().nullish() }))
			.nullish(),
		created_at: z.string().nullish(),
		replies_to: z.looseObject({ message_id: z.string().nullish() }).nullish(),
	}),
	channelFollowed: base.extend({ follower: actor }),
	subscriptionRenewed: subscription,
	subscriptionGifted: base.extend({
		gifter: actor,
		giftees: z.array(actor),
		created_at: z.string().nullish(),
		expires_at: z.string().nullish(),
	}),
	subscriptionCreated: subscription,
	rewardRedeemed: base.extend({
		id: z.string(),
		reward: z.looseObject({ id: z.string(), title: z.string().nullish() }),
		redeemer: actor,
		user_input: z.string().nullish(),
		status: z.string().nullish(),
		redeemed_at: z.string().nullish(),
	}),
	livestreamStatusUpdated: base.extend({
		is_live: z.boolean(),
		title: z.string().nullish(),
		started_at: z.string().nullish(),
		ended_at: z.string().nullish(),
	}),
	livestreamMetadataUpdated: base.extend({
		metadata: z.looseObject({
			title: z.string().nullish(),
			language: z.string().nullish(),
		}),
	}),
	moderationBanned: base.extend({
		moderator: actor,
		banned_user: actor,
		metadata: z.looseObject({ reason: z.string().nullish() }).nullish(),
	}),
	kicksGifted: base.extend({
		sender: actor,
		gift: z.looseObject({ amount: z.number().int().nullish() }),
		created_at: z.string().nullish(),
	}),
};
type EventName = keyof typeof payloadSchemas;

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
	const event = base.safeParse(request.body).data;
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
let keyFetchedAt = 0;

function kickPublicKey(refresh = false) {
	const now = Date.now();
	if (
		publicKey &&
		keyExpiresAt > now &&
		(!refresh || now - keyFetchedAt < 30_000)
	)
		return publicKey;
	keyFetchedAt = now;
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

function eventHandler<Event extends z.infer<typeof base>>(
	eventType: string,
	schema: z.ZodType<Event>,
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
					const signed = Buffer.from(`${id}.${timestamp}.${request.rawBody}`);
					const digest = Buffer.from(signature, 'base64');
					valid = verify('RSA-SHA256', signed, await kickPublicKey(), digest);
					if (!valid)
						valid = verify(
							'RSA-SHA256',
							signed,
							await kickPublicKey(true),
							digest,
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
			const parsed = schema.safeParse(request.payload);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Kick event payload',
				};
			const getter = ctx.keys?.get_kick_broadcaster_id;
			const stored = getter ? await tryGetStoredKey(getter) : undefined;
			const inline =
				ctx.tenantId === undefined || ctx.tenantId === 'default'
					? ctx.options?.broadcasterId
					: undefined;
			const owner = inline === undefined ? stored : String(inline);
			if (
				(request.hubVerified !== true || owner !== undefined) &&
				owner !== String(parsed.data.broadcaster.user_id)
			) {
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

const names = Object.keys(eventTypes) as EventName[];
export const kickWebhooksNested = {
	events: {
		chatMessage: eventHandler(
			eventTypes.chatMessage,
			payloadSchemas.chatMessage,
		),
		channelFollowed: eventHandler(
			eventTypes.channelFollowed,
			payloadSchemas.channelFollowed,
		),
		subscriptionRenewed: eventHandler(
			eventTypes.subscriptionRenewed,
			payloadSchemas.subscriptionRenewed,
		),
		subscriptionGifted: eventHandler(
			eventTypes.subscriptionGifted,
			payloadSchemas.subscriptionGifted,
		),
		subscriptionCreated: eventHandler(
			eventTypes.subscriptionCreated,
			payloadSchemas.subscriptionCreated,
		),
		rewardRedeemed: eventHandler(
			eventTypes.rewardRedeemed,
			payloadSchemas.rewardRedeemed,
		),
		livestreamStatusUpdated: eventHandler(
			eventTypes.livestreamStatusUpdated,
			payloadSchemas.livestreamStatusUpdated,
		),
		livestreamMetadataUpdated: eventHandler(
			eventTypes.livestreamMetadataUpdated,
			payloadSchemas.livestreamMetadataUpdated,
		),
		moderationBanned: eventHandler(
			eventTypes.moderationBanned,
			payloadSchemas.moderationBanned,
		),
		kicksGifted: eventHandler(
			eventTypes.kicksGifted,
			payloadSchemas.kicksGifted,
		),
	},
};
export const kickWebhookSchemas = Object.fromEntries(
	names.map((name) => [
		`events.${name}`,
		{
			description: `Receives the Kick ${eventTypes[name]} event.`,
			payload: payloadSchemas[name],
			response: payloadSchemas[name],
		},
	]),
);
