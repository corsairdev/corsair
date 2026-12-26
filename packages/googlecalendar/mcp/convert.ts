import type { Attendee, Event, EventDateTime, Reminder } from '../types';

type Codes = { codes?: { codeType?: string; value?: string }[]; uri?: string };

/** An event as Google's Calendar MCP server returns it. */
export type ToolEvent = {
	id?: string;
	status?: string;
	htmlLink?: string;
	created?: string;
	updated?: string;
	summary?: string;
	description?: string;
	location?: string;
	colorId?: string;
	creator?: { email?: string; displayName?: string; self?: boolean };
	organizer?: { email?: string; displayName?: string; self?: boolean };
	start?: EventDateTime;
	end?: EventDateTime;
	recurrence?: string[];
	recurringEventId?: string;
	originalStartTime?: EventDateTime;
	transparency?: string;
	availability?: string;
	visibility?: string;
	eventType?: string;
	attendees?: (Omit<Attendee, 'optional' | 'responseStatus'> & {
		optionalAttendee?: boolean;
		responseStatus?: string;
	})[];
	guestPermissions?: {
		guestsCanInviteOthers?: boolean;
		guestsCanModify?: boolean;
		guestsCanSeeGuests?: boolean;
	};
	useDefaultReminders?: boolean;
	overrideReminders?: { method?: string; minutes?: number }[];
	attachments?: { fileUrl?: string; title?: string }[];
	conferenceUrl?: string;
	conferenceData?: {
		solutionName?: string;
		joiningNotesText?: string;
		videoEntryPoint?: Codes;
		moreDetailsEntryPoint?: Codes;
		sipEntryPoint?: Codes;
		phoneEntryPoints?: {
			phoneNumber?: string;
			regionCode?: string;
			codes?: Codes['codes'];
		}[];
	};
};

export const EVENT_TYPES = {
	default: 'DEFAULT',
	outOfOffice: 'OUT_OF_OFFICE',
	focusTime: 'FOCUS_TIME',
	workingLocation: 'WORKING_LOCATION',
	birthday: 'BIRTHDAY',
	fromGmail: 'FROM_GMAIL',
} as const;

export const isBusy = (e: ToolEvent) =>
	e.availability
		? e.availability !== 'AVAILABILITY_FREE'
		: e.transparency !== 'transparent';

function present<T extends object>(value: T): T {
	return Object.fromEntries(
		Object.entries(value).filter(([, v]) => v !== undefined),
	) as T;
}

/** The kinds of code a meeting can ask for, by their names in the normal API. */
const CODE_FIELDS: Record<string, string> = {
	ACCESS_CODE: 'accessCode',
	MEETING_CODE: 'meetingCode',
	PASSCODE: 'passcode',
	PASSWORD: 'password',
	PIN: 'pin',
};

function conference(e: ToolEvent): Event['conferenceData'] {
	const c = e.conferenceData;
	if (!c) return undefined;
	const named = (codes: Codes['codes'] = []) =>
		Object.fromEntries(
			codes.flatMap(({ codeType, value }) => {
				const field = CODE_FIELDS[codeType ?? ''];
				return field && value ? [[field, value]] : [];
			}),
		);
	const point = (entryPointType: string, p: Codes | undefined) =>
		p?.uri ? [{ entryPointType, uri: p.uri, ...named(p.codes) }] : [];
	return present({
		entryPoints: [
			...point('video', c.videoEntryPoint),
			...(c.phoneEntryPoints ?? []).map((p) =>
				present({
					entryPointType: 'phone',
					uri: p.phoneNumber && `tel:${p.phoneNumber}`,
					label: p.phoneNumber,
					...named(p.codes),
				}),
			),
			...point('sip', c.sipEntryPoint),
			...point('more', c.moreDetailsEntryPoint),
		],
		conferenceSolution: c.solutionName ? { name: c.solutionName } : undefined,
		notes: c.joiningNotesText,
	});
}

export function toEvent(e: ToolEvent): Event {
	const type = Object.entries(EVENT_TYPES).find(
		([, name]) => name === e.eventType,
	)?.[0] as Event['eventType'];
	const guests = e.guestPermissions;
	const hasReminders =
		e.useDefaultReminders !== undefined || e.overrideReminders !== undefined;
	return present<Event>({
		id: e.id,
		status: e.status as Event['status'],
		htmlLink: e.htmlLink,
		created: e.created,
		updated: e.updated,
		summary: e.summary,
		description: e.description,
		location: e.location,
		colorId: e.colorId,
		creator: e.creator,
		organizer: e.organizer,
		start: e.start,
		end: e.end,
		recurrence: e.recurrence,
		recurringEventId: e.recurringEventId,
		originalStartTime: e.originalStartTime,
		// As the normal API, which leaves out the usual "opaque".
		transparency: isBusy(e) ? undefined : 'transparent',
		visibility:
			e.visibility === 'default'
				? undefined
				: (e.visibility as Event['visibility']),
		attendees: e.attendees?.map(
			({ optionalAttendee, responseStatus, ...attendee }) =>
				present({
					...attendee,
					optional: optionalAttendee,
					responseStatus: responseStatus as Attendee['responseStatus'],
				}),
		),
		hangoutLink: e.conferenceUrl,
		conferenceData: conference(e),
		attachments: e.attachments,
		reminders: hasReminders
			? present({
					useDefault: e.useDefaultReminders ?? false,
					overrides: e.overrideReminders as Reminder[] | undefined,
				})
			: undefined,
		guestsCanInviteOthers: guests?.guestsCanInviteOthers,
		guestsCanModify: guests?.guestsCanModify,
		guestsCanSeeOtherGuests: guests?.guestsCanSeeGuests,
		eventType: type,
	});
}

// ── Time ─────────────────────────────────────────────────────────────────────

/** How far `zone` is ahead of UTC at a moment, in milliseconds. */
function offsetAt(ms: number, zone: string): number {
	const parts = Object.fromEntries(
		new Intl.DateTimeFormat('en-US', {
			timeZone: zone,
			hourCycle: 'h23',
			year: 'numeric',
			month: 'numeric',
			day: 'numeric',
			hour: 'numeric',
			minute: 'numeric',
			second: 'numeric',
		})
			.formatToParts(ms)
			.map((p) => [p.type, Number(p.value)]),
	) as Record<string, number>;
	const {
		year = 0,
		month = 1,
		day = 1,
		hour = 0,
		minute = 0,
		second = 0,
	} = parts;
	const local = Date.UTC(year, month - 1, day, hour, minute, second);
	return local - Math.floor(ms / 1000) * 1000;
}

/** The moment an event's start or end names. A whole day starts at midnight in the calendar's zone. */
export function momentOf(
	time: EventDateTime | undefined,
	calendarZone: string,
): number {
	if (time?.dateTime && /(Z|[+-]\d{2}:?\d{2})$/i.test(time.dateTime))
		return Date.parse(time.dateTime);
	const local = Date.parse(`${time?.dateTime ?? `${time?.date}T00:00:00`}Z`);
	const zone = (time?.dateTime && time.timeZone) || calendarZone;
	// The zone's offset at the local time, read again at the moment it gives: they differ next to a clock change.
	const guess = local - offsetAt(local, zone);
	return local - offsetAt(guess, zone);
}

/** The event with its times written in `zone`, as the normal API does for a caller that names one. */
export function inZone(event: Event, zone: string): Event {
	const local = (time: EventDateTime | undefined) =>
		time?.dateTime
			? { ...time, dateTime: timeIn(momentOf(time, zone), zone) }
			: time;
	return present({
		...event,
		start: local(event.start),
		end: local(event.end),
		originalStartTime: local(event.originalStartTime),
	});
}

/** RFC 3339 in `zone`, or in UTC with a Z. */
export function timeIn(ms: number, zone?: string): string {
	if (!zone || zone === 'UTC')
		return new Date(ms).toISOString().replace('.000Z', 'Z');
	const offset = offsetAt(ms, zone);
	const minutes = Math.abs(offset) / 60_000;
	const two = (n: number) => String(Math.floor(n)).padStart(2, '0');
	return `${new Date(ms + offset).toISOString().slice(0, 19)}${offset < 0 ? '-' : '+'}${two(minutes / 60)}:${two(minutes % 60)}`;
}
