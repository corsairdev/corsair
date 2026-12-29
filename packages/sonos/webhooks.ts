import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { SonosContext, SonosPluginOptions } from './index';

// The namespace definitions list both a wire data type and an event name.
// https://docs.sonos.com/docs/subscribe signs only these five headers, never the JSON.
const events = {
	'audioClip.audioClipStatus': ['audioClip', 'audioClipStatus', 'playerId'],
	'favorites.favoritesVersionChange': [
		'favorites',
		'versionChanged',
		'householdId',
	],
	'groups.coordinatorChanged': ['global', 'groupCoordinatorChanged', null],
	'groups.groups': ['groups', 'groups', 'householdId'],
	'groupVolume.groupVolume': ['groupVolume', 'groupVolume', 'groupId'],
	'playback.playbackStatus': ['playback', 'playbackStatus', 'groupId'],
	'playback.playbackError': ['playback', 'playbackError', 'groupId'],
	'playbackMetadata.playbackMetadataStatus': [
		'playbackMetadata',
		'metadataStatus',
		'groupId',
	],
	'playbackSession.sessionError': [
		'playbackSession',
		'sessionError',
		'sessionId',
	],
	'playbackSession.sessionInfo': [
		'playbackSession',
		'sessionInfo',
		'sessionId',
	],
	'playerVolume.playerVolume': ['playerVolume', 'playerVolume', 'playerId'],
	'playlists.playlistsVersionChange': [
		'playlists',
		'versionChanged',
		'householdId',
	],
} as const;
type Event = keyof typeof events;
type Headers = RawWebhookRequest['headers'];
function extract(headers: Headers) {
	const names = [
		'event-seq-id',
		'namespace',
		'type',
		'target-type',
		'target-value',
		'event-signature',
	];
	const [sequence, namespace, type, targetType, targetId, signature] =
		names.map((name) => {
			const matches = Object.entries(headers).filter(
				([k]) => k.toLowerCase() === 'x-sonos-' + name,
			);
			const value = matches[0]?.[1];
			return matches.length === 1 && typeof value === 'string' ? value : '';
		});
	if (
		!sequence ||
		!/^\d+$/.test(sequence) ||
		!namespace ||
		!type ||
		!targetType ||
		!targetId ||
		!signature ||
		!/^[a-zA-Z0-9_-]{43}$/.test(signature)
	)
		return;
	const event = (Object.keys(events) as Event[]).find((k) => {
		const [group, wire, target] = events[k];
		return (
			group === namespace &&
			(target === null || target === targetType) &&
			(wire === type || k === namespace + '.' + type)
		);
	});
	return {
		event,
		signature,
		data: { sequence, namespace, type, targetType, targetId },
	};
}
function verify(headers: Headers, secret: string) {
	const parsed = extract(headers);
	if (!parsed || !secret) return false;
	const { sequence, namespace, type, targetType, targetId } = parsed.data;
	const expected = createHash('sha256')
		.update(
			sequence + namespace + type + targetType + targetId + secret,
			'utf8',
		)
		.digest('base64url');
	return timingSafeEqual(Buffer.from(expected), Buffer.from(parsed.signature));
}
export const webhookContract = {
	verify: ({ headers }, secret) => verify(headers, secret),
	eventName: ({ headers }) => extract(headers)?.event ?? null,
} satisfies PluginWebhookContract;
export const match = ({ headers }: RawWebhookRequest) => !!extract(headers);
const payload = z.object({});
const response = z.object({
	sequence: z.string(),
	namespace: z.string(),
	type: z.string(),
	targetType: z.string(),
	targetId: z.string(),
});
function hook(
	event: Event,
): CorsairWebhook<
	SonosContext,
	z.infer<typeof payload>,
	z.infer<typeof response>
> {
	return {
		match: ({ headers }) => extract(headers)?.event === event,
		handler: async (ctx, request) => {
			const parsed = extract(request.headers);
			if (
				parsed?.event !== event ||
				(!request.hubVerified && !verify(request.headers, ctx.key))
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Sonos event',
				};
			return { success: true, data: parsed.data };
		},
	};
}
export const webhookSchemas = Object.fromEntries(
	(Object.keys(events) as Event[]).map((event) => [
		event,
		{
			payload,
			response,
			description:
				'Signed ' +
				event +
				' target and sequence. Fetch current state using the connected account.',
		},
	]),
) as Record<
	Event,
	{ description: string; payload: typeof payload; response: typeof response }
>;
export const webhooks = {
	audioClip: { audioClipStatus: hook('audioClip.audioClipStatus') },
	favorites: {
		favoritesVersionChange: hook('favorites.favoritesVersionChange'),
	},
	groups: {
		coordinatorChanged: hook('groups.coordinatorChanged'),
		groups: hook('groups.groups'),
	},
	groupVolume: { groupVolume: hook('groupVolume.groupVolume') },
	playback: {
		playbackStatus: hook('playback.playbackStatus'),
		playbackError: hook('playback.playbackError'),
	},
	playbackMetadata: {
		playbackMetadataStatus: hook('playbackMetadata.playbackMetadataStatus'),
	},
	playbackSession: {
		sessionError: hook('playbackSession.sessionError'),
		sessionInfo: hook('playbackSession.sessionInfo'),
	},
	playerVolume: { playerVolume: hook('playerVolume.playerVolume') },
	playlists: {
		playlistsVersionChange: hook('playlists.playlistsVersionChange'),
	},
};

type Hooks = SonosPluginOptions['webhookHooks'];
type EventHooks = NonNullable<NonNullable<Hooks>['groupVolume']>['groupVolume'];
// All Sonos events use the same envelope. Verify it before invoking user code.
export function protect(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	const result: Record<string, Record<string, EventHooks>> = {};
	for (const [group, entries] of Object.entries(hooks)) {
		const guarded: Record<string, EventHooks> = {};
		for (const [name, hook] of Object.entries(entries ?? {}) as [
			string,
			EventHooks,
		][]) {
			const before = hook?.before;
			guarded[name] = !before
				? hook
				: {
						...hook,
						before: async (ctx, request) => {
							if (!request.hubVerified && !verify(request.headers, ctx.key))
								return { ctx, args: request, continue: true };
							const next = await before(ctx, request);
							return {
								...next,
								args: { ...request, payload: next.args.payload },
							};
						},
					};
		}
		result[group] = guarded;
	}
	return result;
}
