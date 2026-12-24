// What is inside a calendar file: reading events, working out which days a
// repeating one falls on, and editing one without touching the rest of it.
// Every property the plugin doesn't know stays exactly as Apple wrote it.
import { createHash, randomUUID } from 'node:crypto';
import ICAL from 'ical.js';
import { cleanText, ICloudCalendarError, sameAddress } from './dav';
import type { RawRule } from './recur';
import { ruleDates } from './recur';
import type { When, Zone } from './time';
import {
	DAY,
	format,
	icalTime,
	instant,
	keptZone,
	namedZone,
	onClock,
	readWhen,
	savedAs,
	UTC,
	vtimezone,
	wallOf,
	zoneFor,
	zoneOrThrow,
} from './time';

export type File = ICAL.Component;
type Part = ICAL.Component;

type Person = {
	name: string | null;
	email: string | null;
	/** Apple also invites by phone number. */
	phone: string | null;
};
export type Attendee = Person & {
	response: 'accepted' | 'declined' | 'tentative' | 'needsAction';
	optional: boolean;
	self: boolean;
	/** Whether iCloud's last message reached them. null when it hasn't said. */
	notified: boolean | null;
};

export type CalendarEvent = {
	id: string;
	calendarId: string;
	uid: string | null;
	etag: string | null;
	title: string;
	start: string;
	end: string;
	allDay: boolean;
	timeZone: string | null;
	description: string | null;
	location: string | null;
	url: string | null;
	status: 'confirmed' | 'tentative' | 'cancelled';
	showAs: 'busy' | 'free';
	recurrenceRule: string | null;
	occurrence: string | null;
	alerts: number[];
	organizer: Person | null;
	attendees: Attendee[];
	myResponse: Attendee['response'] | null;
	createdAt: string | null;
	updatedAt: string | null;
};

export type Place = { id: string; calendarId: string; etag: string | null };

const text = (part: Part, name: string): string | null => {
	const value = part.getFirstPropertyValue(name);
	return value === null || value === undefined ? null : String(value) || null;
};

/** For what is nice to know about an event: a value nobody can read is left out, not the event. */
function optional<T>(read: () => T): T | null {
	try {
		return read();
	} catch {
		return null;
	}
}

/** Every calendar in a text: one for an event in iCloud, maybe more in a file from elsewhere. */
export function parseFiles(ics: string): File[] {
	let files: File[];
	try {
		// ICAL.parse returns one calendar as an array that starts with its name, and several as a list of those.
		const parsed = ICAL.parse(ics) as unknown[];
		files = (typeof parsed[0] === 'string' ? [parsed] : parsed).map(
			(one) => new ICAL.Component(one as string[]),
		);
	} catch {
		throw new ICloudCalendarError(
			'This is not a calendar file the plugin can read.',
			'bad_file',
		);
	}
	if (!files.length || files.some(({ name }) => name !== 'vcalendar'))
		throw new ICloudCalendarError(
			'This is not a calendar file (.ics).',
			'bad_file',
		);
	return files;
}

export function parseFile(ics: string): File {
	const [file] = parseFiles(ics);
	if (!file)
		throw new ICloudCalendarError('The calendar file is empty.', 'bad_file');
	return file;
}

/**
 * The file as text. Apple writes a line break inside a parameter as \n and
 * ical.js as ^n, which would change the address behind a map pin.
 */
export function writeFile(file: File): string {
	for (const event of events(file))
		for (const property of event.getAllProperties()) {
			if (!property.name.startsWith('x-apple-')) continue;
			// unknown: the parameters as ical.js stores them, one text or a list each.
			const parameters = (property.toJSON() as unknown[])[1] as Record<
				string,
				unknown
			>;
			for (const [name, value] of Object.entries(parameters))
				if (typeof value === 'string' && value.includes('\n'))
					property.setParameter(name, value.replaceAll('\n', '\\n'));
		}
	return `${file.toString()}\r\n`;
}

const events = (file: File) => file.getAllSubcomponents('vevent');

/** All a part says, whatever the order. iCloud puts lines, and the pieces of a rule, in its own. */
function said(part: Part): string {
	const lines = part.getAllProperties().map((property) => {
		const line = property.toICALString();
		if (property.name !== 'rrule') return line;
		return line
			.replace(/^RRULE:/, '')
			.split(';')
			.sort()
			.join(';');
	});
	return [
		part.name,
		...lines.sort(),
		...part.getAllSubcomponents().map(said).sort(),
	].join('\n');
}

/**
 * Both hold the same events, word for word. iCloud changes nothing in an event
 * but the order, and writes its own zone definitions beside it.
 */
export function sameEvents(a: File, b: File): boolean {
	const written = (file: File) => events(file).map(said).sort().join('\n');
	return written(a) === written(b);
}

export const mainEvent = (file: File) =>
	events(file).find((event) => !event.hasProperty('recurrence-id'));

// ── Times ───────────────────────────────────────────────────────────────────

function whenOf(property: ICAL.Property, file: File, value?: ICAL.Time): When {
	const time = value ?? property.getFirstValue();
	if (!(time instanceof ICAL.Time))
		throw new ICloudCalendarError(
			'The event has an unreadable time.',
			'bad_file',
		);
	if (time.isDate) return { allDay: true, wall: wallOf(time) };
	if (time.zone === ICAL.Timezone.utcTimezone)
		return { allDay: false, wall: wallOf(time), zone: UTC };
	const tzid = property.getFirstParameter('tzid');
	return {
		allDay: false,
		wall: wallOf(time),
		zone: tzid ? zoneFor(tzid, file) : null,
	};
}

function timeOf(part: Part, name: string, file: File): When | null {
	const property = part.getFirstProperty(name);
	return property ? whenOf(property, file) : null;
}

function startOf(part: Part, file: File): When {
	const start = timeOf(part, 'dtstart', file);
	if (!start)
		throw new ICloudCalendarError('The event has no start time.', 'bad_file');
	return start;
}

const sameZone = (a: When, b: When) =>
	!a.allDay && !b.allDay && (a.zone?.id ?? null) === (b.zone?.id ?? null);

function endOf(part: Part, file: File, start: When): When {
	const end = timeOf(part, 'dtend', file);
	if (end) return end;
	const duration = part.getFirstPropertyValue('duration');
	if (duration instanceof ICAL.Duration) return addDuration(start, duration);
	return { ...start, wall: start.wall + (start.allDay ? DAY : 0) };
}

function addDuration(start: When, duration: ICAL.Duration): When {
	const sign = duration.isNegative ? -1 : 1;
	const days = sign * (duration.weeks * 7 + duration.days) * DAY;
	const rest =
		sign *
		(duration.hours * 3600 + duration.minutes * 60 + duration.seconds) *
		1000;
	// Days are counted on the calendar, hours on the clock: they differ when summer time starts.
	if (start.allDay || !start.zone || !rest)
		return { ...start, wall: start.wall + days + rest };
	return onClock(start.zone.toUtc(start.wall + days) + rest, start.zone);
}

/** The end of another date of a series that first runs from `start` to `end`. */
function endFor(part: Part, file: File, start: When, end: When, to: When) {
	// With DTEND every date lasts exactly as long as the first, and DURATION counts
	// its days on the calendar (RFC 5545 section 3.8.5.3). iCloud does the same.
	return part.hasProperty('dtend')
		? moveEnd(start, end, to)
		: endOf(part, file, to);
}

/** The end is read on the clock of the start: always the same one, or one only UTC had a name for. */
const endsLikeStart = (start: When, end: When) =>
	sameZone(start, end) ||
	(!start.allDay && !end.allDay && start.zone !== null && end.zone === UTC);

/** An end moved along with its start, exactly as far from it as before. */
function moveEnd(start: When, end: When, to: When): When {
	// The end of a flight stays in its own zone. Any other goes where the start goes.
	const like = start.allDay || endsLikeStart(start, end) ? to : end;
	if (like.allDay || start.allDay || end.allDay || !start.zone || !end.zone)
		return { ...like, wall: end.wall + (to.wall - start.wall) };
	return onClock(
		instant(to, UTC) + instant(end, UTC) - instant(start, UTC),
		like.zone ?? UTC,
	);
}

function setTime(part: Part, name: string, when: When) {
	part.removeAllProperties(name);
	const property = new ICAL.Property(name);
	const time = icalTime(when.wall, when.allDay);
	if (!when.allDay && when.zone?.id === 'UTC')
		time.zone = ICAL.Timezone.utcTimezone;
	property.setValue(time);
	if (!when.allDay && when.zone && when.zone.id !== 'UTC')
		property.setParameter('tzid', when.zone.id);
	part.addProperty(property);
}

const now = () =>
	({
		allDay: false,
		wall: Math.floor(Date.now() / 1000) * 1000,
		zone: UTC,
	}) as const;

/** Adds the definition of every zone the events name and the file lacks. */
function defineZones(file: File) {
	const defined = new Set(
		file.getAllSubcomponents('vtimezone').map((zone) => text(zone, 'tzid')),
	);
	let added = false;
	for (const event of events(file))
		for (const property of event.getAllProperties()) {
			const tzid = property.getFirstParameter('tzid');
			if (!tzid || defined.has(tzid)) continue;
			const zone = zoneFor(tzid, file);
			if (!zone) continue;
			defined.add(tzid);
			// By the name the event uses for it.
			file.addSubcomponent(
				vtimezone({ ...zone, id: tzid }, startOf(event, file).wall),
			);
			added = true;
		}
	if (!added) return;
	// Definitions go before the events that use them, where every reader looks.
	for (const event of events(file)) {
		file.removeSubcomponent(event);
		file.addSubcomponent(event);
	}
}

// ── Repeating events ────────────────────────────────────────────────────────

export type Occurrence = {
	part: Part;
	start: When;
	end: When;
	/** Which one of a series this is: the start it was planned for. Null for an event that doesn't repeat. */
	planned: When | null;
};

const keyOf = (when: When, fallback: Zone) =>
	when.allDay ? `date ${when.wall}` : `time ${instant(when, fallback)}`;

/** The values of EXDATE or RDATE, of which one property can hold several. */
function listed(part: Part, name: string, file: File): When[] {
	return dated(part, name, file).map(({ start }) => start);
}

/** The same, with the end an added date can bring along (RDATE;VALUE=PERIOD). */
function dated(
	part: Part,
	name: string,
	file: File,
): { start: When; end?: When }[] {
	return part.getAllProperties(name).flatMap((property) =>
		// unknown: ical.js types these as any. Each kind is told apart right below.
		property
			.getValues()
			.flatMap((value: unknown) => {
				if (value instanceof ICAL.Time)
					return [{ start: whenOf(property, file, value) }];
				if (value instanceof ICAL.Period) {
					const start = whenOf(property, file, value.start);
					return [
						{
							start,
							end: value.end
								? whenOf(property, file, value.end)
								: value.duration
									? addDuration(start, value.duration)
									: undefined,
						},
					];
				}
				return [];
			}),
	);
}

/** A rule as ical.js holds it, and the last reading of the event's clock it allows. */
function ruleOf(property: ICAL.Property, start: When) {
	const parsed = property.getFirstValue();
	if (!(parsed instanceof ICAL.Recur))
		throw new ICloudCalendarError(
			'The event has an unreadable repeat rule.',
			'bad_file',
		);
	// unknown: ruleDates checks every value it uses.
	const rule = (property.toJSON() as unknown[])[3] as RawRule;
	return { rule, until: parsed.until ? lastWall(parsed.until, start) : null };
}

/** UNTIL on the event's own clock. A bare date takes in the whole of that day. */
function lastWall(until: ICAL.Time, start: When): number {
	const wall = wallOf(until);
	if (until.isDate) return wall + DAY - 1000;
	if (until.zone === ICAL.Timezone.utcTimezone && !start.allDay && start.zone)
		return start.zone.toWall(wall);
	return wall;
}

/** A date of a series, with its end when that is not the series' own length. */
type Planned = { when: When; until?: When };

/** Planned starts of a series that could touch [from, to). */
function plannedStarts(
	part: Part,
	file: File,
	from: number,
	to: number,
	fallback: Zone,
): Map<string, Planned> {
	const start = startOf(part, file);
	const end = endOf(part, file, start);
	const found = new Map<string, Planned>();
	const add = (when: When, until?: When) => {
		if (instant(when, fallback) < to)
			found.set(keyOf(when, fallback), { when, until });
	};
	add(start);
	// The range on the event's clock, a day wider than any zone can move it.
	const length = Math.max(0, end.wall - start.wall);
	for (const property of part.getAllProperties('rrule')) {
		const { rule, until } = ruleOf(property, start);
		for (const wall of ruleDates(
			rule,
			start.wall,
			from - length - 2 * DAY,
			to + 2 * DAY,
			until,
		))
			add({ ...start, wall });
	}
	for (const extra of dated(part, 'rdate', file)) add(extra.start, extra.end);
	for (const skipped of listed(part, 'exdate', file)) {
		found.delete(keyOf(skipped, fallback));
		// Some apps skip a day of a timed event by its date alone.
		if (skipped.allDay && !start.allDay)
			for (const [key, { when }] of found)
				if (Math.floor(when.wall / DAY) * DAY === skipped.wall)
					found.delete(key);
	}
	return found;
}

/** Everything in the file that touches [from, to), in no particular order. */
export function occurrences(
	file: File,
	from: number,
	to: number,
	fallback: Zone,
): Occurrence[] {
	const found: Occurrence[] = [];
	const touches = (start: When, end: When) => {
		const begins = instant(start, fallback);
		const ends = instant(end, fallback);
		return begins < to && (ends > from || (ends <= begins && begins >= from));
	};
	const changed = new Set<string>();
	for (const part of events(file)) {
		const planned = timeOf(part, 'recurrence-id', file);
		if (!planned) continue;
		changed.add(keyOf(planned, fallback));
		const start = startOf(part, file);
		const end = endOf(part, file, start);
		if (touches(start, end)) found.push({ part, start, end, planned });
	}
	const part = mainEvent(file);
	if (!part) return found;
	const start = startOf(part, file);
	const end = endOf(part, file, start);
	if (!part.hasProperty('rrule') && !part.hasProperty('rdate')) {
		if (touches(start, end)) found.push({ part, start, end, planned: null });
		return found;
	}
	for (const [key, { when, until: own }] of plannedStarts(
		part,
		file,
		from,
		to,
		fallback,
	)) {
		if (changed.has(key)) continue;
		const until = own ?? endFor(part, file, start, end, when);
		if (touches(when, until))
			found.push({ part, start: when, end: until, planned: when });
	}
	return found;
}

// ── Reading ─────────────────────────────────────────────────────────────────

const RESPONSES: Record<string, Attendee['response']> = {
	ACCEPTED: 'accepted',
	DECLINED: 'declined',
	TENTATIVE: 'tentative',
};

/** iCloud often writes a person as an account path and keeps the email or number in a parameter. */
function person(property: ICAL.Property): Person {
	const value = String(property.getFirstValue() ?? '').trim();
	const given = (scheme: string, parameter: string) =>
		(value.toLowerCase().startsWith(scheme)
			? value.slice(scheme.length)
			: property.getFirstParameter(parameter)
		)?.trim() || null;
	return {
		name: property.getFirstParameter('cn')?.trim() || null,
		email: given('mailto:', 'email')?.toLowerCase() ?? null,
		// iCloud puts the country before the number: tel:+IN+919876543210.
		phone: given('tel:', 'x-phone')?.replace(/^\+[A-Z]{2}(?=\+)/i, '') ?? null,
	};
}

const guests = (part: Part) => part.getAllProperties('attendee');
/** `me` holds the owner's addresses as dav.ts spells them. */
function isMe(property: ICAL.Property, me: string[]): boolean {
	const { email } = person(property);
	return (
		me.includes(sameAddress(String(property.getFirstValue() ?? ''))) ||
		(email !== null && me.includes(`mailto:${email}`))
	);
}

/** Someone other than the account's owner is on the event, so iCloud mails them about changes. */
const hasGuests = (part: Part, me: string[]) =>
	guests(part).some((guest) => !isMe(guest, me));
/** The same for any date of a series: one of them can have guests of its own. */
export const anyGuests = (file: File, me: string[]) =>
	events(file).some((part) => hasGuests(part, me));

/** The event belongs to the account's owner, not to someone who invited them. */
export function isOrganizer(file: File, me: string[]): boolean {
	return events(file).every((part) => {
		const organizer = part.getFirstProperty('organizer');
		return !organizer || isMe(organizer, me);
	});
}

/** Minutes before the start, for each date an event falls on. */
type Alerts = (start: When, end: When) => number[];

function alertsOf(part: Part): Alerts {
	/** By what they count from: the start, the end, or nothing but the clock. */
	const before = { start: new Set<number>(), end: new Set<number>() };
	const at = new Set<number>();
	for (const alarm of part.getAllSubcomponents('valarm')) {
		// ACTION:NONE is how Apple writes "no default alert here".
		if (/^none$/i.test(text(alarm, 'action') ?? '')) continue;
		const trigger = optional(() => alarm.getFirstPropertyValue('trigger'));
		if (trigger instanceof ICAL.Time) at.add(wallOf(trigger));
		if (!(trigger instanceof ICAL.Duration)) continue;
		const related = alarm
			.getFirstProperty('trigger')
			?.getFirstParameter('related');
		before[/^end$/i.test(related ?? '') ? 'end' : 'start'].add(
			-trigger.toSeconds() * 1000,
		);
	}
	return (start, end) => {
		const begins = instant(start, UTC);
		const lasts = instant(end, UTC) - begins;
		const all = [
			...before.start,
			...[...before.end].map((ms) => ms - lasts),
			...[...at].map((utc) => begins - utc),
		].map((ms) => Math.round(ms / 60_000));
		return [...new Set(all)].sort((a, b) => a - b);
	};
}

/** SCHEDULE-STATUS (RFC 6638): 1.1 to 2.x is sent or delivered, 3.x to 5.x is not. */
function notified(guest: ICAL.Property): boolean | null {
	const status = guest.getFirstParameter('schedule-status') ?? '';
	if (/^(1\.[1-9]|2)/.test(status)) return true;
	return /^[3-5]/.test(status) ? false : null;
}
/** Before a save, so what iCloud says about it afterwards is not an older answer. */
export function forgetNotified(file: File) {
	for (const part of events(file))
		for (const guest of guests(part)) guest.removeParameter('schedule-status');
}

export function describeEvent(
	{ part, start, end, planned }: Occurrence,
	place: Place,
	file: File,
	me: string[],
	show?: Zone,
	/** Pass the same map for every date of a file: a daily event is then read once, not a thousand times. */
	read: Map<Part, { event: CalendarEvent; alerts: Alerts }> = new Map(),
): CalendarEvent {
	const endsIn = !start.allDay && endsLikeStart(start, end) ? start.zone : null;
	const times = (alerts: Alerts) => ({
		start: format(start, show),
		end: format(end, show ?? endsIn ?? undefined),
		// In UTC, so the value from any list finds the same one again.
		occurrence: planned ? format(planned, UTC) : null,
		alerts: alerts(start, end),
	});
	const known = read.get(part);
	if (known) return { ...known.event, ...times(known.alerts) };
	const attendees = guests(part).map(
		(guest): Attendee => ({
			...person(guest),
			response:
				RESPONSES[guest.getFirstParameter('partstat')?.toUpperCase() ?? ''] ??
				'needsAction',
			optional: /^opt-participant$/i.test(
				guest.getFirstParameter('role') ?? '',
			),
			self: isMe(guest, me),
			notified: notified(guest),
		}),
	);
	const alerts = alertsOf(part);
	const organizer = part.getFirstProperty('organizer');
	const status = text(part, 'status')?.toLowerCase();
	const stamp = (name: string) => optional(() => timeOf(part, name, file));
	const created = stamp('created');
	const updated = stamp('last-modified') ?? stamp('dtstamp');
	const series = mainEvent(file)?.getFirstPropertyValue('rrule');
	const event: CalendarEvent = {
		id: place.id,
		calendarId: place.calendarId,
		uid: text(part, 'uid'),
		etag: place.etag,
		title: text(part, 'summary') ?? '',
		...times(alerts),
		allDay: start.allDay,
		timeZone: start.allDay ? null : (start.zone?.id ?? null),
		description: text(part, 'description'),
		location: text(part, 'location'),
		url: text(part, 'url'),
		status:
			status === 'tentative' || status === 'cancelled' ? status : 'confirmed',
		showAs:
			text(part, 'transp')?.toUpperCase() === 'TRANSPARENT' ? 'free' : 'busy',
		recurrenceRule: series ? String(series) : null,
		organizer: organizer ? person(organizer) : null,
		attendees,
		myResponse: attendees.find((guest) => guest.self)?.response ?? null,
		createdAt: created ? format(created, UTC) : null,
		updatedAt: updated ? format(updated, UTC) : null,
	};
	read.set(part, { event, alerts });
	return event;
}

/** The event itself, or the first of a series, for when no date range picks one. */
export function whole(file: File): Occurrence {
	const part = mainEvent(file) ?? events(file)[0];
	if (!part)
		throw new ICloudCalendarError(
			'There is no event in this calendar item.',
			'bad_file',
		);
	const start = startOf(part, file);
	return {
		part,
		start,
		end: endOf(part, file, start),
		planned: timeOf(part, 'recurrence-id', file),
	};
}

/** One of a series, by the `occurrence` value a list gave. */
export function findOccurrence(file: File, wanted: string): Occurrence {
	const when = readWhen(wanted, 'occurrence', UTC);
	const at = instant(when, UTC);
	const main = mainEvent(file);
	const first = main && startOf(main, file);
	const own = first && !first.allDay && first.zone ? first.zone : UTC;
	const isWanted = (planned: When) =>
		planned.allDay === when.allDay
			? instant(planned, UTC) === at
			: // A day is enough to name one of a timed series.
				when.allDay &&
				!planned.allDay &&
				dayOf((planned.zone ?? own).toWall(instant(planned, UTC))) ===
					when.wall;
	// A date that was changed on its own, however far it has moved since.
	for (const part of events(file)) {
		const planned = timeOf(part, 'recurrence-id', file);
		if (!planned || !isWanted(planned)) continue;
		const start = startOf(part, file);
		return { part, start, end: endOf(part, file, start), planned };
	}
	if (main && first && (main.hasProperty('rrule') || main.hasProperty('rdate')))
		// Only the days around it: a series can have thousands of dates a year.
		for (const { when: planned, until } of plannedStarts(
			main,
			file,
			at - 2 * DAY,
			at + 2 * DAY,
			UTC,
		).values())
			if (isWanted(planned))
				return {
					part: main,
					start: planned,
					end:
						until ??
						endFor(main, file, first, endOf(main, file, first), planned),
					planned,
				};
	throw new ICloudCalendarError(
		'The series has no such occurrence. Use the occurrence value from events.list.',
		'not_found',
	);
}

// ── Writing ─────────────────────────────────────────────────────────────────

export type EventFields = {
	title?: string;
	start?: string;
	end?: string;
	timeZone?: string;
	description?: string | null;
	location?: string | null;
	url?: string | null;
	recurrenceRule?: string | null;
	alerts?: number[];
	showAs?: 'busy' | 'free';
	status?: 'confirmed' | 'tentative' | 'cancelled';
};

const invalid = (message: string) =>
	new ICloudCalendarError(message, 'invalid');

function setText(part: Part, name: string, value: string | null | undefined) {
	if (value === undefined) return;
	part.removeAllProperties(name);
	const clean = value && cleanText(value);
	if (clean) part.addPropertyWithValue(name, clean);
}

const dayOf = (wall: number) => Math.floor(wall / DAY) * DAY;

const RULE_PARTS = new Set(
	'FREQ INTERVAL COUNT UNTIL WKST BYMONTH BYMONTHDAY BYYEARDAY BYWEEKNO BYDAY BYSETPOS BYHOUR BYMINUTE BYSECOND'.split(
		' ',
	),
);
const realDate = (text: string) => {
	const [, year, month, day] =
		/^(\d{4})-?(\d{2})-?(\d{2})(T\d{6}Z?)?$/.exec(text) ?? [];
	const at = new Date(`${year}-${month}-${day}T00:00:00Z`);
	return at.getUTCDate() === Number(day);
};

/** Refuses a start in the second 01:30 of the night the clocks go back, which only UTC can name. */
function checkRepeats(start: When, timeZone: string | undefined) {
	if (
		!start.allDay &&
		start.zone === UTC &&
		timeZone &&
		namedZone(timeZone) !== UTC
	)
		throw invalid(
			'start is in the hour that comes twice when the clocks go back, and a repeating event can only have the first. Start it on another date or at another time.',
		);
}

/** An RRULE a person or an agent wrote, checked and put in the form the RFC asks for. */
function readRule(input: string, start: When, fields: EventFields): ICAL.Recur {
	const value = input
		.trim()
		.toUpperCase()
		.replace(/^RRULE:/, '');
	const parts = value.split(';').map((part) => part.split('='));
	const names = parts.map(([name = '']) => name);
	const until = parts.find(([name]) => name === 'UNTIL')?.[1];
	const wrong = invalid(
		'recurrenceRule is not a repeat rule. Examples: FREQ=DAILY;COUNT=5 or FREQ=WEEKLY;BYDAY=MO,WE;UNTIL=20261231.',
	);
	if (
		!/^[A-Z\d=;,+-]+$/.test(value) ||
		// ical.js drops what it doesn't know, COUNT=0 included, and the event would repeat for ever.
		names.some((name) => !RULE_PARTS.has(name)) ||
		new Set(names).size < names.length ||
		/(COUNT|INTERVAL)=0*(;|$)/.test(value) ||
		(until !== undefined && !realDate(until))
	)
		throw wrong;
	let rule: ICAL.Recur;
	try {
		rule = ICAL.Recur.fromString(value);
	} catch {
		throw wrong;
	}
	if (!['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'].includes(rule.freq))
		throw invalid(
			'recurrenceRule needs FREQ=DAILY, WEEKLY, MONTHLY or YEARLY.',
		);
	if (rule.count && rule.until)
		throw invalid('recurrenceRule can have COUNT or UNTIL, not both.');
	if (!start.allDay && start.zone?.id === 'UTC' && !fields.timeZone)
		throw invalid(
			'A repeating event needs timeZone, such as America/New_York, so it stays at the same hour when the clocks change. Send start with it.',
		);
	checkRepeats(start, fields.timeZone);
	if (rule.until) {
		const { until } = rule;
		if (start.allDay || until.isDate)
			rule.until = untilDay(dayOf(wallOf(until)), start);
		else if (until.zone !== ICAL.Timezone.utcTimezone && start.zone) {
			rule.until = icalTime(start.zone.toUtc(wallOf(until)), false);
			rule.until.zone = ICAL.Timezone.utcTimezone;
		}
	}
	const property = new ICAL.Property('rrule');
	property.setValue(rule);
	// Refuses what the plugin could not list afterwards.
	ruleDates(
		ruleOf(property, start).rule,
		start.wall,
		start.wall,
		start.wall + 1,
		null,
	);
	return rule;
}

function setAlerts(part: Part, minutes: number[]) {
	part.removeAllSubcomponents('valarm');
	for (const before of new Set(minutes)) {
		const alarm = new ICAL.Component('valarm');
		alarm.addPropertyWithValue('uid', randomUUID().toUpperCase());
		alarm.addPropertyWithValue('action', 'DISPLAY');
		alarm.addPropertyWithValue('description', 'Reminder');
		alarm.addPropertyWithValue(
			'trigger',
			ICAL.Duration.fromSeconds(-before * 60),
		);
		part.addSubcomponent(alarm);
	}
}

/** Start and end from what the caller sent and what the event had. */
function readTimes(
	fields: EventFields,
	old: { start: When; end: When } | null,
	repeats: boolean,
): { start: When; end: When } | null {
	if (fields.start === undefined && fields.end === undefined) {
		if (fields.timeZone === undefined) return null;
		throw invalid('To change the time zone, send start (and end) with it.');
	}
	const oldZone = old && !old.start.allDay ? old.start.zone : null;
	const zone = fields.timeZone ? zoneOrThrow(fields.timeZone) : oldZone;
	const start =
		fields.start !== undefined
			? readWhen(fields.start, 'start', zone)
			: old?.start;
	if (!start) throw invalid('start is needed.');
	let end: When;
	if (fields.end !== undefined) {
		// A flight ends in another zone than it starts in, unless the caller names one.
		const own =
			old && !old.end.allDay && !endsLikeStart(old.start, old.end)
				? old.end.zone
				: null;
		end = readWhen(fields.end, 'end', fields.timeZone ? zone : (own ?? zone));
	} else if (old && old.start.allDay === start.allDay)
		end = moveEnd(old.start, old.end, start);
	else if (start.allDay) end = { ...start, wall: start.wall + DAY };
	else end = onClock(instant(start, UTC) + 60 * 60_000, start.zone ?? UTC);
	if (start.allDay !== end.allDay)
		throw invalid('start and end must both be dates or both be times.');
	if (start.allDay && end.wall === start.wall)
		end = { ...end, wall: end.wall + DAY };
	if (instant(end, UTC) < instant(start, UTC))
		throw invalid('end is before start.');
	// Without a timeZone from the caller, the event stays in the one it has.
	return fields.timeZone
		? { start: savedAs(start, repeats), end: savedAs(end, repeats) }
		: { start, end };
}

function applyFields(part: Part, fields: EventFields, file: File) {
	setText(part, 'summary', fields.title);
	setText(part, 'description', fields.description);
	if (fields.description !== undefined)
		// The formatted copy Outlook and Apple keep beside the text would still show the old words.
		part.removeAllProperties('x-alt-desc');
	if (fields.location !== undefined) {
		setText(part, 'location', fields.location);
		// Apple's pin on the map and travel time belong to the old place.
		for (const name of [
			'geo',
			'x-apple-structured-location',
			'x-apple-travel-start',
			'x-apple-travel-duration',
			'x-apple-travel-advisory-behavior',
		])
			part.removeAllProperties(name);
	}
	// ical.js writes a URL as it is, so a line break in one would start a new property.
	setText(part, 'url', fields.url && cleanText(fields.url).replace(/\s/g, ''));
	if (fields.showAs)
		part.updatePropertyWithValue(
			'transp',
			fields.showAs === 'free' ? 'TRANSPARENT' : 'OPAQUE',
		);
	if (fields.status)
		part.updatePropertyWithValue('status', fields.status.toUpperCase());
	if (fields.alerts) setAlerts(part, fields.alerts);
	const stamp = now();
	setTime(part, 'dtstamp', stamp);
	setTime(part, 'last-modified', stamp);
	defineZones(file);
}

const bumpSequence = (part: Part) =>
	part.updatePropertyWithValue(
		'sequence',
		Number(part.getFirstPropertyValue('sequence') ?? 0) + 1,
	);

function newFile(): File {
	const file = new ICAL.Component('vcalendar');
	file.addPropertyWithValue('version', '2.0');
	file.addPropertyWithValue('prodid', '-//Corsair//iCloud Calendar//EN');
	file.addPropertyWithValue('calscale', 'GREGORIAN');
	return file;
}

export function createFile(
	fields: EventFields & { title: string; start: string },
	uid: string,
): File {
	const times = readTimes(fields, null, Boolean(fields.recurrenceRule));
	if (!times) throw invalid('start is needed.');
	const file = newFile();
	const part = new ICAL.Component('vevent');
	file.addSubcomponent(part);
	part.addPropertyWithValue('uid', uid);
	setTime(part, 'created', now());
	setTime(part, 'dtstart', times.start);
	setTime(part, 'dtend', times.end);
	if (fields.recurrenceRule) {
		part.addPropertyWithValue(
			'rrule',
			readRule(fields.recurrenceRule, times.start, fields),
		);
	}
	part.addPropertyWithValue('sequence', 0);
	applyFields(
		part,
		// Apple's own apps show a whole-day event as free unless told otherwise.
		{
			...fields,
			showAs: fields.showAs ?? (times.start.allDay ? 'free' : 'busy'),
		},
		file,
	);
	return file;
}

/** Rules that tie a series to certain days, which a move to another day would contradict. */
const pinsDays = (rule: ICAL.Recur) =>
	['BYDAY', 'BYMONTHDAY', 'BYMONTH', 'BYYEARDAY', 'BYWEEKNO'].some(
		(name) => rule.getComponent(name).length > 0,
	);

/** The last day a series can fall on, on the event's own clock. */
function lastDay(until: ICAL.Time, start: When): number {
	const last = lastWall(until, start);
	const day = dayOf(last);
	// Ending at 08:00 leaves out a 09:00 event that day.
	return last - day >= start.wall - dayOf(start.wall) ? day : day - DAY;
}

/** An UNTIL that ends a series with this day, in the form the RFC wants for its start. */
function untilDay(day: number, start: When): ICAL.Time {
	if (start.allDay) return icalTime(day, true);
	const last = day + DAY - 1000;
	const until = icalTime(start.zone ? start.zone.toUtc(last) : last, false);
	if (start.zone) until.zone = ICAL.Timezone.utcTimezone;
	return until;
}

/** Changes the event, or the whole series. */
export function updateSeries(file: File, fields: EventFields) {
	const { part, start: oldStart, end: oldEnd } = whole(file);
	const rrule = part.getFirstPropertyValue('rrule');
	const oldRule = rrule instanceof ICAL.Recur ? rrule : null;
	const times = readTimes(
		fields,
		{ start: oldStart, end: oldEnd },
		fields.recurrenceRule === undefined
			? oldRule !== null
			: fields.recurrenceRule !== null,
	);
	const start = times?.start ?? oldStart;
	const newRule = fields.recurrenceRule
		? readRule(fields.recurrenceRule, start, fields)
		: null;
	const exceptions =
		events(file).filter((event) => event.hasProperty('recurrence-id')).length +
		listed(part, 'exdate', file).length +
		listed(part, 'rdate', file).length;
	const moved = times !== null && times.start.wall !== oldStart.wall;
	const rezoned =
		times !== null &&
		(times.start.allDay !== oldStart.allDay ||
			(!sameZone(times.start, oldStart) && !oldStart.allDay));
	if (exceptions && (fields.recurrenceRule !== undefined || rezoned))
		throw invalid(
			`This series has ${exceptions} changed or skipped date(s) that would no longer match. Change single dates with occurrence, or create a new series and delete this one.`,
		);
	if (moved && dated(part, 'rdate', file).some(({ end }) => end))
		throw invalid(
			'This series has added dates with a length of their own, which the plugin cannot move. Change single dates with occurrence.',
		);
	if (oldRule && fields.recurrenceRule === undefined) {
		checkRepeats(
			start,
			fields.timeZone ?? (oldStart.allDay ? undefined : oldStart.zone?.id),
		);
		const day = dayOf(start.wall);
		const property = part.getFirstProperty('rrule');
		if (
			day !== dayOf(oldStart.wall) &&
			property &&
			// Days the rule names can't follow, and a later date of the series was
			// most likely meant as "that one", not as a new beginning for all.
			(pinsDays(oldRule) ||
				ruleDates(
					ruleOf(property, oldStart).rule,
					oldStart.wall,
					day,
					day + DAY,
					null,
				).length)
		)
			throw invalid(
				`Without occurrence, start is the first date of the whole series, now ${format(oldStart)}. To change the hour of every date, send start on that first day. To change one date, send its occurrence. To move the series to other days, send recurrenceRule with start.`,
			);
	}
	if (times) {
		setTime(part, 'dtstart', times.start);
		part.removeAllProperties('duration');
		setTime(part, 'dtend', times.end);
	}
	if (times && moved && exceptions)
		shiftExceptions(file, part, oldStart, start);
	if (fields.recurrenceRule !== undefined) {
		part.removeAllProperties('rrule');
		if (newRule) part.addPropertyWithValue('rrule', newRule);
	} else if (times && oldRule?.until && (moved || rezoned)) {
		oldRule.until = untilDay(
			lastDay(oldRule.until, oldStart) +
				dayOf(start.wall) -
				dayOf(oldStart.wall),
			start,
		);
		part.updatePropertyWithValue('rrule', oldRule);
	}
	if (times || fields.recurrenceRule !== undefined) bumpSequence(part);
	applyFields(part, fields, file);
}

/** When a series moves by two hours, its skipped and changed dates are named by the new hour. */
function shiftExceptions(file: File, main: Part, from: When, to: When) {
	const by = to.wall - from.wall;
	const move = (when: When): When => {
		// A bare date moves by whole days: from 09:30 to 08:30 is still the same one.
		if (when.allDay)
			return { ...when, wall: when.wall + dayOf(to.wall) - dayOf(from.wall) };
		if (from.allDay || !from.zone || !when.zone || sameZone(from, when))
			return { ...when, wall: when.wall + by };
		// Written in another zone, often UTC, where the same hour of the series is not
		// always the same time. So it moves on the series' own clock.
		const wall = from.zone.toWall(instant(when, UTC)) + by;
		return onClock(from.zone.toUtc(wall), when.zone);
	};
	for (const name of ['exdate', 'rdate']) {
		const dates = listed(main, name, file);
		main.removeAllProperties(name);
		for (const date of dates) addDate(main, name, move(date));
	}
	for (const event of events(file)) {
		const planned = timeOf(event, 'recurrence-id', file);
		if (planned) setTime(event, 'recurrence-id', move(planned));
	}
}

function addDate(part: Part, name: string, when: When) {
	// setTime replaces what is there, and a part can hold many of these.
	const holder = new ICAL.Component('vevent');
	setTime(holder, name, when);
	const property = holder.getFirstProperty(name);
	if (property) part.addProperty(property);
}

/** Changes one date of a series and leaves the others as they are. */
export function updateOccurrence(
	file: File,
	wanted: string,
	fields: EventFields,
) {
	if (fields.recurrenceRule !== undefined)
		throw invalid('One occurrence has no recurrenceRule of its own.');
	const found = findOccurrence(file, wanted);
	if (!found.planned) throw invalid('This event does not repeat.');
	let { part } = found;
	if (!part.hasProperty('recurrence-id')) {
		part = new ICAL.Component(
			// A deep copy: ical.js reads the same nested arrays it writes.
			structuredClone(found.part.toJSON()),
		);
		for (const name of ['rrule', 'exdate', 'rdate', 'duration', 'created'])
			part.removeAllProperties(name);
		setTime(part, 'created', now());
		setTime(part, 'recurrence-id', found.planned);
		setTime(part, 'dtstart', found.start);
		setTime(part, 'dtend', found.end);
		file.addSubcomponent(part);
	}
	const times = readTimes(
		fields,
		{ start: found.start, end: found.end },
		false,
	);
	if (times) {
		setTime(part, 'dtstart', times.start);
		part.removeAllProperties('duration');
		setTime(part, 'dtend', times.end);
		bumpSequence(part);
	}
	applyFields(part, fields, file);
}

/** Takes one date out of a series. */
export function removeOccurrence(file: File, wanted: string) {
	const found = findOccurrence(file, wanted);
	const main = mainEvent(file);
	if (!found.planned || !main) throw invalid('This event does not repeat.');
	if (found.part !== main) file.removeSubcomponent(found.part);
	addDate(main, 'exdate', found.planned);
	bumpSequence(main);
	const stamp = now();
	setTime(main, 'dtstamp', stamp);
	setTime(main, 'last-modified', stamp);
}

/** A name as a parameter: one line, and no quote marks, which iCalendar cannot hold there. */
const parameter = (value: string) =>
	cleanText(value).replace(/\s+/g, ' ').replaceAll('"', "'").trim();
const mailto = (email: string) => `mailto:${email}`;

/** Adds guests to the event and every changed date of it. Returns how many are new. */
export function addGuests(
	file: File,
	people: { email: string; name?: string; optional?: boolean }[],
	me: { addresses: string[]; organizer: string | null; name: string | null },
): number {
	const own = me.organizer;
	if (!own)
		throw new ICloudCalendarError(
			'iCloud does not say from which address this account sends invitations, so nothing was saved and nobody was invited.',
			'no_address',
		);
	const added = new Set<string>();
	for (const part of events(file)) {
		// Also when it names the owner by email: iCloud then saves the guests and tells nobody.
		const organizer =
			part.getFirstProperty('organizer') ??
			part.addProperty(new ICAL.Property('organizer'));
		organizer.setValue(own);
		if (me.name) organizer.setParameter('cn', parameter(me.name));
		const known = new Set(guests(part).map((guest) => person(guest).email));
		const add = (
			address: string,
			parameters: Record<string, string | undefined>,
		) => {
			const guest = new ICAL.Property('attendee');
			guest.setValue(address);
			for (const [name, value] of Object.entries(parameters))
				if (value) guest.setParameter(name, parameter(value));
			part.addProperty(guest);
		};
		if (!guests(part).some((guest) => isMe(guest, me.addresses)))
			add(own, {
				cn: me.name ?? undefined,
				role: 'CHAIR',
				partstat: 'ACCEPTED',
				cutype: 'INDIVIDUAL',
			});
		for (const { email, name, optional } of people) {
			const address = email.trim().toLowerCase();
			if (known.has(address) || me.addresses.includes(mailto(address)))
				continue;
			known.add(address);
			added.add(address);
			add(mailto(address), {
				cn: name,
				role: optional ? 'OPT-PARTICIPANT' : 'REQ-PARTICIPANT',
				partstat: 'NEEDS-ACTION',
				cutype: 'INDIVIDUAL',
				rsvp: 'TRUE',
			});
		}
		bumpSequence(part);
		applyFields(part, {}, file);
	}
	return added.size;
}

export function removeGuests(file: File, emails: string[], me: string[]) {
	const leaving = new Set(emails.map((email) => email.trim().toLowerCase()));
	const removed = new Set<string>();
	for (const part of events(file)) {
		for (const guest of guests(part)) {
			const { email } = person(guest);
			if (!email || !leaving.has(email) || isMe(guest, me)) continue;
			removed.add(email);
			part.removeProperty(guest);
		}
		if (!hasGuests(part, me)) {
			// With nobody left it is a plain event again.
			part.removeAllProperties('attendee');
			part.removeAllProperties('organizer');
		}
		bumpSequence(part);
		applyFields(part, {}, file);
	}
	return removed.size;
}

/** Sets the account owner's own answer on the event and every changed date. */
export function answer(
	file: File,
	response: 'accepted' | 'declined' | 'tentative',
	me: string[],
) {
	let found = false;
	for (const part of events(file))
		for (const guest of guests(part)) {
			if (!isMe(guest, me)) continue;
			found = true;
			guest.setParameter('partstat', response.toUpperCase());
			guest.removeParameter('rsvp');
		}
	if (!found)
		throw new ICloudCalendarError(
			'You are not on the guest list of this event, so there is nothing to answer.',
			'not_invited',
		);
}

/**
 * A uid for an event that came without one: made of what the event says, so the
 * same file gives the same one every time. DTSTAMP only says when it was exported.
 */
function uidFor(event: Part, seen: Map<string, number>): string {
	const copy = new ICAL.Component(structuredClone(event.toJSON()));
	copy.removeAllProperties('dtstamp');
	const content = copy.toString();
	// The same event twice in one file is two events.
	const nth = (seen.get(content) ?? 0) + 1;
	seen.set(content, nth);
	return createHash('sha256')
		.update(`${nth} ${content}`)
		.digest('hex')
		.slice(0, 32)
		.toUpperCase();
}

type Source = { event: Part; file: File };
type ToImport = {
	uid: string;
	title: string;
	/** Throws for an event that can't be read, which is no reason to lose the others. */
	make: () => File;
};

/** The events of a file from elsewhere, each as CalDAV stores it: one uid, one file. */
export function splitForImport(files: File[], most: number): ToImport[] {
	const byUid = new Map<string, Source[]>();
	const seen = new Map<string, number>();
	for (const file of files)
		for (const event of events(file)) {
			const uid = text(event, 'uid') ?? uidFor(event, seen);
			const sources = byUid.get(uid);
			if (sources) sources.push({ event, file });
			else byUid.set(uid, [{ event, file }]);
		}
	if (byUid.size > most)
		throw invalid(
			`The file has ${byUid.size} events. Import ${most} at most in one call.`,
		);
	return [...byUid].map(([uid, sources]) => {
		const main =
			sources.find(({ event }) => !event.hasProperty('recurrence-id')) ??
			sources[0];
		return {
			uid,
			title: (main && text(main.event, 'summary')) ?? '',
			make: () => {
				try {
					return fileFor(uid, sources);
				} catch (error) {
					if (error instanceof ICloudCalendarError) throw error;
					// ical.js throws plain errors, and for a bad date only once it is used.
					throw new ICloudCalendarError(
						'The plugin could not read this event.',
						'bad_file',
					);
				}
			},
		};
	});
}

/** Outlook's own names. iCloud knows these (134 of 138, measured 2026-12-24), history and all. */
const OUTLOOK_ZONE =
	/^(?!Volgograd|Qyzylorda|South Sudan|Yukon)(.+ Standard Time( \(Mexico\))?|Russia Time Zone \d+|UTC[+-]\d\d)$/;

/**
 * iCloud throws away the definition of a zone it has no name for, and the event
 * would lose its real time. So a zone the file made up becomes one with a name and
 * the same clock, or UTC when there is none and the event is on a single date.
 */
function nameZones(event: Part, file: File, repeats: boolean, into: File) {
	const from = instant(startOf(event, file), UTC);
	// A copy of the list: setTime takes the property out and puts a new one at the end.
	for (const property of [...event.getAllProperties()]) {
		const tzid = property.getFirstParameter('tzid');
		const zone = tzid ? zoneFor(tzid, file) : null;
		if (!tzid || !zone || zone === UTC) continue;
		const named = keptZone(zone, from);
		if (named) property.setParameter('tzid', named.id);
		else if (OUTLOOK_ZONE.test(tzid)) {
			// Outlook writes only today's rules beside the name. For an old event the name
			// is right, and iCloud puts the zone's real history in place of the rules.
			const own = definitionOf(tzid, file);
			if (own && !definitionOf(tzid, into))
				into.addSubcomponent(new ICAL.Component(structuredClone(own.toJSON())));
		} else if (repeats)
			throw new ICloudCalendarError(
				'This event repeats in a time zone iCloud does not know, and no other one has the same clock on all its dates. Give it one like America/New_York.',
				'bad_file',
			);
		else if (['dtstart', 'dtend'].includes(property.name)) {
			const utc = instant(whenOf(property, file), UTC);
			setTime(event, property.name, { allDay: false, wall: utc, zone: UTC });
		}
	}
}
const definitionOf = (tzid: string, file: File) =>
	file
		.getAllSubcomponents('vtimezone')
		.find((zone) => text(zone, 'tzid') === tzid);

/** What would make iCloud mail someone is taken off: guests, the organizer and email alerts. */
function fileFor(uid: string, sources: Source[]): File {
	const one = newFile();
	const repeats = sources.some(({ event }) =>
		['rrule', 'rdate', 'recurrence-id'].some((name) => event.hasProperty(name)),
	);
	for (const { event, file } of sources) {
		const copy = new ICAL.Component(structuredClone(event.toJSON()));
		copy.removeAllProperties('attendee');
		copy.removeAllProperties('organizer');
		for (const alarm of copy.getAllSubcomponents('valarm'))
			if (/^email$/i.test(text(alarm, 'action') ?? ''))
				copy.removeSubcomponent(alarm);
		copy.updatePropertyWithValue('uid', uid);
		// Also says so when there is no start, where iCloud would refuse it without a word.
		nameZones(copy, file, repeats, one);
		one.addSubcomponent(copy);
		if (!copy.hasProperty('dtstamp')) setTime(copy, 'dtstamp', now());
	}
	defineZones(one);
	return one;
}
