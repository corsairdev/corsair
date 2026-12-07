import {
	toChannelEvents,
	toFileEvents,
	toMessageEvents,
	toUserEvents,
} from './events';

const envelope = (event: Record<string, unknown>, eventId = 'Ev0001') => ({
	token: 'tok',
	team_id: 'T123',
	api_app_id: 'A123',
	type: 'event_callback' as const,
	event_id: eventId,
	event_time: 1796660000,
	event,
});

const message = (event: Record<string, unknown>, eventId?: string) =>
	toMessageEvents(envelope(event, eventId) as never);

const posted = {
	type: 'message',
	user: 'U1',
	text: 'hello',
	ts: '1796660000.000100',
	event_ts: '1796660000.000100',
	channel: 'C1',
	channel_type: 'channel',
	team: 'T123',
};

describe('toMessageEvents', () => {
	it('maps a posted message to one messages change keyed by event_id', () => {
		const [event, ...rest] = message(posted, 'EvPost');
		expect(rest).toEqual([]);
		expect(event).toMatchObject({
			key: 'EvPost',
			happenedAt: new Date(1796660000000).toISOString(),
		});
		expect(event!.changes).toEqual([
			{
				type: 'messages',
				id: '1796660000.000100',
				newerBy: 'updatedAt',
				data: expect.objectContaining({
					id: '1796660000.000100',
					ts: '1796660000.000100',
					text: 'hello',
					user: 'U1',
					authorId: 'U1',
					channel: 'C1',
					team: 'T123',
					createdAt: new Date(1796660000000),
					updatedAt: new Date(1796660000000),
				}),
			},
		]);
	});

	it('keeps thread_ts on a thread reply', () => {
		const [event] = message({
			...posted,
			ts: '1796660005.000200',
			event_ts: '1796660005.000200',
			thread_ts: '1796660000.000100',
		});
		expect(event!.changes[0]).toMatchObject({
			id: '1796660005.000200',
			data: { thread_ts: '1796660000.000100' },
		});
	});

	it('maps a bot message with its bot fields', () => {
		const [event] = message({
			type: 'message',
			subtype: 'bot_message',
			bot_id: 'B1',
			username: 'deploybot',
			text: 'deployed',
			ts: '1796660010.000300',
			event_ts: '1796660010.000300',
			channel: 'C1',
			channel_type: 'channel',
		});
		expect(event!.changes[0]).toMatchObject({
			id: '1796660010.000300',
			data: { subtype: 'bot_message', bot_id: 'B1', username: 'deploybot' },
		});
	});

	it('maps message_changed to the full edited record', () => {
		const [event] = message({
			type: 'message',
			subtype: 'message_changed',
			hidden: true,
			channel: 'C1',
			channel_type: 'channel',
			ts: '1796660100.000400',
			event_ts: '1796660100.000400',
			message: {
				type: 'message',
				user: 'U1',
				text: 'hello, edited',
				ts: '1796660000.000100',
				team: 'T123',
				edited: { user: 'U1', ts: '1796660099.000000' },
			},
			previous_message: {
				type: 'message',
				user: 'U1',
				text: 'hello',
				ts: '1796660000.000100',
			},
		});
		expect(event!.changes).toEqual([
			{
				type: 'messages',
				id: '1796660000.000100',
				newerBy: 'updatedAt',
				data: expect.objectContaining({
					id: '1796660000.000100',
					ts: '1796660000.000100',
					text: 'hello, edited',
					channel: 'C1',
					authorId: 'U1',
					createdAt: new Date(1796660000000),
					updatedAt: new Date(1796660099000),
				}),
			},
		]);
	});

	it('falls back to event_ts for updatedAt when the edit carries no timestamp', () => {
		const [event] = message({
			type: 'message',
			subtype: 'message_changed',
			channel: 'C1',
			channel_type: 'channel',
			ts: '1796660100.000400',
			event_ts: '1796660100.000400',
			message: { type: 'message', text: 'x', ts: '1796660000.000100' },
			previous_message: { type: 'message', ts: '1796660000.000100' },
		});
		expect(event!.changes[0]).toMatchObject({
			data: { updatedAt: new Date(1796660100000) },
		});
	});

	it('maps message_deleted to a delete of the original ts', () => {
		const [event] = message({
			type: 'message',
			subtype: 'message_deleted',
			hidden: true,
			channel: 'C1',
			channel_type: 'channel',
			ts: '1796660200.000500',
			event_ts: '1796660200.000500',
			deleted_ts: '1796660000.000100',
			previous_message: { ...posted },
		});
		expect(event!.changes).toEqual([
			{ type: 'messages', id: '1796660000.000100', deleted: true },
		]);
	});

	it('uses previous_message.ts when deleted_ts is absent', () => {
		const [event] = message({
			type: 'message',
			subtype: 'message_deleted',
			channel: 'C1',
			ts: '1796660200.000500',
			event_ts: '1796660200.000500',
			previous_message: { ...posted },
		});
		expect(event!.changes).toEqual([
			{ type: 'messages', id: '1796660000.000100', deleted: true },
		]);
	});

	it('maps a delete with no id to nothing', () => {
		expect(
			message({
				type: 'message',
				subtype: 'message_deleted',
				channel: 'C1',
				event_ts: '1796660200.000500',
			}),
		).toEqual([]);
	});

	it('returns nothing for non-message events and url_verification', () => {
		expect(message({ type: 'reaction_added', event_ts: '1.0' })).toEqual([]);
		expect(
			toMessageEvents({ type: 'url_verification', challenge: 'c' }),
		).toEqual([]);
	});
});

describe('toChannelEvents', () => {
	it('maps channel_created with createdAt from created', () => {
		const channel = {
			id: 'C9',
			is_channel: true,
			name: 'launch',
			name_normalized: 'launch',
			created: 1796659000,
			creator: 'U1',
		};
		const [event] = toChannelEvents(
			envelope(
				{ type: 'channel_created', channel, event_ts: '1796659000.000100' },
				'EvCh',
			) as never,
		);
		expect(event).toMatchObject({ key: 'EvCh' });
		expect(event!.changes).toEqual([
			{
				type: 'channels',
				id: 'C9',
				data: { ...channel, createdAt: new Date(1796659000000) },
			},
		]);
	});

	it('returns nothing for other events', () => {
		expect(
			toChannelEvents(envelope({ type: 'message', event_ts: '1.0' }) as never),
		).toEqual([]);
	});
});

describe('toUserEvents', () => {
	const user = {
		id: 'U7',
		team_id: 'T123',
		name: 'ada',
		real_name: 'Ada L',
		profile: { display_name: 'ada', email: 'ada@example.com' },
	};

	it.each(['team_join', 'user_change'])('maps %s to a users change', (type) => {
		const [event] = toUserEvents(
			envelope({
				type,
				user,
				cache_ts: 1,
				event_ts: '1796660300.000100',
			}) as never,
		);
		expect(event!.changes).toEqual([
			{
				type: 'users',
				id: 'U7',
				data: { ...user, display_name: 'ada', email: 'ada@example.com' },
			},
		]);
	});

	it('returns nothing for other events', () => {
		expect(
			toUserEvents(envelope({ type: 'message', event_ts: '1.0' }) as never),
		).toEqual([]);
	});
});

describe('toFileEvents', () => {
	it('maps file_shared with id and user', () => {
		const fileShared = {
			type: 'file_shared',
			file_id: 'F1',
			user_id: 'U1',
			file: { id: 'F1' },
			channel_id: 'C1',
			event_ts: '1796660400.000100',
		};
		const [event] = toFileEvents(envelope(fileShared) as never);
		expect(event!.changes).toEqual([
			{
				type: 'files',
				id: 'F1',
				data: { ...fileShared, id: 'F1', user: 'U1' },
			},
		]);
	});

	it('maps file_created with created and timestamp from event_ts', () => {
		const [event] = toFileEvents(
			envelope({
				type: 'file_created',
				file_id: 'F2',
				user_id: 'U1',
				file: { id: 'F2' },
				event_ts: '1796660400.5',
			}) as never,
		);
		expect(event!.changes[0]).toMatchObject({
			id: 'F2',
			data: { id: 'F2', created: 1796660400.5, timestamp: 1796660400.5 },
		});
	});

	it('returns nothing for other events', () => {
		expect(
			toFileEvents(envelope({ type: 'message', event_ts: '1.0' }) as never),
		).toEqual([]);
	});
});
