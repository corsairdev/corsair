// What is inside a calendar file: reading events, working out which days a
// repeating one falls on, and editing one without touching the rest of it.
// Every property the plugin doesn't know stays exactly as Apple wrote it.
import { randomUUID } from 'node:crypto';
import ICAL from 'ical.js';
import { ICloudCalendarError, sameAddress } from './dav';
import type { When, Zone } from './time';
import {
	DAY,
	format,
	icalTime,
	instant,
	readWhen,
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

export function parseFile(ics: string): File {
	let file: File;
	try {
		// ICAL.parse returns one calendar as an array that starts with its name, and several as a list of those.
		const parsed = ICAL.parse(ics) as unknown[];
		file = new ICAL.Component(
			(typeof parsed[0] === 'string' ? parsed : parsed[0]) as string[],
		);
	} catch {
		throw new ICloudCalendarError(
			'This is not a calendar file the plugin can read.',
			'bad_file',
		);
	}
	if (file.name !== 'vcalendar')
		throw new ICloudCalendarError(
			'This is not a calendar file (.ics).',
			'bad_file',
		);
	return file;
}

const events = (file: File) => file.getAllSubcomponents('vevent');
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
	if (duration instanceof ICAL.Duration) {
		const sign = duration.isNegative ? -1 : 1;
		const days = sign * (duration.weeks * 7 + duration.days) * DAY;
		const rest =
			sign *
			(duration.hours * 3600 + duration.minutes * 60 + duration.seconds) *
			1000;
		// Days are counted on the calendar, hours on the clock: they differ when summer time starts.
		if (start.allDay || !start.zone || !rest)
			return { ...start, wall: start.wall + days + rest };
		return {
			...start,
			wall: start.zone.toWall(start.zone.toUtc(start.wall + days) + rest),
		};
	}
	return { ...start, wall: start.wall + (start.allDay ? DAY : 0) };
}

/** The end that belongs to another start of the same event. */
function moveEnd(start: When, end: When, to: When): When {
	if (start.allDay || sameZone(start, end) || !start.zone)
		return { ...end, wall: end.wall + (to.wall - start.wall) };
	const length = instant(end, UTC) - instant(start, UTC);
	const utc = instant(to, UTC) + length;
	return end.allDay
		? { ...end, wall: end.wall + (to.wall - start.wall) }
		: { ...end, wall: (end.zone ?? UTC).toWall(utc) };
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
			file.addSubcomponent(vtimezone(zone, startOf(event, file).wall));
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

/** Enough for thirty years of a daily event. */
const MAX_STEPS = 12_000;

const keyOf = (when: When, fallback: Zone) =>
	when.allDay ? `date ${when.wall}` : `time ${instant(when, fallback)}`;

/** The values of EXDATE or RDATE, of which one property can hold several. */
function listed(part: Part, name: string, file: File): When[] {
	return part.getAllProperties(name).flatMap((property) =>
		property.getValues().flatMap((value: unknown) => {
			if (value instanceof ICAL.Time) return [whenOf(property, file, value)];
			// RDATE can also give a period. Its start is what counts here.
			if (value instanceof ICAL.Period)
				return [whenOf(property, file, value.start)];
			return [];
		}),
	);
}

function ruleFor(property: ICAL.Property, start: When): ICAL.Recur {
	const rule = property.getFirstValue();
	if (!(rule instanceof ICAL.Recur))
		throw new ICloudCalendarError(
			'The event has an unreadable repeat rule.',
			'bad_file',
		);
	const copy = rule.clone();
	if (copy.until) {
		// Count in the event's own clock: an UNTIL in UTC is moved onto it first.
		let last = wallOf(copy.until);
		if (start.allDay) last = Math.floor(last / DAY) * DAY;
		else if (copy.until.isDate) last += DAY - 1000;
		else if (copy.until.zone === ICAL.Timezone.utcTimezone && start.zone)
			last = start.zone.toWall(last);
		copy.until = icalTime(last, start.allDay);
	}
	return copy;
}

/** Planned starts of a series that could touch [from, to). */
function plannedStarts(
	part: Part,
	file: File,
	from: number,
	to: number,
	fallback: Zone,
): Map<string, When> {
	const start = startOf(part, file);
	const end = endOf(part, file, start);
	const found = new Map<string, When>();
	const add = (when: When) => {
		if (instant(when, fallback) < to) found.set(keyOf(when, fallback), when);
	};
	add(start);
	for (const property of part.getAllProperties('rrule')) {
		const rule = ruleFor(property, start);
		let first = start.wall;
		const step =
			rule.freq === 'DAILY' ? DAY : rule.freq === 'WEEKLY' ? 7 * DAY : 0;
		if (step && !rule.count) {
			// Skip the years before the range in whole steps, so an old daily event stays quick.
			const length = Math.max(0, end.wall - start.wall);
			const behind = from - length - 2 * DAY - first;
			const period = step * (rule.interval || 1);
			if (behind > period) first += Math.floor(behind / period) * period;
		}
		const iterator = rule.iterator(icalTime(first, start.allDay));
		for (let steps = 0; ; steps++) {
			if (steps > MAX_STEPS)
				throw new ICloudCalendarError(
					'The event repeats too often to list in full.',
					'bad_file',
				);
			const next = iterator.next();
			if (!next) break;
			const when = { ...start, wall: wallOf(next) };
			if (instant(when, fallback) >= to) break;
			add(when);
		}
	}
	for (const extra of listed(part, 'rdate', file)) add(extra);
	for (const skipped of listed(part, 'exdate', file)) {
		found.delete(keyOf(skipped, fallback));
		// Some apps skip a day of a timed event by its date alone.
		if (skipped.allDay && !start.allDay)
			for (const [key, when] of found)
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
	for (const [key, when] of plannedStarts(part, file, from, to, fallback)) {
		if (changed.has(key)) continue;
		const until = moveEnd(start, end, when);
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
export const hasGuests = (part: Part, me: string[]) =>
	guests(part).some((guest) => !isMe(guest, me));

/** The event belongs to the account's owner, not to someone who invited them. */
export function isOrganizer(part: Part, me: string[]): boolean {
	const organizer = part.getFirstProperty('organizer');
	return !organizer || isMe(organizer, me);
}

function alertsOf(part: Part, start: When): number[] {
	const minutes = part.getAllSubcomponents('valarm').flatMap((alarm) => {
		// ACTION:NONE is how Apple writes "no default alert here".
		if (/^none$/i.test(text(alarm, 'action') ?? '')) return [];
		const trigger = alarm.getFirstPropertyValue('trigger');
		if (trigger instanceof ICAL.Duration)
			return [Math.round(-trigger.toSeconds() / 60)];
		if (trigger instanceof ICAL.Time)
			return [Math.round((instant(start, UTC) - wallOf(trigger)) / 60_000)];
		return [];
	});
	return [...new Set(minutes)].sort((a, b) => a - b);
}

export function describeEvent(
	{ part, start, end, planned }: Occurrence,
	place: Place,
	file: File,
	me: string[],
	show?: Zone,
): CalendarEvent {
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
		}),
	);
	const organizer = part.getFirstProperty('organizer');
	const status = text(part, 'status')?.toLowerCase();
	const created = timeOf(part, 'created', file);
	const updated =
		timeOf(part, 'last-modified', file) ?? timeOf(part, 'dtstamp', file);
	const series = mainEvent(file)?.getFirstPropertyValue('rrule');
	return {
		id: place.id,
		calendarId: place.calendarId,
		uid: text(part, 'uid'),
		etag: place.etag,
		title: text(part, 'summary') ?? '',
		start: format(start, show),
		end: format(end, show),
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
		// In UTC, so the value from any list finds the same one again.
		occurrence: planned ? format(planned, UTC) : null,
		alerts: alertsOf(part, start),
		organizer: organizer ? person(organizer) : null,
		attendees,
		myResponse: attendees.find((guest) => guest.self)?.response ?? null,
		createdAt: created ? format(created, UTC) : null,
		updatedAt: updated ? format(updated, UTC) : null,
	};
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
	const main = mainEvent(file);
	const zone = main ? startOf(main, file) : null;
	const when = readWhen(wanted, 'occurrence', UTC);
	const at = instant(when, UTC);
	const own = zone && !zone.allDay && zone.zone ? zone.zone : UTC;
	const found = occurrences(file, at - 400 * DAY, at + 400 * DAY, UTC).find(
		({ planned }) =>
			planned !== null &&
			(planned.allDay === when.allDay
				? instant(planned, UTC) === at
				: // A day is enough to name one of a timed series.
					when.allDay &&
					!planned.allDay &&
					Math.floor(
						(planned.zone ?? own).toWall(instant(planned, UTC)) / DAY,
					) *
						DAY ===
						when.wall),
	);
	if (!found)
		throw new ICloudCalendarError(
			'The series has no such occurrence. Use the occurrence value from events.list.',
			'not_found',
		);
	return found;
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
	if (value) part.addPropertyWithValue(name, value);
}

/** An RRULE a person or an agent wrote, checked and put in the form the RFC asks for. */
function readRule(input: string, start: When): ICAL.Recur {
	const value = input.trim().replace(/^RRULE:/i, '');
	let rule: ICAL.Recur;
	try {
		rule = ICAL.Recur.fromString(value.toUpperCase());
	} catch {
		throw invalid(
			'recurrenceRule is not a repeat rule. Examples: FREQ=DAILY;COUNT=5 or FREQ=WEEKLY;BYDAY=MO,WE;UNTIL=20261231.',
		);
	}
	if (!['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'].includes(rule.freq))
		throw invalid(
			'recurrenceRule needs FREQ=DAILY, WEEKLY, MONTHLY or YEARLY.',
		);
	if (rule.count && rule.until)
		throw invalid('recurrenceRule can have COUNT or UNTIL, not both.');
	if (rule.until) {
		const wall = wallOf(rule.until);
		if (start.allDay) rule.until = icalTime(Math.floor(wall / DAY) * DAY, true);
		else if (rule.until.zone !== ICAL.Timezone.utcTimezone) {
			// The RFC wants UTC here. A bare date means the whole of that day.
			const last = rule.until.isDate ? wall + DAY - 1000 : wall;
			const until = icalTime(start.zone ? start.zone.toUtc(last) : last, false);
			if (start.zone) until.zone = ICAL.Timezone.utcTimezone;
			rule.until = until;
		}
	}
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
		const endZone = zone ?? (old && !old.end.allDay ? old.end.zone : null);
		end = readWhen(fields.end, 'end', endZone);
	} else if (old && old.start.allDay === start.allDay)
		end = moveEnd(old.start, old.end, start);
	else
		end = { ...start, wall: start.wall + (start.allDay ? DAY : 60 * 60_000) };
	// Moving an event keeps it in one zone. Only a flight has two, and it says so with offsets in both.
	if (!end.allDay && !start.allDay && fields.timeZone && start.zone)
		end = {
			...end,
			wall: start.zone.toWall(instant(end, start.zone)),
			zone: start.zone,
		};
	if (start.allDay !== end.allDay)
		throw invalid('start and end must both be dates or both be times.');
	if (start.allDay && end.wall === start.wall)
		end = { ...end, wall: end.wall + DAY };
	if (instant(end, UTC) < instant(start, UTC))
		throw invalid('end is before start.');
	return { start, end };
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
	setText(part, 'url', fields.url);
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
	const times = readTimes(fields, null);
	if (!times) throw invalid('start is needed.');
	const file = newFile();
	const part = new ICAL.Component('vevent');
	file.addSubcomponent(part);
	part.addPropertyWithValue('uid', uid);
	setTime(part, 'created', now());
	setTime(part, 'dtstart', times.start);
	setTime(part, 'dtend', times.end);
	if (fields.recurrenceRule) {
		const rule = readRule(fields.recurrenceRule, times.start);
		if (
			!times.start.allDay &&
			times.start.zone?.id === 'UTC' &&
			!fields.timeZone
		)
			throw invalid(
				'A repeating event needs timeZone, such as America/New_York, so it stays at the same hour when the clocks change.',
			);
		part.addPropertyWithValue('rrule', rule);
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

const dayOf = (wall: number) => Math.floor(wall / DAY) * DAY;

/**
 * The last moment of a series after it moves to another hour. The day it ends
 * on stays in or out of the series as it was.
 */
function movedUntil(until: ICAL.Time, from: When, to: When): ICAL.Time {
	const zone =
		!to.allDay && to.zone && until.zone === ICAL.Timezone.utcTimezone
			? to.zone
			: UTC;
	const last = zone.toWall(wallOf(until));
	const day = dayOf(last) + dayOf(to.wall) - dayOf(from.wall);
	const time = last - dayOf(last);
	const next = to.wall - dayOf(to.wall);
	const kept = until.isDate || time >= from.wall - dayOf(from.wall);
	const moved = icalTime(
		zone.toUtc(
			day + (kept ? Math.max(time, next) : Math.min(time, next - 1000)),
		),
		until.isDate,
	);
	moved.zone = until.zone;
	return moved;
}

/** Changes the event, or the whole series. */
export function updateSeries(file: File, fields: EventFields) {
	const { part, start: oldStart, end: oldEnd } = whole(file);
	const times = readTimes(fields, { start: oldStart, end: oldEnd });
	const start = times?.start ?? oldStart;
	const rrule = part.getFirstPropertyValue('rrule');
	const oldRule = rrule instanceof ICAL.Recur ? rrule : null;
	const newRule = fields.recurrenceRule
		? readRule(fields.recurrenceRule, start)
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
	if (times && moved && oldRule && fields.recurrenceRule === undefined) {
		const otherDay = dayOf(times.start.wall) !== dayOf(oldStart.wall);
		if (otherDay && pinsDays(oldRule))
			throw invalid(
				`The series repeats by ${String(oldRule)}. To move it to another day, send recurrenceRule for the new days too.`,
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
	} else if (times && oldRule?.until && moved) {
		oldRule.until = movedUntil(oldRule.until, oldStart, times.start);
		part.updatePropertyWithValue('rrule', oldRule);
	}
	if (times || fields.recurrenceRule !== undefined) bumpSequence(part);
	applyFields(part, fields, file);
}

/** When a series moves by two hours, its skipped and changed dates are named by the new hour. */
function shiftExceptions(file: File, main: Part, from: When, to: When) {
	const by = to.wall - from.wall;
	const move = (when: When): When => ({ ...when, wall: when.wall + by });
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
	const times = readTimes(fields, { start: found.start, end: found.end });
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
			'iCloud gave no address for this account, so it cannot send invitations.',
			'no_address',
		);
	const added = new Set<string>();
	for (const part of events(file)) {
		if (!part.hasProperty('organizer')) {
			const organizer = new ICAL.Property('organizer');
			organizer.setValue(own);
			if (me.name) organizer.setParameter('cn', me.name);
			part.addProperty(organizer);
		}
		const known = new Set(guests(part).map((guest) => person(guest).email));
		const add = (
			address: string,
			parameters: Record<string, string | undefined>,
		) => {
			const guest = new ICAL.Property('attendee');
			guest.setValue(address);
			for (const [name, value] of Object.entries(parameters))
				if (value) guest.setParameter(name, value);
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

/** One file per event, as CalDAV stores them, with the guest list taken off. */
export function splitForImport(file: File): { uid: string; file: File }[] {
	const byUid = new Map<string, Part[]>();
	for (const event of events(file)) {
		const uid = text(event, 'uid') ?? randomUUID().toUpperCase();
		byUid.set(uid, [...(byUid.get(uid) ?? []), event]);
	}
	return [...byUid].map(([uid, parts]) => {
		const one = newFile();
		for (const zone of file.getAllSubcomponents('vtimezone'))
			one.addSubcomponent(new ICAL.Component(structuredClone(zone.toJSON())));
		for (const part of parts) {
			const copy = new ICAL.Component(structuredClone(part.toJSON()));
			// Kept, these would make iCloud answer or invite people on the owner's behalf.
			copy.removeAllProperties('attendee');
			copy.removeAllProperties('organizer');
			copy.updatePropertyWithValue('uid', uid);
			one.addSubcomponent(copy);
			if (!copy.hasProperty('dtstamp')) setTime(copy, 'dtstamp', now());
		}
		defineZones(one);
		return { uid, file: one };
	});
}
