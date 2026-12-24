// Calendar times. iCalendar stores what the clock on the wall says plus the name
// of a time zone, so that is what is kept here; real instants are worked out from
// the zone rules built into Node (Intl), which follow every law change.
import ICAL from 'ical.js';
import { ICloudCalendarError } from './dav';
import { OUTLOOK_ZONES } from './outlook';
import type { RawRule } from './recur';
import { ruleDates } from './recur';

const SECOND = 1000;
const MINUTE = 60 * SECOND;
export const DAY = 24 * 60 * MINUTE;

/** Wall-clock readings are numbers too: the reading as if it were UTC, so adding a day is adding DAY. */
export type Zone = {
	/** An IANA name (Europe/Berlin), "UTC", or the name a calendar file made up. */
	id: string;
	toUtc(wall: number): number;
	toWall(utc: number): number;
};

export type When =
	| { allDay: true; wall: number }
	/** No zone: a "floating" time, the same reading wherever you are. */
	| { allDay: false; wall: number; zone: Zone | null };

const clockIn = (id: string) =>
	new Intl.DateTimeFormat('en-US', {
		timeZone: id,
		calendar: 'gregory',
		numberingSystem: 'latn',
		hourCycle: 'h23',
		year: 'numeric',
		month: 'numeric',
		day: 'numeric',
		hour: 'numeric',
		minute: 'numeric',
		second: 'numeric',
	});

function wallOn(clock: Intl.DateTimeFormat, utc: number): number {
	const at: Record<string, number> = {};
	for (const { type, value } of clock.formatToParts(utc))
		if (type !== 'literal') at[type] = Number(value);
	return Date.UTC(
		at.year ?? 0,
		(at.month ?? 1) - 1,
		at.day,
		at.hour,
		at.minute,
		at.second,
	);
}

export const UTC: Zone = {
	id: 'UTC',
	toUtc: (wall) => wall,
	toWall: (utc) => utc,
};

/** A zone from how far its clock is ahead of UTC at any instant. */
function zoneBy(id: string, offset: (utc: number) => number): Zone {
	return {
		id,
		toWall: (utc) => utc + offset(utc),
		toUtc: (wall) => {
			// The first of the two when the clocks go back over this time (RFC 5545 section 3.3.5).
			const before = offset(wall - DAY);
			if (offset(wall - before) === before) return wall - before;
			const after = offset(wall + DAY);
			if (offset(wall - after) === after) return wall - after;
			// The clocks skipped this time. The RFC reads it with the offset from before the change.
			return wall - before;
		},
	};
}

/**
 * An instant as an event keeps it: on the clock of its zone. The second 01:30 of
 * the night the clocks go back has no name there, so that one stays in UTC.
 */
export function onClock(utc: number, zone: Zone): When & { allDay: false } {
	const wall = zone.toWall(utc);
	return zone.toUtc(wall) === utc
		? { allDay: false, wall, zone }
		: { allDay: false, wall: utc, zone: UTC };
}

/** Zones asked for by name, and days remembered for each: enough for the 28 years keptZone compares. */
const MAX_ZONES = 100;
const MAX_DAYS = 11_000;
const zones = new Map<string, Zone>();

/**
 * What to call a zone, by what Node calls it. The first ones are the names people
 * use now. The last three are newer than iCloud, which throws away the definition
 * of a zone it has no name for (measured 2026-12-24). They get their older name.
 */
const NAMES: Record<string, string> = {
	'Africa/Asmera': 'Africa/Asmara',
	'America/Buenos_Aires': 'America/Argentina/Buenos_Aires',
	'America/Catamarca': 'America/Argentina/Catamarca',
	'America/Coral_Harbour': 'America/Atikokan',
	'America/Cordoba': 'America/Argentina/Cordoba',
	'America/Indianapolis': 'America/Indiana/Indianapolis',
	'America/Jujuy': 'America/Argentina/Jujuy',
	'America/Louisville': 'America/Kentucky/Louisville',
	'America/Mendoza': 'America/Argentina/Mendoza',
	'Asia/Calcutta': 'Asia/Kolkata',
	'Asia/Katmandu': 'Asia/Kathmandu',
	'Asia/Rangoon': 'Asia/Yangon',
	'Asia/Saigon': 'Asia/Ho_Chi_Minh',
	'Atlantic/Faeroe': 'Atlantic/Faroe',
	'Pacific/Ponape': 'Pacific/Pohnpei',
	'Pacific/Truk': 'Pacific/Chuuk',
	'America/Nuuk': 'America/Godthab',
	'Europe/Kyiv': 'Europe/Kiev',
	'Pacific/Kanton': 'Pacific/Enderbury',
};

/** A time zone by its IANA name, or null when there is none by that name. */
export function namedZone(id: string): Zone | null {
	if (/^(utc|gmt|z|etc\/utc|etc\/gmt)$/i.test(id)) return UTC;
	const known = zones.get(id);
	if (known) return known;
	// Intl also takes bare offsets such as "+05:30", which have no summer time and no name.
	if (!/^[A-Za-z]/.test(id)) return null;
	let clock: Intl.DateTimeFormat;
	try {
		clock = clockIn(id);
	} catch {
		return null;
	}
	const exact = (utc: number) =>
		wallOn(clock, utc) - Math.floor(utc / SECOND) * SECOND;
	/** The offset of each day that has only one, which is nearly all of them. Intl is slow. */
	const days = new Map<number, number | null>();
	// Node corrects the spelling too. iCloud doesn't know america/new_york.
	const own = clock.resolvedOptions().timeZone;
	if (/^(UTC|GMT)$/.test(own)) return UTC;
	const zone = zoneBy(NAMES[own] ?? own, (utc) => {
		const day = Math.floor(utc / DAY);
		let offset = days.get(day);
		if (offset === undefined) {
			const begins = exact(day * DAY);
			offset = begins === exact((day + 1) * DAY) ? begins : null;
			if (days.size >= MAX_DAYS) days.clear();
			days.set(day, offset);
		}
		return offset ?? exact(utc);
	});
	if (zones.size >= MAX_ZONES) zones.clear();
	zones.set(id, zone);
	return zone;
}

/**
 * Zones iCloud has no name for that never had another one, and what is saved in
 * their place. The clocks are the same now, but were not always.
 */
const STAND_INS: Record<string, string> = {
	'America/Ciudad_Juarez': 'America/Denver',
	'America/Coyhaique': 'America/Punta_Arenas',
};

/** One for each clock in use, by the name most people know it by. */
const COMMON =
	'UTC America/New_York America/Chicago America/Denver America/Phoenix America/Los_Angeles America/Anchorage Pacific/Honolulu America/Halifax America/St_Johns America/Mexico_City America/Bogota America/Caracas America/Santiago America/Sao_Paulo America/Havana Atlantic/Azores Europe/London Africa/Lagos Europe/Berlin Africa/Johannesburg Africa/Cairo Asia/Jerusalem Asia/Beirut Europe/Athens Europe/Moscow Asia/Tehran Asia/Dubai Asia/Kabul Asia/Karachi Asia/Kolkata Asia/Kathmandu Asia/Dhaka Asia/Yangon Asia/Bangkok Asia/Shanghai Asia/Tokyo Australia/Adelaide Australia/Darwin Australia/Brisbane Australia/Sydney Australia/Lord_Howe Pacific/Noumea Pacific/Auckland Pacific/Chatham Pacific/Tongatapu Pacific/Kiritimati'.split(
		' ',
	);

/** After 28 years the days of the week fall on the same dates again, and so do yearly rules. */
const AGREE = 28 * 366 * DAY;
/** What a zone was found to be, and between when. A calendar file asks for each of its events. */
const agreed = new WeakMap<Zone, { from: number; to: number; named: Zone }>();

const sameClock = (a: Zone, b: Zone, from: number, to: number) =>
	a.toWall(from) === b.toWall(from) &&
	JSON.stringify(changes(a, from, to)) === JSON.stringify(changes(b, from, to));

/** This zone by a name iCloud keeps, or one whose clock reads the same from an instant on. */
export function keptZone(zone: Zone, from: number): Zone | null {
	const standIn = STAND_INS[zone.id];
	const named = standIn ? null : namedZone(zone.id);
	if (named) return named;
	const to = from + AGREE;
	const before = agreed.get(zone);
	// Only the days that were not compared yet.
	if (
		before &&
		from >= before.from &&
		from <= before.to &&
		(to <= before.to || sameClock(zone, before.named, before.to, to))
	) {
		before.to = Math.max(before.to, to);
		return before.named;
	}
	/** Four looks a year for two years leave one or two zones to compare in full. */
	const looks = Array.from({ length: 9 }, (_, i) => from + i * 91 * DAY);
	for (const id of standIn ? [standIn, ...COMMON] : COMMON) {
		const known = namedZone(id);
		if (!known || looks.some((at) => known.toWall(at) !== zone.toWall(at)))
			continue;
		if (!sameClock(zone, known, from, to)) continue;
		agreed.set(zone, { from, to, named: known });
		return known;
	}
	return null;
}

/** A time a caller gave, in a zone iCloud keeps. */
export function savedAs(when: When, repeats: boolean): When {
	if (when.allDay || !when.zone || !STAND_INS[when.zone.id]) return when;
	const utc = when.zone.toUtc(when.wall);
	const zone = keptZone(when.zone, utc);
	// The hour stays as it was given. On a night that skips it, only the first date
	// of a series moves, so working it out again would move all the others too.
	if (zone?.toUtc(when.wall) === utc) return { ...when, zone };
	if (repeats)
		throw new ICloudCalendarError(
			'iCloud does not know this timeZone, and no other one had the same clock on all these dates. Start the series later, or use another timeZone.',
			'invalid',
		);
	return { allDay: false, wall: utc, zone: UTC };
}

export function zoneOrThrow(id: string): Zone {
	const zone = namedZone(id);
	if (!zone)
		throw new ICloudCalendarError(
			'timeZone is not a time zone name. Use one like America/New_York or Asia/Kolkata.',
			'invalid',
		);
	return zone;
}

const pad = (n: number, width = 2) => String(n).padStart(width, '0');

export function icalTime(wall: number, allDay: boolean): ICAL.Time {
	const at = new Date(wall);
	return new ICAL.Time(
		{
			year: at.getUTCFullYear(),
			month: at.getUTCMonth() + 1,
			day: at.getUTCDate(),
			hour: allDay ? 0 : at.getUTCHours(),
			minute: allDay ? 0 : at.getUTCMinutes(),
			second: allDay ? 0 : at.getUTCSeconds(),
			isDate: allDay,
		},
		ICAL.Timezone.localTimezone,
	);
}

export const wallOf = (time: ICAL.Time) =>
	Date.UTC(
		time.year,
		time.month - 1,
		time.day,
		time.isDate ? 0 : time.hour,
		time.isDate ? 0 : time.minute,
		time.isDate ? 0 : time.second,
	);

/** Rules a file may give one zone. Real ones have two to a few dozen. */
const MAX_OBSERVANCES = 300;
const definedZones = new Map<string, Zone>();

/** A zone a calendar file defines for itself, such as Outlook's "Eastern Standard Time". */
function definedZone(component: ICAL.Component, id: string): Zone {
	const parts = [
		...component.getAllSubcomponents('standard'),
		...component.getAllSubcomponents('daylight'),
	];
	if (!parts.length || parts.length > MAX_OBSERVANCES)
		throw new ICloudCalendarError(
			'The event has a time zone that cannot be read.',
			'bad_file',
		);
	const offsetOf = (part: ICAL.Component, name: string) => {
		const offset = part.getFirstPropertyValue(name);
		if (!(offset instanceof ICAL.UtcOffset))
			throw new ICloudCalendarError(
				'The event has a time zone that cannot be read.',
				'bad_file',
			);
		return offset.toSeconds() * SECOND;
	};
	const rules = parts.map((part) => {
		const start = part.getFirstPropertyValue('dtstart');
		const rrule = part.getFirstProperty('rrule');
		// unknown: the rule's own parser checks each value it uses.
		const rule = rrule
			? ((rrule.toJSON() as unknown[])[3] as RawRule)
			: undefined;
		if (!(start instanceof ICAL.Time) || (rule && rule.freq !== 'YEARLY'))
			throw new ICloudCalendarError(
				'The event has a time zone that cannot be read.',
				'bad_file',
			);
		const from = offsetOf(part, 'tzoffsetfrom');
		const until = rrule?.getFirstValue();
		return {
			from,
			to: offsetOf(part, 'tzoffsetto'),
			start: wallOf(start),
			rule,
			until:
				until instanceof ICAL.Recur && until.until
					? wallOf(until.until) + from
					: null,
			dates: part
				.getAllProperties('rdate')
				.flatMap((property) => property.getValues())
				.flatMap((value) =>
					value instanceof ICAL.Time ? [wallOf(value)] : [],
				),
		};
	});
	const years = new Map<number, { utc: number; to: number }[]>();
	/** Changes in the year of `utc` and the one before, in order. */
	const near = (utc: number) => {
		const year = new Date(utc).getUTCFullYear();
		let found = years.get(year);
		if (!found) {
			const begin = Date.UTC(year - 1, 0, 1);
			// Two days more: at midnight on 1 January, some clocks are in the UTC year before.
			const end = Date.UTC(year + 1, 0, 3);
			found = rules
				.flatMap(({ rule, start, until, from, to, dates }) =>
					[
						start,
						...dates,
						...(rule
							? // A rule that has ended still sets the time with its last change.
								ruleDates(
									rule,
									start,
									Math.min(begin, (until ?? begin) - 366 * DAY),
									end,
									until,
								)
							: []),
					]
						// A definition gives the clock's reading just before each change.
						.map((wall) => ({ utc: wall - from, to })),
				)
				.sort((x, y) => x.utc - y.utc);
			years.set(year, found);
		}
		return found;
	};
	const [earliest] = [...rules].sort((x, y) => x.start - y.start);
	return zoneBy(
		id,
		(utc) =>
			near(utc).findLast((change) => change.utc <= utc)?.to ??
			earliest?.from ??
			0,
	);
}

/** The zone behind one of Outlook's own names, such as "Eastern Standard Time". */
export function outlookZone(name: string): Zone | null {
	const id = Object.hasOwn(OUTLOOK_ZONES, name) ? OUTLOOK_ZONES[name] : null;
	return id ? namedZone(id) : null;
}

/** The zone a TZID stands for: a real name first, then the file's own definition. */
export function zoneFor(tzid: string, file: ICAL.Component): Zone | null {
	const direct = namedZone(tzid);
	if (direct) return direct;
	// Some apps prefix the name: /mozilla.org/20050126_1/Europe/Berlin.
	const tail = /([A-Z][A-Za-z_]+\/[A-Za-z_+\-/0-9]+)$/.exec(tzid)?.[1];
	const inside = tail ? namedZone(tail) : null;
	if (inside) return inside;
	const own = file
		.getAllSubcomponents('vtimezone')
		.find((zone) => zone.getFirstPropertyValue('tzid') === tzid);
	if (!own) return outlookZone(tzid);
	// A calendar full of Outlook events repeats the same definition in each.
	const text = own.toString();
	let zone = definedZones.get(text);
	if (!zone) {
		zone = definedZone(own, tzid);
		if (definedZones.size >= 200) definedZones.clear();
		definedZones.set(text, zone);
	}
	return zone;
}

/** When something happens as a real instant. Dates and floating times are read in `fallback`. */
export const instant = (when: When, fallback: Zone) =>
	(when.allDay ? fallback : (when.zone ?? fallback)).toUtc(when.wall);

const isoDate = (wall: number) => new Date(wall).toISOString().slice(0, 10);

/**
 * What a caller reads: 2026-12-24 for a whole day, 2026-12-24T09:30:00-05:00
 * for a time (in `show`, or in the event's own zone), and no offset at all for
 * a floating one.
 */
export function format(when: When, show?: Zone): string {
	if (when.allDay) return isoDate(when.wall);
	if (!when.zone) return new Date(when.wall).toISOString().slice(0, 19);
	return formatInstant(when.zone.toUtc(when.wall), show ?? when.zone);
}

/** An instant on the clock of a zone. Right also in the hour that happens twice. */
export function formatInstant(utc: number, zone: Zone): string {
	const wall = zone.toWall(utc);
	const text = new Date(wall).toISOString().slice(0, 19);
	if (zone.id === 'UTC') return `${text}Z`;
	const minutes = Math.round((wall - utc) / MINUTE);
	const size = Math.abs(minutes);
	return `${text}${minutes < 0 ? '-' : '+'}${pad(Math.floor(size / 60))}:${pad(size % 60)}`;
}

const DATE = /^(\d{4})-(\d{2})-(\d{2})$/;
const DATE_TIME =
	/^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?$/i;

function wallFromDate(text: string, field: string): number {
	const wall = Date.parse(`${text}T00:00:00Z`);
	// Date.parse turns 2026-02-30 into 2 March; a caller's typo should be heard.
	if (!Number.isFinite(wall) || isoDate(wall) !== text)
		throw new ICloudCalendarError(`${field} is not a real date.`, 'invalid');
	return wall;
}

/**
 * Reads a time a caller gave. With an offset it is an instant, shown on the clock
 * of `zone`; without one it is what the clock in `zone` says.
 */
export function readWhen(text: string, field: string, zone: Zone | null): When {
	if (DATE.test(text)) return { allDay: true, wall: wallFromDate(text, field) };
	const match = DATE_TIME.exec(text);
	const [, date, hour, minute, second = '0', offset] = match ?? [];
	const [hours, minutes] =
		offset && !/^z$/i.test(offset)
			? [Number(offset.slice(1, 3)), Number(offset.slice(-2))]
			: [0, 0];
	if (
		!date ||
		Number(hour) > 23 ||
		Number(minute) > 59 ||
		Number(second) > 59 ||
		// No clock on earth is further than 14 hours from UTC.
		minutes > 59 ||
		hours * 60 + minutes > 14 * 60
	)
		throw new ICloudCalendarError(
			`${field} is not a time. Use 2026-01-15T09:30:00 with timeZone, 2026-01-15T09:30:00-05:00, or 2026-01-15 for a whole day.`,
			'invalid',
		);
	const wall =
		wallFromDate(date, field) +
		Number(hour) * 60 * MINUTE +
		Number(minute) * MINUTE +
		Number(second) * SECOND;
	if (!offset) {
		if (!zone)
			throw new ICloudCalendarError(
				`${field} has no time zone. Add timeZone, such as America/New_York, or an offset such as -05:00.`,
				'invalid',
			);
		return { allDay: false, wall, zone };
	}
	const ahead = (hours * 60 + minutes) * MINUTE;
	return onClock(wall - (offset.startsWith('-') ? -ahead : ahead), zone ?? UTC);
}

// ── VTIMEZONE ───────────────────────────────────────────────────────────────

type Change = { utc: number; from: number; to: number };

/** Every time the zone's offset changes between two instants, to the second. */
function changes(zone: Zone, start: number, end: number): Change[] {
	const offset = (utc: number) => zone.toWall(utc) - utc;
	const found: Change[] = [];
	for (let at = start; at < end; at += DAY) {
		const from = offset(at);
		const to = offset(at + DAY);
		if (from === to) continue;
		let low = at;
		let high = at + DAY;
		while (high - low > SECOND) {
			const middle = Math.floor((low + high) / 2 / SECOND) * SECOND;
			if (offset(middle) === from) low = middle;
			else high = middle;
		}
		found.push({ utc: high, from, to });
	}
	return found;
}

const WEEKDAYS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];

/** "The last Sunday of October" as an RRULE, when every one of these changes fits it. */
function yearlyRule(sameKind: Change[]): string | null {
	const days = sameKind.map(({ utc, from }) => new Date(utc + from));
	const first = days[0];
	if (!first || days.length < 4) return null;
	const month = first.getUTCMonth();
	const weekday = first.getUTCDay();
	const time = first.getTime() % DAY;
	if (
		!days.every(
			(d) =>
				d.getUTCMonth() === month &&
				d.getUTCDay() === weekday &&
				d.getTime() % DAY === time,
		)
	)
		return null;
	const length = (d: Date) =>
		new Date(Date.UTC(d.getUTCFullYear(), month + 1, 0)).getUTCDate();
	const nth = Math.ceil(first.getUTCDate() / 7);
	const which = days.every((d) => d.getUTCDate() + 7 > length(d))
		? '-1'
		: days.every((d) => Math.ceil(d.getUTCDate() / 7) === nth)
			? String(nth)
			: null;
	return which
		? `FREQ=YEARLY;BYMONTH=${month + 1};BYDAY=${which}${WEEKDAYS[weekday]}`
		: null;
}

function observance(
	kind: 'standard' | 'daylight',
	from: number,
	to: number,
	startWall: number,
	rule: string | null,
): ICAL.Component {
	const part = new ICAL.Component(kind);
	const offset = (ms: number) => {
		const minutes = Math.round(ms / MINUTE);
		return new ICAL.UtcOffset({
			factor: minutes < 0 ? -1 : 1,
			hours: Math.floor(Math.abs(minutes) / 60),
			minutes: Math.abs(minutes) % 60,
		});
	};
	part.addPropertyWithValue('tzoffsetfrom', offset(from));
	part.addPropertyWithValue('tzoffsetto', offset(to));
	part.addPropertyWithValue('dtstart', icalTime(startWall, false));
	if (rule) part.addPropertyWithValue('rrule', ICAL.Recur.fromString(rule));
	return part;
}

/**
 * The VTIMEZONE a file must carry for each zone it names, so a guest's Outlook
 * reads the same times. A zone with regular summer time gets yearly rules; one
 * without a pattern, as Morocco had for years, gets its changes listed for the
 * next ten.
 */
export function vtimezone(zone: Zone, around: number): ICAL.Component {
	const component = new ICAL.Component('vtimezone');
	component.addPropertyWithValue('tzid', zone.id);
	const year = new Date(around).getUTCFullYear();
	const start = Date.UTC(year - 1, 0, 1);
	const offset = (utc: number) => zone.toWall(utc) - utc;
	const near = changes(zone, start, Date.UTC(year + 5, 0, 1));
	const kindOf = (change: Change) =>
		change.to > change.from ? 'daylight' : 'standard';
	const forward = near.filter((c) => kindOf(c) === 'daylight');
	const back = near.filter((c) => kindOf(c) === 'standard');
	const forwardRule = yearlyRule(forward);
	const backRule = yearlyRule(back);
	const [firstForward] = forward;
	const [firstBack] = back;
	if (forwardRule && backRule && firstForward && firstBack) {
		for (const [change, rule] of [
			[firstForward, forwardRule],
			[firstBack, backRule],
		] as const)
			component.addSubcomponent(
				observance(
					kindOf(change),
					change.from,
					change.to,
					change.utc + change.from,
					rule,
				),
			);
		return component;
	}
	const base = offset(start);
	component.addSubcomponent(
		observance('standard', base, base, start + base, null),
	);
	if (near.length)
		for (const change of changes(zone, start, Date.UTC(year + 11, 0, 1)))
			component.addSubcomponent(
				observance(
					kindOf(change),
					change.from,
					change.to,
					change.utc + change.from,
					null,
				),
			);
	return component;
}
