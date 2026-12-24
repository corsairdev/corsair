import ICAL from 'ical.js';
import type { RawRule } from './recur';
import { ruleDates } from './recur';

// Compared with Python's dateutil on 11,795 random rules (2026-12-24). 70 differ, all
// where the RFC reads otherwise: 69 have a week number and no weekday, and one picks
// "the second of the week" in the week it starts. Below are the RFC's own examples and
// the cases where libraries go wrong.
const dates = (rule: string, start: string, from: string, to: string) => {
	const event = ICAL.parse(`BEGIN:VEVENT\r\nRRULE:${rule}\r\nEND:VEVENT`) as [
		string,
		[string, object, string, RawRule][],
	];
	const at = (text: string) => Date.parse(`${text}Z`);
	return ruleDates(
		event[1][0]?.[3] ?? {},
		at(start),
		at(from),
		at(to),
		null,
	).map((wall) => new Date(wall).toISOString().slice(0, 10));
};
const year = (rule: string, start: string, y = start.slice(0, 4)) =>
	dates(
		rule,
		`${start}T09:00`,
		`${y}-01-01T00:00`,
		`${Number(y) + 1}-01-01T00:00`,
	);

it.each([
	[
		'every other week, week starting Sunday',
		'FREQ=WEEKLY;INTERVAL=2;COUNT=4;BYDAY=TU,SU;WKST=SU',
		'1997-08-05',
		['1997-08-05', '1997-08-17', '1997-08-19', '1997-08-31'],
	],
	[
		'the same with weeks starting Monday',
		'FREQ=WEEKLY;INTERVAL=2;COUNT=4;BYDAY=TU,SU;WKST=MO',
		'1997-08-05',
		['1997-08-05', '1997-08-10', '1997-08-19', '1997-08-24'],
	],
	[
		'the last work day of the month',
		'FREQ=MONTHLY;COUNT=3;BYDAY=MO,TU,WE,TH,FR;BYSETPOS=-1',
		'1997-09-29',
		['1997-09-30', '1997-10-31', '1997-11-28'],
	],
	[
		'Friday the 13th',
		'FREQ=MONTHLY;BYDAY=FR;BYMONTHDAY=13',
		'1998-01-01',
		['1998-02-13', '1998-03-13', '1998-11-13'],
	],
	[
		'the 31st, only in months that have one',
		'FREQ=MONTHLY;COUNT=4',
		'2026-01-31',
		['2026-01-31', '2026-03-31', '2026-05-31', '2026-07-31'],
	],
	[
		'the last day of each month',
		'FREQ=MONTHLY;COUNT=3;BYMONTHDAY=28,29,30,31;BYSETPOS=-1',
		'2026-01-31',
		['2026-01-31', '2026-02-28', '2026-03-31'],
	],
	[
		'the 31st in months without one',
		'FREQ=YEARLY;BYMONTH=3,4,6',
		'2026-03-31',
		['2026-03-31'],
	],
	[
		'week 20, Mondays',
		'FREQ=YEARLY;BYWEEKNO=20;BYDAY=MO',
		'1997-05-12',
		['1997-05-12'],
	],
	[
		'days of the year',
		'FREQ=YEARLY;BYYEARDAY=1,100,-1',
		'1997-01-01',
		['1997-01-01', '1997-04-10', '1997-12-31'],
	],
	[
		'the first Tuesday after a Monday in November',
		'FREQ=YEARLY;INTERVAL=4;BYMONTH=11;BYDAY=TU;BYMONTHDAY=2,3,4,5,6,7,8',
		'1996-11-05',
		['1996-11-05'],
	],
])('%s', (_name, rule, start, expected) => {
	expect(year(rule, start)).toEqual(expected);
});

it.each([
	[
		'only the first Monday, not every listed Monday',
		'FREQ=MONTHLY;BYDAY=1MO;BYMONTHDAY=1,8,15,22,29',
		'2026-06-01',
		['2026-06-01'],
	],
	[
		'the first Monday of the year among given days',
		'FREQ=YEARLY;BYDAY=1MO;BYMONTHDAY=1,2,3,4,5,6,7',
		'2026-01-05',
		['2026-01-05'],
	],
	[
		'the first Monday of March among given days',
		'FREQ=YEARLY;BYMONTH=3;BYDAY=1MO;BYMONTHDAY=2,9',
		'2026-03-02',
		['2026-03-02'],
	],
])('%s', (_name, rule, start, expected) => {
	expect(year(rule, start)).toEqual(expected);
});

it('finds the days of a week that crosses New Year', () => {
	expect(
		dates(
			'FREQ=YEARLY;BYWEEKNO=1;BYDAY=MO',
			'2024-01-01T09:00',
			'2024-01-01T00:00',
			'2027-02-01T00:00',
		),
	).toEqual(['2024-01-01', '2024-12-30', '2025-12-29', '2027-01-04']);
	expect(
		dates(
			'FREQ=YEARLY;BYWEEKNO=53;BYDAY=FR',
			'2026-12-28T09:00',
			'2026-12-01T00:00',
			'2028-01-01T00:00',
		),
	).toEqual(['2027-01-01']);
});

it('answers at once whatever a rule lists', () => {
	const count = (length: number, make = (i: number) => String(i + 1)) =>
		Array.from({ length }, (_, i) => make(i)).join(',');
	const every = count(
		7 * 53,
		(i) =>
			`${(i % 53) + 1}${'SUMOTUWETHFRSA'.slice(2 * (i % 7), 2 * (i % 7) + 2)}`,
	);
	for (const rule of [
		`FREQ=YEARLY;COUNT=999999999;BYMONTHDAY=${count(31)};BYDAY=${every}`,
		`FREQ=YEARLY;COUNT=999999999;BYMONTH=${count(12)};BYDAY=${every}`,
		`FREQ=YEARLY;COUNT=999999999;BYYEARDAY=${count(366)};BYDAY=${every}`,
		`FREQ=MONTHLY;COUNT=999999999;BYMONTHDAY=${count(31)};BYDAY=${every}`,
		`FREQ=YEARLY;COUNT=999999999;BYYEARDAY=${count(366)};BYHOUR=${count(20)};BYMINUTE=1,2,3,4,5`,
		`FREQ=YEARLY;COUNT=999999999;BYYEARDAY=${count(366)};BYHOUR=${count(20)};BYMINUTE=1,2,3,4,5;BYSETPOS=1`,
		`FREQ=WEEKLY;COUNT=999999999;BYDAY=${count(20_000, () => 'MO')}`,
	]) {
		const begin = Date.now();
		try {
			dates(rule, '1601-01-01T09:00', '2026-06-01T00:00', '2026-06-02T00:00');
		} catch (error) {
			expect(String(error)).toMatch(/too many repeats/);
		}
		expect(Date.now() - begin).toBeLessThan(1500);
	}
});

it('29 February comes only in leap years', () => {
	expect(
		dates(
			'FREQ=YEARLY',
			'2024-02-29T09:00',
			'2024-01-01T00:00',
			'2033-01-01T00:00',
		),
	).toEqual(['2024-02-29', '2028-02-29', '2032-02-29']);
});

it.each([
	'FREQ=HOURLY',
	'FREQ=DAILY;BYDAY=XX',
	'FREQ=MONTHLY;BYMONTHDAY=99',
	'FREQ=DAILY;BYHOUR=1,2,3,4,5,6,7,8,9,10,11;BYMINUTE=1,2,3,4,5,6,7,8,9,10',
])('says so when it cannot work out %s', (rule) => {
	let error = '';
	try {
		year(rule, '2026-01-01');
	} catch (e) {
		error = String(e);
	}
	// ical.js refuses some of these itself.
	expect(error).toMatch(/does not work out|invalid|not/i);
});
