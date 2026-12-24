import {
	createFile,
	describeEvent,
	occurrences,
	parseFile,
	removeOccurrence,
	splitForImport,
	updateOccurrence,
	updateSeries,
	whole,
} from './ics';
import {
	format,
	namedZone,
	readWhen,
	UTC,
	vtimezone,
	zoneOrThrow,
} from './time';

const lines = (...text: string[]) => text.join('\r\n');
const calendar = (...body: string[]) =>
	lines(
		'BEGIN:VCALENDAR',
		'VERSION:2.0',
		'PRODID:-//Apple Inc.//iPhone OS 27.1//EN',
		...body,
		'END:VCALENDAR',
	);

const list = (
	file: ReturnType<typeof parseFile>,
	from: string,
	to: string,
	zone = UTC,
) =>
	occurrences(file, Date.parse(from), Date.parse(to), zone)
		.sort((a, b) => a.start.wall - b.start.wall)
		.map(({ start }) => format(start));
const describeFirst = (file: ReturnType<typeof parseFile>, me: string[] = []) =>
	describeEvent(
		whole(file),
		{ id: 'a.ics', calendarId: 'home', etag: '"1"' },
		file,
		me,
	);

describe('time zones', () => {
	it('reads wall-clock times around both clock changes', () => {
		const zone = zoneOrThrow('America/New_York');
		const utc = (text: string) => {
			const when = readWhen(text, 'start', zone);
			return format(when, UTC);
		};
		expect(utc('2026-03-08T01:59:00')).toBe('2026-03-08T06:59:00Z');
		// 02:30 did not exist that night. RFC 5545 reads it with the offset from before.
		expect(utc('2026-03-08T02:30:00')).toBe('2026-03-08T07:30:00Z');
		expect(utc('2026-03-08T03:00:00')).toBe('2026-03-08T07:00:00Z');
		// 01:30 happened twice. The first one counts.
		expect(utc('2026-11-01T01:30:00')).toBe('2026-11-01T05:30:00Z');
	});

	it('refuses what is not a zone or a time', () => {
		expect(namedZone('Mars/Olympus')).toBeNull();
		expect(namedZone('+05:30')).toBeNull();
		expect(() => zoneOrThrow('EST5EDTX')).toThrow(/time zone name/);
		expect(() => readWhen('2026-02-30', 'start', UTC)).toThrow(
			/not a real date/,
		);
		expect(() => readWhen('2026-02-03T25:00:00', 'start', UTC)).toThrow(
			/not a time/,
		);
		expect(() => readWhen('tomorrow', 'start', UTC)).toThrow(/not a time/);
		expect(() => readWhen('2026-02-03T10:00:00', 'start', null)).toThrow(
			/no time zone/,
		);
	});

	it.each([
		[
			'America/New_York',
			'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU',
			'RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU',
		],
		[
			'Europe/Berlin',
			'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU',
			'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU',
		],
		[
			'Australia/Sydney',
			'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=1SU',
			'RRULE:FREQ=YEARLY;BYMONTH=4;BYDAY=1SU',
		],
	])('writes the yearly rules of %s', (id, forward, back) => {
		const text = vtimezone(zoneOrThrow(id), Date.UTC(2026, 5, 1)).toString();
		expect(text).toContain(forward);
		expect(text).toContain(back);
	});

	it('writes one rule for a zone without summer time, and a list for one without a pattern', () => {
		const india = vtimezone(
			zoneOrThrow('Asia/Kolkata'),
			Date.UTC(2026, 5, 1),
		).toString();
		expect(india).toContain('TZOFFSETTO:+0530');
		expect(india).not.toContain('DAYLIGHT');
		const morocco = vtimezone(
			zoneOrThrow('Africa/Casablanca'),
			Date.UTC(2026, 5, 1),
		).toString();
		expect(morocco).not.toContain('RRULE');
		expect(morocco.match(/BEGIN:DAYLIGHT/g)?.length).toBeGreaterThan(5);
	});
});

describe('repeating events', () => {
	const weekly = () =>
		createFile(
			{
				title: 'Stand-up',
				start: '2026-10-26T09:30:00',
				timeZone: 'America/New_York',
				recurrenceRule: 'RRULE:FREQ=WEEKLY;BYDAY=MO,WE;UNTIL=20261230',
			},
			'weekly-0001',
		);

	it('keeps the hour when the clocks change, and includes the last day', () => {
		const file = parseFile(weekly().toString());
		expect(list(file, '2026-10-25T00:00:00Z', '2026-11-05T00:00:00Z')).toEqual([
			'2026-10-26T09:30:00-04:00',
			'2026-10-28T09:30:00-04:00',
			'2026-11-02T09:30:00-05:00',
			'2026-11-04T09:30:00-05:00',
		]);
		expect(list(file, '2026-12-29T00:00:00Z', '2027-12-29T00:00:00Z')).toEqual([
			'2026-12-30T09:30:00-05:00',
		]);
	});

	it('finds a daily event that began years ago, in step with its interval', () => {
		const file = createFile(
			{
				title: 'Water',
				start: '2001-01-01',
				recurrenceRule: 'FREQ=DAILY;INTERVAL=3',
			},
			'daily-00001',
		);
		const found = list(file, '2026-12-01T00:00:00Z', '2026-12-08T00:00:00Z');
		expect(found.length).toBeGreaterThanOrEqual(2);
		for (const day of found)
			expect(
				((Date.parse(day) - Date.parse('2001-01-01')) / 86_400_000) % 3,
			).toBe(0);
	});

	it('counts COUNT from the first one, however late the range is', () => {
		const file = createFile(
			{
				title: 'Course',
				start: '2026-01-05',
				recurrenceRule: 'FREQ=WEEKLY;COUNT=3',
			},
			'count-00001',
		);
		expect(list(file, '2026-01-12T00:00:00Z', '2027-01-01T00:00:00Z')).toEqual([
			'2026-01-12',
			'2026-01-19',
		]);
	});

	it('honours skipped, extra and changed dates written by other apps', () => {
		const file = parseFile(
			calendar(
				'BEGIN:VEVENT',
				'UID:x',
				'DTSTART;TZID=Europe/Berlin:20260105T100000',
				'DURATION:PT45M',
				'RRULE:FREQ=DAILY;COUNT=6',
				// One before the series, one by date alone, two in one line.
				'EXDATE;TZID=Europe/Berlin:20260101T100000,20260106T100000',
				'EXDATE;VALUE=DATE:20260107',
				'EXDATE:20260108T090000Z',
				'RDATE;TZID=Europe/Berlin:20260120T180000',
				'SUMMARY:Class',
				'END:VEVENT',
				'BEGIN:VEVENT',
				'UID:x',
				'RECURRENCE-ID;TZID=Europe/Berlin:20260110T100000',
				'DTSTART;TZID=Europe/Berlin:20260105T200000',
				'DTEND;TZID=Europe/Berlin:20260105T210000',
				'SUMMARY:Class (moved)',
				'END:VEVENT',
			),
		);
		expect(list(file, '2026-01-01T00:00:00Z', '2026-02-01T00:00:00Z')).toEqual([
			'2026-01-05T10:00:00+01:00',
			'2026-01-05T20:00:00+01:00',
			'2026-01-09T10:00:00+01:00',
			'2026-01-20T18:00:00+01:00',
		]);
		// The moved one shows up on its new day even when its old day is outside the range.
		expect(list(file, '2026-01-05T18:00:00Z', '2026-01-06T00:00:00Z')).toEqual([
			'2026-01-05T20:00:00+01:00',
		]);
	});

	it("uses the file's own rules for a zone name nobody else knows", () => {
		const file = parseFile(
			calendar(
				'BEGIN:VTIMEZONE',
				'TZID:Eastern Standard Time',
				'BEGIN:STANDARD',
				'DTSTART:16010101T020000',
				'TZOFFSETFROM:-0400',
				'TZOFFSETTO:-0500',
				'RRULE:FREQ=YEARLY;BYDAY=1SU;BYMONTH=11',
				'END:STANDARD',
				'BEGIN:DAYLIGHT',
				'DTSTART:16010101T020000',
				'TZOFFSETFROM:-0500',
				'TZOFFSETTO:-0400',
				'RRULE:FREQ=YEARLY;BYDAY=2SU;BYMONTH=3',
				'END:DAYLIGHT',
				'END:VTIMEZONE',
				'BEGIN:VEVENT',
				'UID:outlook',
				'DTSTART;TZID=Eastern Standard Time:20260715T140000',
				'DTEND;TZID=Eastern Standard Time:20260715T143000',
				'SUMMARY:Outlook call',
				'END:VEVENT',
			),
		);
		expect(describeFirst(file)).toMatchObject({
			start: '2026-07-15T14:00:00-04:00',
			end: '2026-07-15T14:30:00-04:00',
			timeZone: 'Eastern Standard Time',
		});
	});

	it('moves the whole series with its skipped and changed dates', () => {
		const file = weekly();
		updateOccurrence(file, '2026-11-02T14:30:00Z', {
			start: '2026-11-03T11:00:00',
			title: 'Moved',
		});
		removeOccurrence(file, '2026-11-04T14:30:00Z');
		const before = [
			'2026-10-26T09:30:00-04:00',
			'2026-10-28T09:30:00-04:00',
			'2026-11-03T11:00:00-05:00',
			'2026-11-09T09:30:00-05:00',
		];
		expect(list(file, '2026-10-25T00:00:00Z', '2026-11-10T00:00:00Z')).toEqual(
			before,
		);
		updateSeries(file, { start: '2026-10-26T22:00:00' });
		const again = parseFile(file.toString());
		expect(list(again, '2026-10-25T00:00:00Z', '2026-11-11T00:00:00Z')).toEqual(
			[
				'2026-10-26T22:00:00-04:00',
				'2026-10-28T22:00:00-04:00',
				'2026-11-03T11:00:00-05:00',
				'2026-11-09T22:00:00-05:00',
			],
		);
		// Still ends on 30 December: no more, no less.
		expect(list(again, '2026-12-30T00:00:00Z', '2027-02-01T00:00:00Z')).toEqual(
			['2026-12-30T22:00:00-05:00'],
		);
	});

	it('refuses series edits that would leave its dates in the wrong place', () => {
		const file = weekly();
		expect(() => updateSeries(file, { start: '2026-10-27T09:30:00' })).toThrow(
			/send recurrenceRule/,
		);
		removeOccurrence(file, '2026-10-28T13:30:00Z');
		expect(() => updateSeries(file, { recurrenceRule: 'FREQ=DAILY' })).toThrow(
			/skipped date/,
		);
		expect(() =>
			updateSeries(file, {
				start: '2026-10-26T09:30:00',
				timeZone: 'Asia/Kolkata',
			}),
		).toThrow(/skipped date/);
		expect(() =>
			updateOccurrence(file, '2026-10-27T13:30:00Z', { title: 'x' }),
		).toThrow(/no such occurrence/);
		expect(() =>
			updateOccurrence(file, '2026-11-02T14:30:00Z', { recurrenceRule: null }),
		).toThrow(/no recurrenceRule/);
	});

	it.each([
		['FREQ=HOURLY', /DAILY, WEEKLY/],
		['every monday', /DAILY, WEEKLY|not a repeat rule/],
		['FREQ=DAILY;COUNT=2;UNTIL=20270101', /COUNT or UNTIL|not a repeat rule/],
	])('refuses the rule %s', (recurrenceRule, message) => {
		expect(() =>
			createFile(
				{ title: 'x', start: '2026-01-01', recurrenceRule },
				'rule-000001',
			),
		).toThrow(message);
	});
});

describe('editing', () => {
	const apple = () =>
		parseFile(
			calendar(
				'X-WR-CALNAME:Home',
				'BEGIN:VEVENT',
				'UID:ABC',
				'DTSTART;TZID=Europe/Paris:20260601T190000',
				'DTEND;TZID=Europe/Paris:20260601T210000',
				'SUMMARY;LANGUAGE=fr:Dîner\\, chez Zoé',
				'LOCATION:12 Rue Oberkampf\\nParis',
				'X-APPLE-STRUCTURED-LOCATION;VALUE=URI;X-TITLE=12 Rue Oberkampf:geo:48.86,2.37',
				'X-APPLE-TRAVEL-ADVISORY-BEHAVIOR:AUTOMATIC',
				'X-APPLE-CREATOR-IDENTITY:com.apple.mobilecal',
				'SEQUENCE:3',
				'BEGIN:VALARM',
				'ACTION:NONE',
				'TRIGGER;VALUE=DATE-TIME:19760401T005545Z',
				'END:VALARM',
				'BEGIN:VALARM',
				'ACTION:DISPLAY',
				'TRIGGER:-PT15M',
				'END:VALARM',
				'END:VEVENT',
			),
		);

	it('reads an event an iPhone wrote', () => {
		expect(describeFirst(apple())).toMatchObject({
			title: 'Dîner, chez Zoé',
			location: '12 Rue Oberkampf\nParis',
			start: '2026-06-01T19:00:00+02:00',
			end: '2026-06-01T21:00:00+02:00',
			alerts: [15],
			showAs: 'busy',
			status: 'confirmed',
			recurrenceRule: null,
			occurrence: null,
		});
	});

	it('leaves everything it was not asked to change', () => {
		const file = apple();
		updateSeries(file, { title: 'Dinner' });
		const text = file.toString();
		for (const kept of [
			'X-WR-CALNAME:Home',
			'X-APPLE-CREATOR-IDENTITY:com.apple.mobilecal',
			'X-APPLE-STRUCTURED-LOCATION',
			'TRIGGER:-PT15M',
			'19760401T005545Z',
			'SEQUENCE:3',
			'DTSTART;TZID=Europe/Paris:20260601T190000',
		])
			expect(text).toContain(kept);
		expect(text).toContain('SUMMARY:Dinner');
		expect(text).not.toContain('Dîner');
	});

	it("drops Apple's map pin when the place changes, and clears a field with null", () => {
		const file = apple();
		updateSeries(file, { location: 'Office', alerts: [] });
		expect(file.toString()).not.toContain('X-APPLE-STRUCTURED-LOCATION');
		expect(describeFirst(file)).toMatchObject({
			location: 'Office',
			alerts: [],
		});
		updateSeries(file, { location: null });
		expect(describeFirst(file).location).toBeNull();
	});

	it('keeps the length when only the start moves, and the zone when none is given', () => {
		const file = apple();
		updateSeries(file, { start: '2026-06-02T18:00:00' });
		expect(describeFirst(file)).toMatchObject({
			start: '2026-06-02T18:00:00+02:00',
			end: '2026-06-02T20:00:00+02:00',
			timeZone: 'Europe/Paris',
		});
		// An offset names an instant; the event stays in its own zone.
		updateSeries(file, { start: '2026-06-02T12:00:00-04:00' });
		expect(describeFirst(file).start).toBe('2026-06-02T18:00:00+02:00');
	});

	it('refuses times that make no sense', () => {
		const make = (fields: object) => () =>
			createFile(
				{ title: 'x', start: '2026-01-01T10:00:00Z', ...fields },
				'times-00001',
			);
		expect(make({ end: '2026-01-01T09:00:00Z' })).toThrow(/before start/);
		expect(make({ end: '2026-01-02' })).toThrow(/both be dates/);
		expect(make({ recurrenceRule: 'FREQ=DAILY' })).toThrow(/needs timeZone/);
		expect(() => updateSeries(apple(), { timeZone: 'Asia/Tokyo' })).toThrow(
			/send start/,
		);
	});

	it('writes whole days as dates, free by default, ending the day after', () => {
		const file = createFile(
			{ title: 'Holiday', start: '2026-12-24', end: '2026-12-27' },
			'days-000001',
		);
		expect(file.toString()).toContain('DTSTART;VALUE=DATE:20261224');
		expect(file.toString()).toContain('DTEND;VALUE=DATE:20261227');
		expect(describeFirst(file)).toMatchObject({
			allDay: true,
			showAs: 'free',
			start: '2026-12-24',
			end: '2026-12-27',
			timeZone: null,
		});
		const one = createFile(
			{ title: 'Day', start: '2026-12-24', end: '2026-12-24' },
			'days-000002',
		);
		expect(describeFirst(one).end).toBe('2026-12-25');
	});

	it('writes text any calendar app reads back the same', () => {
		const title = 'A;B, "C" \\ D\nE — 日本 🎉'.repeat(6);
		const file = createFile({ title, start: '2026-01-01' }, 'text-000001');
		for (const line of file.toString().split('\r\n'))
			expect(Buffer.byteLength(line)).toBeLessThanOrEqual(76);
		expect(describeFirst(parseFile(file.toString())).title).toBe(title);
	});
});

it('splits a file by event for import and takes the guests off', () => {
	const parts = splitForImport(
		parseFile(
			calendar(
				'METHOD:REQUEST',
				'BEGIN:VEVENT',
				'UID:one',
				'DTSTART:20260101T100000Z',
				'SUMMARY:One',
				'ORGANIZER:mailto:boss@example.com',
				'ATTENDEE;PARTSTAT=NEEDS-ACTION:mailto:ana@example.com',
				'END:VEVENT',
				'BEGIN:VEVENT',
				'UID:two',
				'DTSTART;TZID=Asia/Tokyo:20260101T100000',
				'SUMMARY:Two',
				'END:VEVENT',
			),
		),
	);
	expect(parts.map(({ uid }) => uid)).toEqual(['one', 'two']);
	const [one, two] = parts.map(({ file }) => file.toString());
	expect(one).not.toMatch(/METHOD|ORGANIZER|ATTENDEE/);
	expect(one).toContain('DTSTAMP');
	expect(two).toContain('BEGIN:VTIMEZONE\r\nTZID:Asia/Tokyo');
	expect(() => parseFile('hello')).toThrow(/can read/);
	expect(() =>
		parseFile('BEGIN:VCARD\r\nVERSION:3.0\r\nFN:x\r\nEND:VCARD'),
	).toThrow(/calendar file/);
});
