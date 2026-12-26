import { NotCoveredError } from 'corsair/core';
import type { McpCaller } from 'corsair/http';
import { ApiError, callMcpToolAs } from 'corsair/http';
import type {
	GoogleCalendarEndpointInputs,
	GoogleCalendarEndpointOutputs,
} from '../endpoints/types';
import type { Reminder } from '../types';
import type { ToolEvent } from './convert';
import {
	EVENT_TYPES,
	inZone,
	isBusy,
	momentOf,
	timeIn,
	toEvent,
} from './convert';

export const CALENDAR_MCP_URL = 'https://calendarmcp.googleapis.com/mcp/v1';

type Operation<K extends keyof GoogleCalendarEndpointInputs> = (
	ctx: McpCaller,
	input: GoogleCalendarEndpointInputs[K],
) => Promise<GoogleCalendarEndpointOutputs[K]>;
type EventInput = GoogleCalendarEndpointInputs['eventsCreate']['event'];

// unknown: each tool's own arguments, checked by Google against its schema.
type ToolArgs = Record<string, unknown>;

const given = (args: ToolArgs): ToolArgs =>
	Object.fromEntries(Object.entries(args).filter(([, v]) => v !== undefined));

const tool = <T>(ctx: McpCaller, name: string, args: ToolArgs) =>
	callMcpToolAs<T>(ctx, {
		url: CALENDAR_MCP_URL,
		tool: name,
		args: given(args),
	});

const PAGE_MAX = 250;
/**
 * Google needs an end. Two to three years after the start, or after now for a
 * list that starts in the past: that one is about what happened since, and what
 * is coming. It moves once a year, so the call the person approved and the one
 * that follows are the same.
 */
const openEnd = (timeMin: string | undefined) =>
	`${new Date(Math.max(Date.parse(timeMin ?? '') || 0, Date.now())).getUTCFullYear() + 3}-01-01T00:00:00Z`;

/** `mcp.<end>.<Google's token>`: the pages of one list share one end. */
const PAGE = /^mcp\.([^.]*)\.(.*)$/s;

type EventPage = {
	summary?: string;
	description?: string;
	updated?: string;
	timeZone?: string;
	accessRole?: string;
	defaultReminders?: Reminder[];
	events?: ToolEvent[];
	nextPageToken?: string;
};

const eventIn = (zone: string | undefined) => (e: ToolEvent) =>
	zone ? inZone(toEvent(e), zone) : toEvent(e);

export const eventsGetMany: Operation<'eventsGetMany'> = async (ctx, input) => {
	const [, begun, token] = PAGE.exec(input.pageToken ?? '') ?? [];
	const end = input.timeMax ? '' : begun || openEnd(input.timeMin);
	const { events, defaultReminders, nextPageToken, ...calendar } =
		await tool<EventPage>(ctx, 'list_events', {
			calendarId: input.calendarId,
			startTime: input.timeMin,
			endTime: input.timeMax ?? end,
			timeZone: input.timeZone,
			fullText: input.q,
			orderBy: input.orderBy === 'updated' ? 'lastModified' : input.orderBy,
			pageSize: Math.min(input.maxResults || PAGE_MAX, PAGE_MAX),
			pageToken: token,
			// Google leaves some kinds out unless it is told to list them.
			eventType: Object.values(EVENT_TYPES),
		});
	return {
		...calendar,
		...(defaultReminders ? { defaultReminders } : {}),
		items: (events ?? []).map(eventIn(input.timeZone)),
		...(nextPageToken ? { nextPageToken: `mcp.${end}.${nextPageToken}` } : {}),
	};
};

const readEvent = (ctx: McpCaller, i: { id: string; calendarId?: string }) =>
	tool<ToolEvent>(ctx, 'get_event', {
		eventId: i.id,
		calendarId: i.calendarId,
	});

export const eventsGet: Operation<'eventsGet'> = async (ctx, input) =>
	eventIn(input.timeZone)(await readEvent(ctx, input));

/** Google's tools write to every guest unless told not to; the normal API writes to none. */
function notify(input: {
	sendUpdates?: 'all' | 'externalOnly' | 'none';
	sendNotifications?: boolean;
}) {
	switch (input.sendUpdates) {
		case 'all':
			return 'ALL';
		case 'externalOnly':
			return 'EXTERNAL_ONLY';
		case 'none':
			return 'NONE';
		default:
			return input.sendNotifications ? 'ALL' : 'NONE';
	}
}

const availability = (event: EventInput) =>
	event.transparency === 'transparent'
		? 'AVAILABILITY_FREE'
		: 'AVAILABILITY_BUSY';

function when({ start, end }: EventInput): ToolArgs {
	return start?.date
		? {
				allDay: true,
				startTime: `${start.date}T00:00:00`,
				endTime: `${end?.date}T00:00:00`,
			}
		: {
				startTime: start?.dateTime,
				endTime: end?.dateTime,
				timeZone: start?.timeZone ?? end?.timeZone,
			};
}

const toolGuest = (a: NonNullable<EventInput['attendees']>[number]) =>
	given({
		email: a.email,
		displayName: a.displayName,
		optionalAttendee: a.optional,
		resource: a.resource,
		responseStatus: a.responseStatus,
		additionalGuests: a.additionalGuests,
	});

function settings(event: EventInput): ToolArgs {
	const guest = given({
		guestsCanInviteOthers: event.guestsCanInviteOthers,
		guestsCanModify: event.guestsCanModify,
		guestsCanSeeGuests: event.guestsCanSeeOtherGuests,
	});
	const { reminders } = event;
	return {
		colorId: event.colorId,
		guestPermissions: Object.keys(guest).length > 0 ? guest : undefined,
		// Google refuses "use the default" together with reminders of its own.
		useDefaultReminders: reminders?.overrides?.length
			? undefined
			: reminders?.useDefault,
		overrideReminders: reminders?.overrides?.length
			? reminders.overrides
			: undefined,
	};
}

export const eventsCreate: Operation<'eventsCreate'> = async (ctx, input) => {
	const { event } = input;
	return toEvent(
		await tool<ToolEvent>(ctx, 'create_event', {
			calendarId: input.calendarId,
			summary: event.summary,
			description: event.description,
			location: event.location,
			...when(event),
			attendees: event.attendees?.map(toolGuest),
			recurrenceData: event.recurrence,
			availability: event.transparency && availability(event),
			visibility: event.visibility,
			eventType: event.eventType && EVENT_TYPES[event.eventType],
			...settings(event),
			notificationLevel: notify(input),
		}),
	);
};

const sameTime = (
	a: EventInput['start'],
	b: ToolEvent['start'],
	zone: string,
) =>
	Boolean(a?.date) === Boolean(b?.date) &&
	momentOf(a, zone) === momentOf(b, zone);

const sameRules = (a: string[] = [], b: string[] = []) =>
	JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());

/** The settings that differ from the event's own: an event that was read and sent back changes none. */
function changedSettings(event: EventInput, now: ToolEvent): ToolArgs {
	const next = settings(event);
	const is = now.guestPermissions;
	const guest = next.guestPermissions as typeof is;
	const same = (value: boolean | undefined, was = false) =>
		value === undefined || value === was;
	const reminders = (own: { method?: string; minutes?: number }[] = []) =>
		JSON.stringify(own.map((r) => `${r.method} ${r.minutes}`).sort());
	const sameReminders = next.overrideReminders
		? reminders(event.reminders?.overrides) === reminders(now.overrideReminders)
		: next.useDefaultReminders === undefined ||
			(next.useDefaultReminders ===
				(now.useDefaultReminders ?? !now.overrideReminders?.length) &&
				!now.overrideReminders?.length);
	return {
		colorId: next.colorId === now.colorId ? undefined : next.colorId,
		// Guests may invite others and see each other unless the event says no.
		guestPermissions:
			same(guest?.guestsCanInviteOthers, is?.guestsCanInviteOthers ?? true) &&
			same(guest?.guestsCanModify, is?.guestsCanModify) &&
			same(guest?.guestsCanSeeGuests, is?.guestsCanSeeGuests ?? true)
				? undefined
				: guest,
		...(sameReminders
			? {}
			: {
					useDefaultReminders: next.useDefaultReminders,
					overrideReminders: next.overrideReminders,
				}),
	};
}

/**
 * The normal API replaces the event with the one given; Google's tool changes
 * the fields it is sent. So the event is read, and what differs is sent, in one
 * call: with two, the second could fail after the first has told every guest.
 */
export const eventsUpdate: Operation<'eventsUpdate'> = async (ctx, input) => {
	const { event } = input;
	const now = await readEvent(ctx, input);
	const refuse = (why: string) => new NotCoveredError('events.update', why);
	if (!sameRules(event.recurrence, now.recurrence))
		throw refuse("Google's tool can't change how an event repeats.");
	if (event.status && event.status !== (now.status ?? 'confirmed'))
		throw refuse(
			"Google's tool can't change an event's status. Use events.delete to cancel it.",
		);

	const key = (email: string | undefined) => email?.toLowerCase();
	const before = new Map((now.attendees ?? []).map((a) => [key(a.email), a]));
	const after = new Map((event.attendees ?? []).map((a) => [key(a.email), a]));
	const added = [...after].flatMap(([email, a]) =>
		before.has(email) ? [] : [toolGuest(a)],
	);
	const removed = [...before].flatMap(([email, a]) =>
		after.has(email) || !a.email ? [] : [a.email],
	);
	let answer: ToolArgs | undefined;
	for (const [email, guest] of after) {
		const was = before.get(email);
		if (!was) continue;
		if (
			guest.optional !== undefined &&
			guest.optional !== Boolean(was.optionalAttendee)
		)
			throw refuse("Google's tool can't change whether a guest is optional.");
		const answered = guest.responseStatus ?? was.responseStatus;
		if (answered !== was.responseStatus) {
			if (!was.self)
				throw refuse("Google's tool can't answer for another guest.");
			if (answered === 'needsAction')
				throw refuse("Google's tool can't take an answer back.");
			answer = { responseStatus: answered };
		}
		if ((guest.comment ?? was.comment) !== was.comment) {
			if (!was.self || !answered || answered === 'needsAction')
				throw refuse(
					"Google's tool takes a comment only with your own answer.",
				);
			answer = { responseStatus: answered, responseComment: guest.comment };
		}
		if (
			Boolean(guest.resource ?? was.resource) !== Boolean(was.resource) ||
			(guest.displayName ?? was.displayName) !== was.displayName ||
			(guest.additionalGuests ?? was.additionalGuests ?? 0) !==
				(was.additionalGuests ?? 0)
		)
			throw refuse("Google's tool can't change a guest who is already there.");
	}

	const zone = now.start?.timeZone ?? 'UTC';
	const newZone = event.start?.timeZone ?? event.end?.timeZone;
	const moved =
		!sameTime(event.start, now.start, zone) ||
		!sameTime(event.end, now.end, zone) ||
		// The same moment in another zone: a repeating event then moves with it.
		Boolean(newZone && now.start?.timeZone && newZone !== now.start.timeZone);
	const text = (field: 'summary' | 'description' | 'location') =>
		(event[field] ?? '') === (now[field] ?? '')
			? undefined
			: (event[field] ?? '');
	const changes = given({
		summary: text('summary'),
		description: text('description'),
		location: text('location'),
		...(moved ? when(event) : {}),
		availability:
			(event.transparency === 'transparent') === isBusy(now)
				? availability(event)
				: undefined,
		visibility:
			(event.visibility ?? 'default') === (now.visibility ?? 'default')
				? undefined
				: (event.visibility ?? 'default'),
		...given(changedSettings(event, now)),
		addedAttendees: added.length > 0 ? added : undefined,
		removedAttendeeEmails: removed.length > 0 ? removed : undefined,
	});
	const target = {
		eventId: input.id,
		calendarId: input.calendarId,
		notificationLevel: notify(input),
	};
	const changed = Object.keys(changes).length > 0;
	if (changed && answer)
		throw refuse(
			'Google answers an invitation and changes the event with two tools. Make one call for each.',
		);
	if (changed)
		return toEvent(
			await tool<ToolEvent>(ctx, 'update_event', { ...target, ...changes }),
		);
	if (answer)
		return toEvent(
			await tool<ToolEvent>(ctx, 'respond_to_event', {
				...target,
				...answer,
			}),
		);
	return toEvent(now);
};

export const eventsDelete: Operation<'eventsDelete'> = async (ctx, input) => {
	await tool(ctx, 'delete_event', {
		eventId: input.id,
		calendarId: input.calendarId,
		notificationLevel: notify(input),
	});
};

// ── Free and busy ────────────────────────────────────────────────────────────

/** A calendar with more pages than this in one window is cut off; that is 2,500 events. */
const PAGES_MAX = 10;

async function busyTimes(
	ctx: McpCaller,
	calendarId: string,
	from: number,
	to: number,
): Promise<[number, number][]> {
	const times: [number, number][] = [];
	let pageToken: string | undefined;
	for (let page = 0; page < PAGES_MAX; page++) {
		const answer = await tool<EventPage>(ctx, 'list_events', {
			calendarId,
			startTime: timeIn(from),
			endTime: timeIn(to),
			pageSize: PAGE_MAX,
			pageToken,
			// The other kinds, birthdays and working locations, never block time.
			eventType: ['DEFAULT', 'OUT_OF_OFFICE', 'FOCUS_TIME', 'FROM_GMAIL'],
		});
		const zone = answer.timeZone ?? 'UTC';
		for (const e of answer.events ?? []) {
			const declined = e.attendees?.some(
				(a) => a.self && a.responseStatus === 'declined',
			);
			if (!isBusy(e) || declined || e.status === 'cancelled') continue;
			const start = Math.max(momentOf(e.start, zone), from);
			const end = Math.min(momentOf(e.end, zone), to);
			if (end > start) times.push([start, end]);
		}
		pageToken = answer.nextPageToken;
		if (!pageToken) return times;
	}
	throw new NotCoveredError(
		'calendar.getAvailability',
		'too many events in this time. Ask for a shorter one.',
	);
}

function merged(times: [number, number][]): [number, number][] {
	const out: [number, number][] = [];
	for (const [start, end] of times.sort((a, b) => a[0] - b[0])) {
		const last = out.at(-1);
		if (last && start <= last[1]) last[1] = Math.max(last[1], end);
		else out.push([start, end]);
	}
	return out;
}

export const calendarGetAvailability: Operation<
	'calendarGetAvailability'
> = async (ctx, input) => {
	const from = Date.parse(input.timeMin);
	const to = Date.parse(input.timeMax);
	const calendars = await Promise.all(
		(input.items ?? []).map(async ({ id }) => {
			try {
				const busy = merged(await busyTimes(ctx, id, from, to));
				return [
					id,
					{
						busy: busy.map(([start, end]) => ({
							start: timeIn(start, input.timeZone),
							end: timeIn(end, input.timeZone),
						})),
					},
				] as const;
			} catch (error) {
				// One calendar out of reach is that calendar's answer, as in the normal API.
				const hidden =
					error instanceof ApiError &&
					(error.status === 404 || error.status === 403);
				if (!hidden) throw error;
				return [
					id,
					{ busy: [], errors: [{ domain: 'global', reason: 'notFound' }] },
				] as const;
			}
		}),
	);
	return {
		kind: 'calendar#freeBusy',
		timeMin: timeIn(from),
		timeMax: timeIn(to),
		calendars: Object.fromEntries(calendars),
	};
};
