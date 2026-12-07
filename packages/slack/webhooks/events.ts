import type { CorsairEvent } from 'corsair/core';
import type {
	ChannelCreatedEvent,
	FileCreatedEvent,
	FilePublicEvent,
	FileSharedEvent,
	MessageEvent,
	SlackWebhookPayload,
	TeamJoinEvent,
	UserChangeEvent,
} from './types';

const fromTs = (ts: string) => new Date(parseFloat(ts) * 1000);

function callback<T>(
	payload: SlackWebhookPayload<T>,
): { key: string; event: T } | null {
	return payload.type === 'event_callback' && payload.event
		? { key: payload.event_id, event: payload.event }
		: null;
}

export function toMessageEvents(
	payload: SlackWebhookPayload<MessageEvent>,
): CorsairEvent[] {
	const cb = callback(payload);
	if (cb?.event.type !== 'message') return [];
	const { key, event } = cb;
	const wrap = (changes: CorsairEvent['changes']): CorsairEvent[] => [
		{
			key,
			kind: 'slack.message',
			happenedAt: fromTs(event.event_ts).toISOString(),
			changes,
		},
	];

	if ('subtype' in event && event.subtype === 'message_deleted') {
		const id = event.deleted_ts ?? event.previous_message?.ts;
		return id ? wrap([{ type: 'messages', id, deleted: true }]) : [];
	}

	if ('subtype' in event && event.subtype === 'message_changed') {
		const m = event.message;
		return wrap([
			{
				type: 'messages',
				id: m.ts,
				data: {
					id: m.ts,
					ts: m.ts,
					type: m.type,
					subtype: m.subtype,
					text: m.text,
					user: m.user,
					bot_id: m.bot_id,
					team: m.team,
					channel: event.channel,
					thread_ts: m.thread_ts,
					reply_count: m.reply_count,
					is_locked: m.is_locked,
					subscribed: m.subscribed,
					authorId: m.user,
					createdAt: fromTs(m.ts),
					updatedAt: fromTs(m.edited?.ts ?? event.event_ts),
				},
				newerBy: 'updatedAt',
			},
		]);
	}

	if (!event.ts) return [];
	return wrap([
		{
			type: 'messages',
			id: event.ts,
			data: {
				id: event.ts,
				ts: event.ts,
				type: event.type,
				subtype: 'subtype' in event ? event.subtype : undefined,
				text: 'text' in event ? event.text : undefined,
				user: 'user' in event ? event.user : undefined,
				bot_id: 'bot_id' in event ? event.bot_id : undefined,
				team: 'team' in event ? event.team : undefined,
				username: 'username' in event ? event.username : undefined,
				channel: event.channel,
				thread_ts: 'thread_ts' in event ? event.thread_ts : undefined,
				authorId: 'user' in event ? event.user : undefined,
				createdAt: fromTs(event.ts),
				updatedAt: fromTs(event.ts),
			},
			newerBy: 'updatedAt',
		},
	]);
}

export function toChannelEvents(
	payload: SlackWebhookPayload<ChannelCreatedEvent>,
): CorsairEvent[] {
	const cb = callback(payload);
	if (cb?.event.type !== 'channel_created' || !cb.event.channel.id) return [];
	const { key, event } = cb;
	return [
		{
			key,
			kind: 'slack.channel_created',
			happenedAt: fromTs(event.event_ts).toISOString(),
			changes: [
				{
					type: 'channels',
					id: event.channel.id,
					data: {
						...event.channel,
						createdAt: event.channel.created
							? new Date(event.channel.created * 1000)
							: fromTs(event.event_ts),
					},
				},
			],
		},
	];
}

export function toUserEvents(
	payload: SlackWebhookPayload<TeamJoinEvent | UserChangeEvent>,
): CorsairEvent[] {
	const cb = callback(payload);
	if (
		(cb?.event.type !== 'team_join' && cb?.event.type !== 'user_change') ||
		!cb.event.user.id
	) {
		return [];
	}
	const { key, event } = cb;
	return [
		{
			key,
			kind: `slack.${event.type}`,
			happenedAt: fromTs(event.event_ts).toISOString(),
			changes: [
				{
					type: 'users',
					id: event.user.id,
					data: {
						...event.user,
						display_name: event.user.profile?.display_name,
						email: event.user.profile?.email,
					},
				},
			],
		},
	];
}

export function toFileEvents(
	payload: SlackWebhookPayload<
		FileCreatedEvent | FilePublicEvent | FileSharedEvent
	>,
): CorsairEvent[] {
	const cb = callback(payload);
	if (!cb || !('file_id' in cb.event) || !cb.event.file_id) return [];
	const { key, event } = cb;
	const data =
		event.type === 'file_created'
			? {
					...event,
					id: event.file_id,
					created: parseFloat(event.event_ts),
					timestamp: parseFloat(event.event_ts),
				}
			: { ...event, id: event.file_id, user: event.user_id };
	return [
		{
			key,
			kind: `slack.${event.type}`,
			happenedAt: fromTs(event.event_ts).toISOString(),
			changes: [{ type: 'files', id: event.file_id, data }],
		},
	];
}
