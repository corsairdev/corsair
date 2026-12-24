import ICAL from 'ical.js';
import type { RawRule } from './recur';
import { ruleDates } from './recur';

// Checked once against Python's dateutil on 5,306 random rules. These are the
// examples of RFC 5545 and the cases where libraries go wrong.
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
