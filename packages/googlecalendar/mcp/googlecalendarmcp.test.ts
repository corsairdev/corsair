import type { McpCaller } from 'corsair/http';
import type { StandInAnswer, StandInCall } from 'corsair/tests';
import { createMcpStandIn } from 'corsair/tests';
import {
	googleCalendarEndpointMeta,
	googlecalendar,
	googlecalendarEndpointSchemas,
} from '../index';
import { momentOf, timeIn } from './convert';
import { remoteTools } from './coverage';
import { googlecalendarmcp } from './index';
import * as ops from './operations';
import { tools } from './stand-in-tools';

const realFetch = globalThis.fetch;
afterEach(() => {
	globalThis.fetch = realFetch;
});

/** Google's Calendar server; what a tool isn't given an answer for fails the test. */
function google(answers: Record<string, (call: StandInCall) => StandInAnswer>) {
	const server = createMcpStandIn(tools, (call) => {
		const answer = answers[call.tool];
		if (!answer) throw new Error(`Nothing prepared for ${call.tool}`);
		return answer(call);
	});
	globalThis.fetch = server.fetch;
	return server;
}
const ctx: McpCaller = { key: 'good-token' };
const failure = (p: Promise<unknown>) =>
	p.then(
		() => undefined,
		(e) => e,
	);

const EVENT = {
	id: 'e1',
	status: 'confirmed',
	summary: 'Review',
	description: 'Q3',
	start: { dateTime: '2026-12-01T10:00:00+01:00', timeZone: 'Europe/Zurich' },
	end: { dateTime: '2026-12-01T11:00:00+01:00', timeZone: 'Europe/Zurich' },
	availability: 'AVAILABILITY_BUSY',
	eventType: 'DEFAULT',
	visibility: 'default',
	conferenceUrl: 'https://meet.google.com/abc',
	guestPermissions: { guestsCanSeeGuests: true },
	useDefaultReminders: true,
	attendees: [
		{ email: 'me@example.com', self: true, responseStatus: 'needsAction' },
		{ email: 'dana@example.com', optionalAttendee: true },
	],
};
const unchanged = {
	summary: 'Review',
	description: 'Q3',
	start: EVENT.start,
	end: EVENT.end,
	attendees: [
		{ email: 'me@example.com', responseStatus: 'needsAction' as const },
		// Google leaves out what is false; a caller may write it.
		{ email: 'Dana@example.com', optional: true, resource: false },
	],
};

describe('googlecalendarmcp mirrors googlecalendar', () => {
	it('covers every operation, with its risk level, schema and permissions', () => {
		const plugin = googlecalendarmcp();
		const every = Object.keys(googleCalendarEndpointMeta).sort();
		expect(Object.keys(remoteTools.operations).sort()).toEqual(every);
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(every);
		for (const op of every as (keyof typeof googleCalendarEndpointMeta)[]) {
			expect(plugin.endpointMeta?.[op]?.riskLevel).toBe(
				googleCalendarEndpointMeta[op].riskLevel,
			);
			expect(plugin.endpointSchemas?.[op]).toBe(
				googlecalendarEndpointSchemas[op],
			);
			for (const name of remoteTools.operations[op]?.tool?.split(', ') ?? [])
				expect(Object.keys(tools)).toContain(name);
		}
		expect(plugin.oauthConfig?.scopes).toEqual(
			googlecalendar().oauthConfig?.scopes,
		);
	});
});

describe('reading', () => {
	it('lists events in the shape of the normal API', async () => {
		const server = google({
			list_events: () => ({
				result: {
					timeZone: 'Europe/Zurich',
					events: [EVENT],
					nextPageToken: 'g2',
				},
			}),
		});
		const got = await ops.eventsGetMany(ctx, {
			timeMin: '2026-12-01T00:00:00Z',
			timeMax: '2026-12-02T00:00:00Z',
			singleEvents: true,
			orderBy: 'startTime',
			q: 'review',
			maxResults: 1000,
			pageToken: 'mcp..g1',
		});
		expect(server.calls[0]?.args).toMatchObject({
			startTime: '2026-12-01T00:00:00Z',
			endTime: '2026-12-02T00:00:00Z',
			fullText: 'review',
			orderBy: 'startTime',
			pageSize: 250,
			pageToken: 'g1',
		});
		expect(server.calls[0]?.args.eventType).toContain('WORKING_LOCATION');
		expect(got.nextPageToken).toBe('mcp..g2');
		expect(got.items?.[0]).toEqual({
			id: 'e1',
			status: 'confirmed',
			summary: 'Review',
			description: 'Q3',
			start: EVENT.start,
			end: EVENT.end,
			eventType: 'default',
			hangoutLink: 'https://meet.google.com/abc',
			guestsCanSeeOtherGuests: true,
			reminders: { useDefault: true },
			attendees: [
				{ email: 'me@example.com', self: true, responseStatus: 'needsAction' },
				{ email: 'dana@example.com', optional: true },
			],
		});
	});

	it.each([
		['2024-01-01T00:00:00Z', '2029-01-01T00:00:00Z'],
		['2027-06-01T00:00:00Z', '2030-01-01T00:00:00Z'],
	])('without an end, a list from %s runs to %s', async (timeMin, end) => {
		jest.useFakeTimers({ now: new Date('2026-12-25T09:00:00Z') });
		try {
			const server = google({ list_events: () => ({ result: {} }) });
			await ops.eventsGetMany(ctx, { timeMin, singleEvents: true });
			expect(server.calls[0]?.args.endTime).toBe(end);
		} finally {
			jest.useRealTimers();
		}
	});

	it('asks for the same end on every page and on the call that follows an approval', async () => {
		const ends: unknown[] = [];
		google({
			list_events: (c) => {
				ends.push(c.args.endTime);
				return { result: { nextPageToken: 'g.2' } };
			},
		});
		const list = { timeMin: '2026-12-01T00:00:00Z', singleEvents: true };
		jest.useFakeTimers({ now: new Date('2026-12-31T23:59:59Z') });
		try {
			const { nextPageToken } = await ops.eventsGetMany(ctx, list);
			await ops.eventsGetMany(ctx, list);
			jest.setSystemTime(new Date('2027-01-01T00:00:01Z'));
			const next = await ops.eventsGetMany(ctx, {
				...list,
				pageToken: nextPageToken,
			});
			expect(next.nextPageToken).toBe(nextPageToken);
		} finally {
			jest.useRealTimers();
		}
		expect(new Set(ends)).toEqual(new Set(['2029-01-01T00:00:00Z']));
	});

	it('writes the times in the zone the caller names', async () => {
		google({
			get_event: () => ({ result: EVENT }),
			list_events: () => ({
				result: {
					events: [EVENT, { id: 'd', start: { date: '2026-12-01' } }],
				},
			}),
		});
		const timeZone = 'Asia/Kolkata';
		const start = { ...EVENT.start, dateTime: '2026-12-01T14:30:00+05:30' };
		const list = await ops.eventsGetMany(ctx, {
			timeMin: '2026-12-01T00:00:00Z',
			singleEvents: true,
			timeZone,
		});
		expect(list.items?.map((e) => e.start)).toEqual([
			start,
			{ date: '2026-12-01' },
		]);
		await expect(
			ops.eventsGet(ctx, { id: 'e1', timeZone }),
		).resolves.toMatchObject({ start });
	});

	it('gives every code of a meeting under its own name', async () => {
		google({
			get_event: () => ({
				result: {
					id: 'e1',
					conferenceData: {
						videoEntryPoint: {
							uri: 'https://zoom.example/1',
							codes: [
								{ codeType: 'MEETING_CODE', value: '123' },
								{ codeType: 'PASSCODE', value: 'abc' },
							],
						},
						phoneEntryPoints: [
							{
								phoneNumber: '+41445550100',
								codes: [{ codeType: 'PIN', value: '9' }],
							},
						],
					},
				},
			}),
		});
		const { conferenceData } = await ops.eventsGet(ctx, { id: 'e1' });
		expect(conferenceData?.entryPoints).toEqual([
			{
				entryPointType: 'video',
				uri: 'https://zoom.example/1',
				meetingCode: '123',
				passcode: 'abc',
			},
			{
				entryPointType: 'phone',
				uri: 'tel:+41445550100',
				label: '+41445550100',
				pin: '9',
			},
		]);
	});
});

describe('writing', () => {
	it('creates an event and writes to nobody unless asked', async () => {
		const server = google({ create_event: () => ({ result: EVENT }) });
		const event = {
			summary: 'Review',
			start: { dateTime: '2026-12-01T10:00:00', timeZone: 'Europe/Zurich' },
			end: { dateTime: '2026-12-01T11:00:00', timeZone: 'Europe/Zurich' },
			attendees: [{ email: 'dana@example.com', optional: true }],
			transparency: 'transparent' as const,
			recurrence: ['RRULE:FREQ=WEEKLY;COUNT=5'],
			reminders: {
				useDefault: false,
				overrides: [{ method: 'popup' as const, minutes: 10 }],
			},
			guestsCanSeeOtherGuests: false,
		};
		await ops.eventsCreate(ctx, { event });
		expect(server.calls[0]?.args).toEqual({
			summary: 'Review',
			startTime: '2026-12-01T10:00:00',
			endTime: '2026-12-01T11:00:00',
			timeZone: 'Europe/Zurich',
			attendees: [{ email: 'dana@example.com', optionalAttendee: true }],
			availability: 'AVAILABILITY_FREE',
			recurrenceData: ['RRULE:FREQ=WEEKLY;COUNT=5'],
			overrideReminders: [{ method: 'popup', minutes: 10 }],
			guestPermissions: { guestsCanSeeGuests: false },
			notificationLevel: 'NONE',
		});
		await ops.eventsCreate(ctx, {
			event: {
				summary: 'Off',
				start: { date: '2026-12-01' },
				end: { date: '2026-12-02' },
			},
			sendUpdates: 'all',
		});
		expect(server.calls[1]?.args).toMatchObject({
			allDay: true,
			startTime: '2026-12-01T00:00:00',
			endTime: '2026-12-02T00:00:00',
			notificationLevel: 'ALL',
		});
	});

	it('sends only what changed in an update, guests by who is new and who is gone', async () => {
		const server = google({
			get_event: () => ({ result: EVENT }),
			update_event: () => ({ result: EVENT }),
		});
		await ops.eventsUpdate(ctx, {
			id: 'e1',
			event: {
				summary: 'Review 2',
				start: EVENT.start,
				end: { dateTime: '2026-12-01T11:30:00+01:00' },
				attendees: [
					{ email: 'me@example.com', responseStatus: 'needsAction' },
					{ email: 'sam@example.com' },
				],
			},
		});
		expect(server.calls[1]).toEqual({
			tool: 'update_event',
			args: {
				eventId: 'e1',
				summary: 'Review 2',
				// The normal API replaces the event, so a field left out is cleared.
				description: '',
				startTime: '2026-12-01T10:00:00+01:00',
				endTime: '2026-12-01T11:30:00+01:00',
				timeZone: 'Europe/Zurich',
				addedAttendees: [{ email: 'sam@example.com' }],
				removedAttendeeEmails: ['dana@example.com'],
				notificationLevel: 'NONE',
			},
		});
	});

	it('answers an invitation with Google’s tool for it, and changes nothing else', async () => {
		const server = google({
			get_event: () => ({ result: EVENT }),
			respond_to_event: () => ({ result: EVENT }),
		});
		const [me, dana] = unchanged.attendees;
		await ops.eventsUpdate(ctx, {
			id: 'e1',
			event: {
				...unchanged,
				attendees: [{ ...me!, responseStatus: 'accepted' }, dana!],
			},
		});
		expect(server.calls.map((c) => c.tool)).toEqual([
			'get_event',
			'respond_to_event',
		]);
		expect(server.calls[1]?.args.responseStatus).toBe('accepted');
	});

	it('sends nothing when nothing changed', async () => {
		const server = google({ get_event: () => ({ result: EVENT }) });
		await ops.eventsUpdate(ctx, { id: 'e1', event: unchanged });
		expect(server.calls).toHaveLength(1);
	});

	it.each([
		['with default reminders', EVENT],
		[
			'with reminders of its own',
			{
				...EVENT,
				useDefaultReminders: undefined,
				overrideReminders: [{ method: 'popup', minutes: 10 }],
				colorId: '5',
			},
		],
		['with none', { ...EVENT, useDefaultReminders: false }],
	])(
		'only answers when an event %s comes back as it was read',
		async (_what, was) => {
			const server = google({
				get_event: () => ({ result: was }),
				respond_to_event: () => ({ result: was }),
			});
			const event = await ops.eventsGet(ctx, { id: 'e1' });
			const attendees = event.attendees?.map((a) =>
				a.self ? { ...a, responseStatus: 'accepted' as const } : a,
			);
			await ops.eventsUpdate(ctx, {
				id: 'e1',
				event: { ...event, attendees } as never,
			});
			expect(server.calls.map((c) => c.tool)).toEqual([
				'get_event',
				'get_event',
				'respond_to_event',
			]);
		},
	);

	it('sends a comment with the answer it goes with', async () => {
		const server = google({
			get_event: () => ({ result: EVENT }),
			respond_to_event: () => ({ result: EVENT }),
		});
		await ops.eventsUpdate(ctx, {
			id: 'e1',
			event: {
				...unchanged,
				attendees: [
					{
						email: 'me@example.com',
						responseStatus: 'declined',
						comment: 'On holiday',
					},
					{ email: 'dana@example.com' },
				],
			},
		});
		expect(server.calls[1]?.args).toMatchObject({
			responseStatus: 'declined',
			responseComment: 'On holiday',
		});
	});

	it('moves an event to another zone at the same moment', async () => {
		const server = google({
			get_event: () => ({ result: EVENT }),
			update_event: () => ({ result: EVENT }),
		});
		const start = {
			dateTime: '2026-12-01T09:00:00Z',
			timeZone: 'Europe/London',
		};
		await ops.eventsUpdate(ctx, {
			id: 'e1',
			event: { ...unchanged, start },
		});
		expect(server.calls[1]?.args).toMatchObject({
			startTime: '2026-12-01T09:00:00Z',
			timeZone: 'Europe/London',
		});
	});

	it('changes only the setting that is different', async () => {
		const server = google({
			get_event: () => ({ result: EVENT }),
			update_event: () => ({ result: EVENT }),
		});
		await ops.eventsUpdate(ctx, {
			id: 'e1',
			event: {
				...unchanged,
				guestsCanSeeOtherGuests: true,
				guestsCanModify: true,
				reminders: { useDefault: true },
			},
		});
		expect(server.calls[1]?.args).toEqual({
			eventId: 'e1',
			guestPermissions: { guestsCanSeeGuests: true, guestsCanModify: true },
			notificationLevel: 'NONE',
		});
	});

	it.each([
		['how it repeats', { recurrence: ['RRULE:FREQ=DAILY'] }],
		['its status', { status: 'cancelled' as const }],
		[
			'whether a guest is optional',
			{ attendees: [{ email: 'dana@example.com', optional: false }] },
		],
		[
			'another guest’s answer',
			{
				attendees: [
					{ email: 'dana@example.com', responseStatus: 'accepted' as const },
				],
			},
		],
		[
			'a guest’s name',
			{ attendees: [{ email: 'dana@example.com', displayName: 'Dana' }] },
		],
		[
			'what another guest said',
			{ attendees: [{ email: 'dana@example.com', comment: 'Late' }] },
		],
		[
			'how many a guest brings',
			{ attendees: [{ email: 'dana@example.com', additionalGuests: 2 }] },
		],
		[
			'the event and its own answer together',
			{
				summary: 'Review 2',
				attendees: [
					{ email: 'me@example.com', responseStatus: 'accepted' as const },
				],
			},
		],
	])('refuses to change %s before it writes', async (_what, change) => {
		const server = google({ get_event: () => ({ result: EVENT }) });
		await expect(
			failure(
				ops.eventsUpdate(ctx, { id: 'e1', event: { ...unchanged, ...change } }),
			),
		).resolves.toMatchObject({ name: 'NotCoveredError' });
		expect(server.calls).toHaveLength(1);
	});

	it('waits for the person before it invites, then goes on from where it was', async () => {
		const server = google({
			get_event: () => ({ result: { ...EVENT, attendees: [] } }),
			update_event: () => ({
				ask: { message: 'Review', question: 'Allow?' },
				result: EVENT,
			}),
		});
		const input = {
			id: 'e1',
			event: { ...unchanged, attendees: [{ email: 'dana@example.com' }] },
		};
		const held = await failure(ops.eventsUpdate(ctx, input));
		expect(held.name).toBe('ProviderApprovalRequiredError');
		await ops.eventsUpdate(
			{
				...ctx,
				approvalAnswers: [
					{ choice: 'ALLOW_ONCE', resume: held.request.resume },
				],
			},
			input,
		);
		expect(server.calls.at(-1)?.choice).toBe('ALLOW_ONCE');
	});

	it('deletes quietly', async () => {
		const server = google({ delete_event: () => ({ result: {} }) });
		await expect(ops.eventsDelete(ctx, { id: 'e1' })).resolves.toBeUndefined();
		expect(server.calls[0]?.args).toEqual({
			eventId: 'e1',
			notificationLevel: 'NONE',
		});
	});
});

describe('calendar.getAvailability', () => {
	const at = (start: string, end: string, more: object = {}) => ({
		start: { dateTime: `2026-12-01T${start}:00Z` },
		end: { dateTime: `2026-12-01T${end}:00Z` },
		...more,
	});
	const ask = {
		timeMin: '2026-12-01T00:00:00Z',
		timeMax: '2026-12-02T00:00:00Z',
	};

	it('joins busy times and leaves out what does not block', async () => {
		google({
			list_events: (c) =>
				c.args.pageToken
					? { result: { events: [at('10:30', '12:00')] } }
					: {
							result: {
								nextPageToken: 'g2',
								events: [
									at('09:00', '10:00'),
									at('10:00', '11:00'),
									at('14:00', '15:00', { availability: 'AVAILABILITY_FREE' }),
									at('16:00', '17:00', { status: 'cancelled' }),
									at('18:00', '19:00', {
										attendees: [{ self: true, responseStatus: 'declined' }],
									}),
								],
							},
						},
		});
		await expect(
			ops.calendarGetAvailability(ctx, { ...ask, items: [{ id: 'primary' }] }),
		).resolves.toMatchObject({
			calendars: {
				primary: {
					busy: [
						{ start: '2026-12-01T09:00:00Z', end: '2026-12-01T12:00:00Z' },
					],
				},
			},
		});
	});

	it('counts a whole day from midnight in the calendar’s zone, and answers in the caller’s', async () => {
		google({
			list_events: () => ({
				result: {
					timeZone: 'America/New_York',
					events: [
						{ start: { date: '2026-12-01' }, end: { date: '2026-12-02' } },
					],
				},
			}),
		});
		const got = await ops.calendarGetAvailability(ctx, {
			...ask,
			timeMax: '2026-12-03T00:00:00Z',
			timeZone: 'Asia/Kolkata',
			items: [{ id: 'primary' }],
		});
		expect(got.calendars?.primary?.busy).toEqual([
			{ start: '2026-12-01T10:30:00+05:30', end: '2026-12-02T10:30:00+05:30' },
		]);
	});

	it('says which calendar is out of reach and still answers for the rest', async () => {
		google({
			list_events: (c) =>
				c.args.calendarId === 'x@example.com'
					? { error: { text: 'Not Found', code: 404 } }
					: { result: { events: [] } },
		});
		const got = await ops.calendarGetAvailability(ctx, {
			...ask,
			items: [{ id: 'primary' }, { id: 'x@example.com' }],
		});
		expect(got.calendars).toEqual({
			primary: { busy: [] },
			'x@example.com': {
				busy: [],
				errors: [{ domain: 'global', reason: 'notFound' }],
			},
		});
	});

	it('reads local times on both sides of a clock change', () => {
		const zone = 'America/New_York';
		const local = (dateTime: string) =>
			timeIn(momentOf({ dateTime, timeZone: zone }, 'UTC'), zone);
		expect(local('2026-03-08T01:30:00')).toBe('2026-03-08T01:30:00-05:00');
		expect(local('2026-03-08T03:30:00')).toBe('2026-03-08T03:30:00-04:00');
		expect(local('2026-11-01T12:00:00')).toBe('2026-11-01T12:00:00-05:00');
	});
});

describe('covers', () => {
	const times = {
		start: { dateTime: '2026-12-01T10:00:00Z' },
		end: { dateTime: '2026-12-01T11:00:00Z' },
	};
	it.each([
		['events.getMany', { timeMin: '2026-12-01T00:00:00Z' }],
		['events.getMany', { singleEvents: true }],
		[
			'events.getMany',
			{ timeMin: 'x', singleEvents: true, iCalUID: 'a@google.com' },
		],
		['events.getMany', { timeMin: 'x', singleEvents: true, pageToken: 'CigK' }],
		['events.get', { id: 'e1', maxAttendees: 5 }],
		[
			'calendar.getAvailability',
			{ timeMin: 'x', timeMax: 'y', groupExpansionMax: 5 },
		],
		[
			'events.update',
			{ id: 'e1', event: { ...times, visibility: 'confidential' } },
		],
		[
			'events.update',
			{ id: 'e1', event: { ...times }, conferenceDataVersion: 1 },
		],
		[
			'events.create',
			{ event: { summary: 'x', ...times }, conferenceDataVersion: 1 },
		],
		['events.create', { event: { ...times } }],
		['events.create', { event: { summary: 'x', start: times.start } }],
		['events.create', { event: { summary: 'x', ...times, attachments: [] } }],
		[
			'events.create',
			{ event: { summary: 'x', ...times, status: 'tentative' } },
		],
		[
			'events.create',
			{
				event: {
					summary: 'x',
					start: { ...times.start, timeZone: 'UTC' },
					end: { ...times.end, timeZone: 'Asia/Kolkata' },
				},
			},
		],
		['events.update', { id: 'e1', event: { summary: 'x' } }],
		['events.update', { id: 'e1', event: { ...times, attachments: [{}] } }],
	])('leaves %s %j to the normal plugin', (operation, input) => {
		expect(remoteTools.covers(operation, input)).toEqual(expect.any(String));
	});

	it.each([
		[
			'events.getMany',
			{ timeMin: 'x', singleEvents: true, maxResults: 10, q: undefined },
		],
		['events.get', { id: 'e1', timeZone: 'UTC' }],
		['events.create', { event: { summary: 'x', ...times } }],
		// An event as events.get returned it, changed and sent back.
		[
			'events.update',
			{ id: 'e1', event: { ...times, id: 'e1', htmlLink: 'x', summary: 'y' } },
		],
		['events.delete', { id: 'e1' }],
	])('takes %s %j', (operation, input) => {
		expect(remoteTools.covers(operation, input)).toBeNull();
	});
});
