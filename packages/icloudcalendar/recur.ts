// Works out the dates of a repeat rule (RRULE, RFC 5545 section 3.3.10).
//
// Rules come from strangers' invitations, and ical.js can search for a date that
// never comes (30 February) without end, holding up everyone the process serves.
// Here every step is one day, week, month or year of the rule and moves forward,
// so the work is bounded by the range asked for.
import { ICloudCalendarError } from './dav';

const DAY = 86_400_000;
const WEEKDAYS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];

/** Periods looked at for one rule. Over fifty years of a daily one that has to be counted from the start. */
const MAX_PERIODS = 20_000;
/** Dates one rule may give in one call. */
const MAX_DATES = 5_000;
/** Steps to find those, a date or a listed value each. A daily COUNT from fifty years ago needs 40,000. */
const MAX_STEPS = 500_000;

/** A rule as ical.js parses it: names in lower case, one value or a list. Values are checked below. */
export type RawRule = Record<string, unknown>;

const unsupported = (what: string) =>
	new ICloudCalendarError(
		`The event repeats in a way the plugin does not work out (${what}).`,
		'unsupported_rule',
	);

function numbers(rule: RawRule, name: string, low: number, high: number) {
	if (rule[name] === undefined) return null;
	const values = [...new Set([rule[name]].flat().map(Number))];
	if (
		!values.length ||
		values.some((n) => !Number.isInteger(n) || Math.abs(n) > high || n < low)
	)
		throw unsupported(name);
	return values;
}

/** "2MO" as { nth: 2, day: 1 }; plain "MO" has nth 0. */
function weekdays(rule: RawRule) {
	if (rule.byday === undefined) return null;
	return [...new Set([rule.byday].flat())].map((value) => {
		const match = /^([+-]?\d{1,2})?(SU|MO|TU|WE|TH|FR|SA)$/.exec(String(value));
		if (!match) throw unsupported('byday');
		return {
			nth: Number(match[1] ?? 0),
			day: WEEKDAYS.indexOf(match[2] ?? ''),
		};
	});
}

const date = (year: number, month: number, day: number) =>
	Date.UTC(year, month, day);
const daysIn = (year: number, month: number) =>
	new Date(date(year, month + 1, 0)).getUTCDate();
/** 1 January 1970 was a Thursday. Asked for millions of times, so without a Date each. */
const weekday = (day: number) => (((day / DAY) % 7) + 11) % 7;

/** The days of [start, end) that are one of these weekdays, or the nth of them. */
function byWeekday(
	start: number,
	end: number,
	wanted: { nth: number; day: number }[],
): number[] {
	const found: number[] = [];
	const final = end - DAY;
	const startsOn = weekday(start);
	const endsOn = weekday(final);
	for (const { nth, day } of wanted) {
		const first = start + ((day - startsOn + 7) % 7) * DAY;
		if (!nth) {
			for (let at = first; at < end; at += 7 * DAY) found.push(at);
			continue;
		}
		const last = final - ((endsOn - day + 7) % 7) * DAY;
		const one =
			nth > 0 ? first + (nth - 1) * 7 * DAY : last + (nth + 1) * 7 * DAY;
		if (one >= start && one < end) found.push(one);
	}
	return found;
}

/** The first day of week 1: the first week with four days or more in the year. */
function firstWeek(year: number, weekStart: number): number {
	const january4 = date(year, 0, 4);
	return january4 - ((weekday(january4) - weekStart + 7) % 7) * DAY;
}

/**
 * Wall-clock starts of a rule in [from, to), from `start` on, in order. All
 * numbers are readings of the event's own clock. `until` is the last one allowed.
 */
export function ruleDates(
	rule: RawRule,
	start: number,
	from: number,
	to: number,
	until: number | null,
): number[] {
	if (rule.rscale !== undefined) throw unsupported('rscale');
	const freq = String(rule.freq);
	if (!['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'].includes(freq))
		throw unsupported(freq.toLowerCase());
	const [interval = 1] =
		numbers(rule, 'interval', 1, Number.MAX_SAFE_INTEGER) ?? [];
	const [count] = numbers(rule, 'count', 1, Number.MAX_SAFE_INTEGER) ?? [];
	const months = numbers(rule, 'bymonth', 1, 12)?.map((m) => m - 1) ?? null;
	const monthDays = numbers(rule, 'bymonthday', -31, 31);
	const yearDays = numbers(rule, 'byyearday', -366, 366);
	const weeks = numbers(rule, 'byweekno', -53, 53);
	const positions = numbers(rule, 'bysetpos', -366, 366);
	const days = weekdays(rule);
	// ical.js numbers this one, Sunday being 1. Monday is the RFC's default.
	const weekStart =
		typeof rule.wkst === 'number'
			? (rule.wkst + 6) % 7
			: Math.max(0, WEEKDAYS.indexOf(String(rule.wkst ?? 'MO')));

	const startDay = Math.floor(start / DAY) * DAY;
	const clock = start - startDay;
	const hours = numbers(rule, 'byhour', 0, 23) ?? [
		Math.floor(clock / 3_600_000),
	];
	const minutes = numbers(rule, 'byminute', 0, 59) ?? [
		Math.floor(clock / 60_000) % 60,
	];
	const seconds = numbers(rule, 'bysecond', 0, 59) ?? [
		Math.floor(clock / 1000) % 60,
	];
	if (hours.length * minutes.length * seconds.length > 100)
		throw unsupported('more than 100 times a day');
	const times = hours
		.flatMap((h) =>
			minutes.flatMap((m) =>
				seconds.map((s) => ((h * 60 + m) * 60 + s) * 1000),
			),
		)
		.sort((a, b) => a - b);

	const first = new Date(startDay);
	const startYear = first.getUTCFullYear();
	const startMonth = first.getUTCMonth();
	const startDate = first.getUTCDate();

	const inMonth = (day: number) =>
		!months || months.includes(new Date(day).getUTCMonth());
	const onMonthDay = (day: number) => {
		if (!monthDays) return true;
		const at = new Date(day);
		const n = at.getUTCDate();
		return (
			monthDays.includes(n) ||
			monthDays.includes(n - daysIn(at.getUTCFullYear(), at.getUTCMonth()) - 1)
		);
	};
	const onWeekday = (day: number) =>
		!days || days.some((d) => d.day === weekday(day));
	/** The same, minding "the first Monday of [begin, end)" where a rule says which. */
	const onNthWeekday = (begin: number, end: number) => {
		const picked = days && new Set(byWeekday(begin, end, days));
		return (day: number) => !picked || picked.has(day);
	};

	/** `inYear` says which weekdays of the whole year count, for a yearly rule without BYMONTH. */
	const ofMonth = (
		year: number,
		month: number,
		inYear?: (day: number) => boolean,
	): number[] => {
		const length = daysIn(year, month);
		const begin = date(year, month, 1);
		if (monthDays)
			return monthDays
				.map((n) => (n < 0 ? length + n + 1 : n))
				.filter((n) => n >= 1 && n <= length)
				.map((n) => begin + (n - 1) * DAY)
				.filter(inYear ?? onNthWeekday(begin, begin + length * DAY));
		if (days) return byWeekday(begin, begin + length * DAY, days);
		// A month without this day has none: the 31st is not moved to the 30th.
		return startDate <= length ? [begin + (startDate - 1) * DAY] : [];
	};
	const ofYear = (year: number): number[] => {
		const begin = date(year, 0, 1);
		const end = date(year + 1, 0, 1);
		const length = (end - begin) / DAY;
		if (yearDays)
			return yearDays
				.map((n) => begin + (n < 0 ? length + n : n - 1) * DAY)
				.filter(
					(day) => day >= begin && day < end && inMonth(day) && onMonthDay(day),
				)
				.filter(onNthWeekday(begin, end));
		if (weeks)
			// Days of this calendar year. Around New Year they can be in a week of the
			// year before or after: 30 December 2024 is in week 1 of 2025.
			return [year - 1, year, year + 1]
				.flatMap((owner) => {
					const week1 = firstWeek(owner, weekStart);
					const total = (firstWeek(owner + 1, weekStart) - week1) / (7 * DAY);
					return weeks
						.map((n) => (n < 0 ? total + n + 1 : n))
						.filter((n) => n >= 1 && n <= total)
						.flatMap((n) =>
							Array.from(
								{ length: 7 },
								(_, i) => week1 + ((n - 1) * 7 + i) * DAY,
							),
						);
				})
				.filter(
					(day) =>
						day >= begin &&
						day < end &&
						inMonth(day) &&
						onMonthDay(day) &&
						(days ? onWeekday(day) : weekday(day) === weekday(startDay)),
				);
		if (days && !months && !monthDays) return byWeekday(begin, end, days);
		const wanted =
			months ??
			(monthDays || days
				? Array.from({ length: 12 }, (_, m) => m)
				: [startMonth]);
		const inYear = months ? undefined : onNthWeekday(begin, end);
		return wanted.flatMap((month) => ofMonth(year, month, inYear));
	};

	const weekBegin = startDay - ((weekday(startDay) - weekStart + 7) % 7) * DAY;
	/** Where the nth period begins, and the days of it the rule picks. */
	const period = (n: number): { begins: number; days: () => number[] } => {
		if (freq === 'DAILY') {
			const day = startDay + n * interval * DAY;
			return {
				begins: day,
				days: () =>
					inMonth(day) && onMonthDay(day) && onWeekday(day) ? [day] : [],
			};
		}
		if (freq === 'WEEKLY') {
			const week = weekBegin + n * interval * 7 * DAY;
			return {
				begins: week,
				days: () =>
					Array.from({ length: 7 }, (_, i) => week + i * DAY).filter(
						(day) =>
							inMonth(day) &&
							(days ? onWeekday(day) : weekday(day) === weekday(startDay)),
					),
			};
		}
		if (freq === 'MONTHLY') {
			const index = startYear * 12 + startMonth + n * interval;
			const year = Math.floor(index / 12);
			const month = index % 12;
			return {
				begins: date(year, month, 1),
				days: () =>
					!months || months.includes(month) ? ofMonth(year, month) : [],
			};
		}
		const year = startYear + n * interval;
		return { begins: date(year, 0, 1), days: () => ofYear(year) };
	};

	// Without COUNT the periods before the range don't matter, so start just short of it.
	const LENGTH = {
		DAILY: DAY,
		WEEKLY: 7 * DAY,
		MONTHLY: 31 * DAY,
		YEARLY: 366 * DAY,
	};
	const step = LENGTH[freq as keyof typeof LENGTH] * interval;
	let n = count ? 0 : Math.max(0, Math.floor((from - start) / step) - 1);
	const last = Math.min(to - 1, until ?? Number.POSITIVE_INFINITY);
	const found: number[] = [];
	let counted = 0;
	/** What a period costs before it gives a single date. */
	const listedValues = [days, months, monthDays, yearDays, weeks].reduce(
		(sum, list) => sum + (list?.length ?? 0),
		1,
	);
	let steps = 0;
	for (let looked = 0; ; n++, looked++) {
		const { begins, days: pick } = period(n);
		// Also true of a date past the calendar's end, which reads as NaN.
		if (!(begins <= last)) return found;
		const picked = [...new Set(pick())].sort((a, b) => a - b);
		// Before BYSETPOS leaves most of them out again.
		steps += listedValues + picked.length * times.length;
		if (looked >= MAX_PERIODS || steps > MAX_STEPS)
			throw unsupported('too many repeats to count');
		let set = picked.flatMap((day) => times.map((time) => day + time));
		if (positions)
			set = [
				...new Set(positions.flatMap((p) => set.at(p > 0 ? p - 1 : p) ?? [])),
			].sort((a, b) => a - b);
		for (const at of set) {
			if (at < start) continue;
			if (at > last) return found;
			counted++;
			if (at >= from) found.push(at);
			if (counted === count) return found;
			if (found.length > MAX_DATES)
				throw unsupported('too many repeats to list. Ask for a shorter range');
		}
	}
}
