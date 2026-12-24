import {
	addGuests,
	createFile,
	describeEvent,
	findOccurrence,
	occurrences,
	parseFile,
	parseFiles,
	removeOccurrence,
	sameEvents,
	splitForImport,
	updateOccurrence,
	updateSeries,
	whole,
	writeFile,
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

	it('keeps the second of an hour that comes twice', () => {
		const zone = zoneOrThrow('America/New_York');
		const read = (text: string) => format(readWhen(text, 'start', zone), UTC);
		expect(read('2026-11-01T01:30:00-04:00')).toBe('2026-11-01T05:30:00Z');
		expect(read('2026-11-01T01:30:00-05:00')).toBe('2026-11-01T06:30:00Z');
		const call = (start: string, end?: string, recurrenceRule?: string) =>
			createFile(
				{
					title: 'x',
					start,
					end,
					timeZone: 'America/New_York',
					recurrenceRule,
				},
				'twice-00001',
			);
		const late = call('2026-11-01T01:30:00-05:00');
		expect(late.toString()).toContain('DTSTART:20261101T063000Z');
		// One hour from the first 01:30 is the second one.
		expect(describeFirst(call('2026-11-01T01:30:00'))).toMatchObject({
			start: '2026-11-01T01:30:00-04:00',
			end: '2026-11-01T01:30:00-05:00',
			timeZone: 'America/New_York',
		});
		expect(() =>
			call('2026-11-01T01:30:00-05:00', undefined, 'FREQ=DAILY'),
		).toThrow(/hour that comes twice/);
		const series = call('2026-10-31T01:30:00', undefined, 'FREQ=DAILY');
		expect(() =>
			updateSeries(series, { start: '2026-11-01T01:30:00-05:00' }),
		).toThrow(/hour that comes twice/);
	});

	it('reads a new end on the clock of the start, not in UTC', () => {
		const file = createFile(
			{
				title: 'x',
				start: '2026-11-01T01:30:00',
				timeZone: 'America/New_York',
			},
			'late-00001',
		);
		expect(file.toString()).toContain('DTEND:20261101T063000Z');
		updateSeries(file, { end: '2026-11-01T02:30:00' });
		expect(describeFirst(file).end).toBe('2026-11-01T02:30:00-05:00');
		expect(file.toString()).toContain(
			'DTEND;TZID=America/New_York:20261101T023000',
		);
	});

	it('calls every zone by a name iCloud knows', () => {
		for (const [asked, name] of [
			['america/new_york', 'America/New_York'],
			['US/Eastern', 'America/New_York'],
			['asia/kolkata', 'Asia/Kolkata'],
			['Asia/Calcutta', 'Asia/Kolkata'],
			['Europe/Kyiv', 'Europe/Kiev'],
			['America/Nuuk', 'America/Godthab'],
			['Etc/UTC', 'UTC'],
		] as const)
			expect(zoneOrThrow(asked).id).toBe(name);
	});

	it('borrows the name of another zone only while the clocks agree', () => {
		const at = (timeZone: string, start: string, recurrenceRule?: string) => {
			const file = createFile(
				{ title: 'x', start, timeZone, recurrenceRule },
				'borrow-00001',
			);
			const { start: saved, timeZone: zone } = describeFirst(file);
			return [new Date(saved).toISOString().slice(0, 16), zone];
		};
		// The same clock as Denver since December 2022, and an hour ahead the month before.
		const juarez = 'America/Ciudad_Juarez';
		expect(at(juarez, '2023-07-01T09:00:00')).toEqual([
			'2023-07-01T15:00',
			'America/Denver',
		]);
		expect(at(juarez, '2022-11-15T09:00:00')).toEqual([
			'2022-11-15T15:00',
			'UTC',
		]);
		expect(() => at(juarez, '2022-11-15T09:00:00', 'FREQ=DAILY')).toThrow(
			/does not know this timeZone/,
		);
		expect(at(juarez, '2023-07-01T09:00:00', 'FREQ=DAILY')[1]).toBe(
			'America/Denver',
		);
		// Begun in the hour that night skips, every later date keeps the hour asked for.
		const early = createFile(
			{
				title: 'x',
				start: '2027-03-14T02:30:00',
				timeZone: juarez,
				recurrenceRule: 'FREQ=DAILY;COUNT=3',
			},
			'borrow-00002',
		);
		expect(list(early, '2027-03-14T00:00:00Z', '2027-03-20T00:00:00Z')).toEqual(
			[
				'2027-03-14T03:30:00-06:00',
				'2027-03-15T02:30:00-06:00',
				'2027-03-16T02:30:00-06:00',
			],
		);
	});

	it('refuses an offset no clock has', () => {
		for (const offset of ['+99:99', '+05:60', '-14:01'])
			expect(() =>
				readWhen(`2026-06-01T09:00:00${offset}`, 'start', UTC),
			).toThrow(/not a time/);
		for (const offset of ['+05:30', '+1400', '-12:00', 'Z'])
			expect(() =>
				readWhen(`2026-06-01T09:00:00${offset}`, 'start', UTC),
			).not.toThrow();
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
		// Morocco paused summer time for Ramadan until it gave it up in 2026. The
		// past stays the same whatever zone data this Node has.
		const morocco = vtimezone(
			zoneOrThrow('Africa/Casablanca'),
			Date.UTC(2016, 5, 1),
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
		// It reads the nights the clocks change the way New York does.
		const own = whole(file).start;
		const zone = own.allDay ? null : own.zone;
		const known = zoneOrThrow('America/New_York');
		for (const night of [Date.UTC(2026, 2, 8), Date.UTC(2026, 10, 1)])
			for (let at = night - 12 * 3600e3; at < night + 36 * 3600e3; at += 600e3)
				expect([zone?.toUtc(at), zone?.toWall(at)]).toEqual([
					known.toUtc(at),
					known.toWall(at),
				]);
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

	it('moves dates another app wrote its own way on the clock of the series', () => {
		const series = (start: string, ...extra: string[]) =>
			parseFile(
				calendar(
					'BEGIN:VEVENT',
					'UID:x',
					`DTSTART;TZID=America/New_York:${start}`,
					'DURATION:PT10M',
					'RRULE:FREQ=DAILY;COUNT=10',
					...extra,
					'END:VEVENT',
				),
			);
		const days = (file: ReturnType<typeof parseFile>) =>
			list(file, '2026-10-20T00:00:00Z', '2026-11-10T00:00:00Z').map((at) =>
				at.slice(5, 16),
			);
		// Skipped in UTC, on the day the clocks go back: 00:30 is 04:30Z, and 02:30 is 07:30Z.
		const utc = series('20261025T003000', 'EXDATE:20261101T043000Z');
		expect(days(utc)).toHaveLength(9);
		updateSeries(utc, { start: '2026-10-25T02:30:00' });
		expect(days(utc)).toHaveLength(9);
		expect(days(utc)).not.toContain('11-01T02:30');
		// Skipped by its date alone, then moved to an earlier hour of the same day.
		const bare = series('20261025T093000', 'EXDATE;VALUE=DATE:20261028');
		updateSeries(bare, { start: '2026-10-25T08:30:00' });
		expect(days(bare)).toHaveLength(9);
		expect(days(bare)).not.toContain('10-28T08:30');
		expect(days(bare)).toContain('10-27T08:30');
		// Changed on its own, and named in UTC.
		const changed = parseFile(
			series('20261025T003000')
				.toString()
				.replace(
					'END:VCALENDAR',
					lines(
						'BEGIN:VEVENT',
						'UID:x',
						'RECURRENCE-ID:20261101T043000Z',
						'DTSTART:20261101T200000Z',
						'DURATION:PT10M',
						'END:VEVENT',
						'END:VCALENDAR',
					),
				),
		);
		updateSeries(changed, { start: '2026-10-25T02:30:00' });
		expect(days(changed)).toHaveLength(10);
		expect(days(changed)).not.toContain('11-01T02:30');
		expect(days(changed)).toContain('11-01T20:00');
	});

	it('counts the night a time does not exist, as iCloud does', () => {
		// RFC 5545 section 3.3.10 says both "ignore it" and "read it as an explicit time
		// would be". iCloud counts that night, so the last date is the 9th there too.
		const file = createFile(
			{
				title: 'x',
				start: '2026-03-07T02:30:00',
				timeZone: 'America/New_York',
				recurrenceRule: 'FREQ=DAILY;COUNT=3',
			},
			'gap-00001',
		);
		expect(list(file, '2026-03-01T00:00:00Z', '2026-03-20T00:00:00Z')).toEqual([
			'2026-03-07T02:30:00-05:00',
			'2026-03-08T03:30:00-04:00',
			'2026-03-09T02:30:00-04:00',
		]);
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
		['FREQ=WEEKLY;COUNT=0', /not a repeat rule/],
		['FREQ=WEEKLY;INTERVAL=0', /not a repeat rule/],
		['FREQ=WEEKLY;UNTIL=20261340', /not a repeat rule/],
		['FREQ=WEEKLY;RSCALE=CHINESE', /not a repeat rule/],
		['FREQ=WEEKLY;BYDAY=MO;BYDAY=TU', /not a repeat rule/],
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

const zoneLines = (id: string, rule = 'FREQ=YEARLY;BYDAY=1SU;BYMONTH=11') => [
	'BEGIN:VTIMEZONE',
	`TZID:${id}`,
	'BEGIN:STANDARD',
	'DTSTART:16010101T020000',
	'TZOFFSETFROM:-0400',
	'TZOFFSETTO:-0500',
	`RRULE:${rule}`,
	'END:STANDARD',
	'END:VTIMEZONE',
];

describe('lengths and lookups', () => {
	const ends = (file: ReturnType<typeof parseFile>, from: string, to: string) =>
		occurrences(file, Date.parse(from), Date.parse(to), UTC)
			.sort((a, b) => a.start.wall - b.start.wall)
			.map(({ start, end }) => [format(start), format(end)]);

	it('works a length in hours out from each date', () => {
		const daily = (length: string) =>
			parseFile(
				calendar(
					'BEGIN:VEVENT',
					'UID:x',
					'DTSTART;TZID=America/New_York:20260306T120000',
					length,
					'RRULE:FREQ=DAILY;COUNT=2',
					'END:VEVENT',
				),
			);
		expect(
			ends(
				daily('DURATION:PT24H'),
				'2026-03-07T06:00:00Z',
				'2026-03-10T00:00:00Z',
			).at(-1),
		).toEqual(['2026-03-07T12:00:00-05:00', '2026-03-08T13:00:00-04:00']);
		expect(
			ends(
				daily('DURATION:P1D'),
				'2026-03-07T06:00:00Z',
				'2026-03-10T00:00:00Z',
			).at(-1),
		).toEqual(['2026-03-07T12:00:00-05:00', '2026-03-08T12:00:00-04:00']);
		// With an end, every date lasts as long as the first. iCloud agrees (measured).
		expect(
			ends(
				daily('DTEND;TZID=America/New_York:20260307T120000'),
				'2026-03-07T06:00:00Z',
				'2026-03-10T00:00:00Z',
			).at(-1),
		).toEqual(['2026-03-07T12:00:00-05:00', '2026-03-08T13:00:00-04:00']);
	});

	const periods = () =>
		parseFile(
			calendar(
				'BEGIN:VEVENT',
				'UID:x',
				'DTSTART:20260105T090000Z',
				'DTEND:20260105T100000Z',
				'RRULE:FREQ=WEEKLY;COUNT=1',
				'RDATE;VALUE=PERIOD:20260120T090000Z/20260120T120000Z,20260121T090000Z/PT90M',
				'END:VEVENT',
			),
		);
	it('keeps the length an added date brings along', () => {
		const file = periods();
		expect(ends(file, '2026-01-01T00:00:00Z', '2026-02-01T00:00:00Z')).toEqual([
			['2026-01-05T09:00:00Z', '2026-01-05T10:00:00Z'],
			['2026-01-20T09:00:00Z', '2026-01-20T12:00:00Z'],
			['2026-01-21T09:00:00Z', '2026-01-21T10:30:00Z'],
		]);
		expect(format(findOccurrence(file, '2026-01-20T09:00:00Z').end)).toBe(
			'2026-01-20T12:00:00Z',
		);
		expect(() => updateSeries(file, { start: '2026-01-05T10:00:00Z' })).toThrow(
			/length of their own/,
		);
	});

	it('counts alerts from what they hang on, for each date', () => {
		const file = parseFile(
			calendar(
				'BEGIN:VEVENT',
				'UID:x',
				'DTSTART:20260101T100000Z',
				'DTEND:20260101T110000Z',
				'RRULE:FREQ=DAILY;COUNT=2',
				...[
					'TRIGGER:-PT10M',
					'TRIGGER;RELATED=END:-PT15M',
					'TRIGGER;VALUE=DATE-TIME:20260101T094500Z',
				].flatMap((trigger) => [
					'BEGIN:VALARM',
					'ACTION:DISPLAY',
					trigger,
					'END:VALARM',
				]),
				'END:VEVENT',
			),
		);
		const read = new Map();
		const place = { id: 'a.ics', calendarId: 'home', etag: null };
		expect(
			occurrences(file, Date.UTC(2026, 0, 1), Date.UTC(2026, 0, 3), UTC).map(
				(one) => describeEvent(one, place, file, [], UTC, read).alerts,
			),
		).toEqual([
			// A quarter before the end is 45 minutes after the start.
			[-45, 10, 15],
			[-45, 10, 1455],
		]);
	});

	it('finds any date a list gave, in a crowded series or moved far away', () => {
		const crowded = parseFile(
			calendar(
				'BEGIN:VEVENT',
				'UID:x',
				'DTSTART:20200101T000000Z',
				'DTEND:20200101T001000Z',
				'RRULE:FREQ=DAILY;BYHOUR=0,2,4,6,8,10,12,14,16',
				'END:VEVENT',
			),
		);
		expect(format(findOccurrence(crowded, '2026-05-05T14:00:00Z').start)).toBe(
			'2026-05-05T14:00:00Z',
		);
		expect(() => findOccurrence(crowded, '2026-05-05T15:00:00Z')).toThrow(
			/no such occurrence/,
		);
		const series = createFile(
			{
				title: 'x',
				start: '2026-01-05T09:00:00',
				timeZone: 'Europe/Berlin',
				recurrenceRule: 'FREQ=DAILY;COUNT=5',
			},
			'moved-00001',
		);
		updateOccurrence(series, '2026-01-07T08:00:00Z', {
			start: '2028-06-01T09:00:00',
		});
		expect(format(findOccurrence(series, '2026-01-07T08:00:00Z').start)).toBe(
			'2028-06-01T09:00:00+02:00',
		);
		updateOccurrence(series, '2026-01-07', { title: 'Again' });
		expect(
			list(series, '2026-01-01T00:00:00Z', '2029-01-01T00:00:00Z'),
		).toHaveLength(5);
	});
});

describe('importing', () => {
	it('splits files by event and takes off what would mail someone', () => {
		const one = calendar(
			'METHOD:REQUEST',
			'BEGIN:VEVENT',
			'UID:one',
			'DTSTART:20260101T100000Z',
			'SUMMARY:One',
			'ORGANIZER:mailto:boss@example.com',
			'ATTENDEE;PARTSTAT=NEEDS-ACTION:mailto:ana@example.com',
			'BEGIN:VALARM',
			'ACTION:EMAIL',
			'ATTENDEE:mailto:victim@example.com',
			'TRIGGER:-PT5M',
			'END:VALARM',
			'END:VEVENT',
		);
		const two = calendar(
			...zoneLines('Used Zone'),
			...zoneLines('Unused Zone'),
			'BEGIN:VEVENT',
			'UID:two',
			'DTSTART;TZID=Used Zone:20260101T100000',
			'SUMMARY:Two',
			'END:VEVENT',
			'BEGIN:VEVENT',
			'UID:three',
			'DTSTART;TZID=Asia/Tokyo:20260101T100000',
			'END:VEVENT',
		);
		const parts = splitForImport(parseFiles(`${one}\r\n${two}`), 10);
		expect(parts.map(({ uid }) => uid)).toEqual(['one', 'two', 'three']);
		const [a, b, c] = parts.map(({ make }) => make().toString());
		expect(a).not.toMatch(/METHOD|ORGANIZER|ATTENDEE|VALARM/);
		expect(a).toContain('DTSTAMP');
		// Five hours behind all year. Bogota is the best known name for that.
		expect(b).toContain('DTSTART;TZID=America/Bogota:20260101T100000');
		expect(b).not.toMatch(/Used Zone|Unused Zone/);
		expect(c).toContain('BEGIN:VTIMEZONE\r\nTZID:Asia/Tokyo');
		expect(() => splitForImport(parseFiles(two), 1)).toThrow(/has 2 events/);
	});

	it('gives a zone the file made up a name iCloud keeps', () => {
		const made = (offsets: [string, string], ...body: string[]) => {
			const [winter, summer] = offsets;
			const change = (kind: string, from: string, to: string, rule: string) => [
				`BEGIN:${kind}`,
				'DTSTART:16010101T020000',
				`TZOFFSETFROM:${from}`,
				`TZOFFSETTO:${to}`,
				`RRULE:FREQ=YEARLY;${rule}`,
				`END:${kind}`,
			];
			const [part] = splitForImport(
				parseFiles(
					calendar(
						'BEGIN:VTIMEZONE',
						'TZID:Customized Time Zone',
						...change('STANDARD', summer, winter, 'BYDAY=1SU;BYMONTH=11'),
						...change('DAYLIGHT', winter, summer, 'BYDAY=2SU;BYMONTH=3'),
						'END:VTIMEZONE',
						'BEGIN:VEVENT',
						'UID:x',
						...body,
						'END:VEVENT',
					),
				),
				10,
			);
			return part?.make().toString() ?? '';
		};
		const at = (name: string, time: string) =>
			`${name};TZID=Customized Time Zone:${time}`;
		const eastern: [string, string] = ['-0500', '-0400'];
		const flight = made(
			eastern,
			at('DTSTART', '20260701T100000'),
			at('DTEND', '20260701T110000'),
		);
		expect(flight).toContain('DTSTART;TZID=America/New_York:20260701T100000');
		expect(flight).toContain('DTEND;TZID=America/New_York:20260701T110000');
		expect(flight).not.toContain('Customized');
		expect(
			made(
				eastern,
				at('DTSTART', '20260601T100000'),
				'RRULE:FREQ=WEEKLY',
				at('EXDATE', '20260608T100000'),
			),
		).toMatch(/EXDATE;TZID=America\/New_York:20260608T100000/);
		// New York had other rules in March 2005, so its name would move these dates.
		expect(() =>
			made(eastern, at('DTSTART', '20050320T100000'), 'RRULE:FREQ=DAILY'),
		).toThrow(/time zone iCloud does not know/);
		// Nobody lives by this clock: 7 hours 13 minutes ahead.
		const odd: [string, string] = ['+0713', '+0813'];
		const alone = made(
			odd,
			at('DTSTART', '20260101T100000'),
			at('DTEND', '20260101T110000'),
			'SUMMARY:x',
		);
		expect(alone).toContain('DTSTART:20260101T024700Z');
		expect(alone).toContain('DTEND:20260101T034700Z');
		expect(alone).not.toContain('Customized');
		expect(() =>
			made(odd, at('DTSTART', '20260101T100000'), 'RRULE:FREQ=DAILY'),
		).toThrow(/time zone iCloud does not know/);
	});

	it('takes a zone for another only when the clocks agree for good', () => {
		const made = (zone: string[], tzid = 'Mine', start = '20260110T100000') => {
			const [part] = splitForImport(
				parseFiles(
					calendar(
						'BEGIN:VTIMEZONE',
						`TZID:${tzid}`,
						...zone,
						'END:VTIMEZONE',
						'BEGIN:VEVENT',
						'UID:x',
						`DTSTART;TZID=${tzid}:${start}`,
						'RRULE:FREQ=YEARLY;COUNT=6',
						'END:VEVENT',
					),
				),
				10,
			);
			return part?.make().toString() ?? '';
		};
		const from = (start: string, before: string, after: string) => [
			'BEGIN:STANDARD',
			`DTSTART:${start}`,
			`TZOFFSETFROM:${before}`,
			`TZOFFSETTO:${after}`,
			'END:STANDARD',
		];
		const always = from('19700101T000000', '+0100', '+0100');
		expect(made(always)).toContain('DTSTART;TZID=Africa/Lagos:');
		// Lagos too, but only until 2030.
		expect(() =>
			made([...always, ...from('20300101T000000', '+0100', '+0200')]),
		).toThrow(/time zone iCloud does not know/);
		expect(made(from('19700101T000000', '+0000', '+0000'))).toContain(
			'DTSTART;TZID=UTC:',
		);
	});

	it("goes by Outlook's own names, but not by what only looks like one", () => {
		const imported = (
			tzid: string,
			[winter, summer]: [string, string],
			start: string,
			...body: string[]
		) => {
			const [part] = splitForImport(
				parseFiles(
					calendar(
						...(winter
							? [
									'BEGIN:VTIMEZONE',
									`TZID:${tzid}`,
									'BEGIN:STANDARD',
									'DTSTART:16010101T020000',
									`TZOFFSETFROM:${summer}`,
									`TZOFFSETTO:${winter}`,
									'RRULE:FREQ=YEARLY;BYDAY=1SU;BYMONTH=11',
									'END:STANDARD',
									'BEGIN:DAYLIGHT',
									'DTSTART:16010101T020000',
									`TZOFFSETFROM:${winter}`,
									`TZOFFSETTO:${summer}`,
									'RRULE:FREQ=YEARLY;BYDAY=2SU;BYMONTH=3',
									'END:DAYLIGHT',
									'END:VTIMEZONE',
								]
							: []),
						'BEGIN:VEVENT',
						'UID:x',
						`DTSTART;TZID=${tzid}:${start}`,
						...body,
						'END:VEVENT',
					),
				),
				10,
			);
			return part?.make().toString() ?? '';
		};
		const yearly = 'RRULE:FREQ=YEARLY';
		// The rules in the file are not those of 2005, and iCloud goes by the name too.
		expect(
			imported(
				'Eastern Standard Time',
				['-0500', '-0400'],
				'20050320T100000',
				yearly,
			),
		).toContain('DTSTART;TZID=America/New_York:20050320T100000');
		// Some files leave the definition out.
		expect(
			imported('India Standard Time', ['', ''], '20260110T100000', yearly),
		).toContain('DTSTART;TZID=Asia/Kolkata:20260110T100000');
		for (const name of ['Custom Standard Time', 'Eastern Standard Time']) {
			expect(() =>
				imported(name, ['+0713', '+0813'], '20260110T100000', yearly),
			).toThrow(/time zone iCloud does not know/);
			expect(imported(name, ['+0713', '+0813'], '20260110T100000')).toContain(
				'DTSTART:20260110T024700Z',
			);
		}
	});

	it('looks again when a zone it knows changes later on', () => {
		// One hour ahead until 2000 and two after that, in two events of one file.
		const parts = splitForImport(
			parseFiles(
				calendar(
					'BEGIN:VTIMEZONE',
					'TZID:Mine',
					'BEGIN:STANDARD',
					'DTSTART:19500101T000000',
					'TZOFFSETFROM:+0100',
					'TZOFFSETTO:+0100',
					'END:STANDARD',
					'BEGIN:STANDARD',
					'DTSTART:20000101T000000',
					'TZOFFSETFROM:+0100',
					'TZOFFSETTO:+0200',
					'END:STANDARD',
					'END:VTIMEZONE',
					...['19710110', '19711110', '19730110', '20260110'].flatMap((day) => [
						'BEGIN:VEVENT',
						`UID:${day}`,
						`DTSTART;TZID=Mine:${day}T100000`,
						'END:VEVENT',
					]),
				),
			),
			10,
		).map(
			({ make }) =>
				/BEGIN:VEVENT[\s\S]*(DTSTART[^\r]*)/.exec(make().toString())?.[1],
		);
		expect(parts).toEqual([
			'DTSTART;TZID=Africa/Lagos:19710110T100000',
			'DTSTART;TZID=Africa/Lagos:19711110T100000',
			// Within 28 years of the change, no zone has this clock.
			'DTSTART:19730110T090000Z',
			'DTSTART;TZID=Africa/Johannesburg:20260110T100000',
		]);
	});

	it('gives an event without a uid the same one every time', () => {
		const uids = (stamp: string, title = 'Gym') =>
			splitForImport(
				parseFiles(
					calendar(
						...[title, title, 'Swim'].flatMap((summary) => [
							'BEGIN:VEVENT',
							`DTSTAMP:${stamp}`,
							'DTSTART:20260101T100000Z',
							`SUMMARY:${summary}`,
							'END:VEVENT',
						]),
					),
				),
				10,
			).map(({ uid }) => uid);
		const first = uids('20260101T000000Z');
		// Exported again a day later, it is still the same event.
		expect(uids('20260102T000000Z')).toEqual(first);
		expect(new Set(first).size).toBe(3);
		expect(uids('20260101T000000Z', 'Run')[0]).not.toBe(first[0]);
	});

	it('refuses what is not a calendar', () => {
		expect(() => parseFiles('hello')).toThrow(/can read/);
		expect(() =>
			parseFiles('BEGIN:VCARD\r\nVERSION:3.0\r\nFN:x\r\nEND:VCARD'),
		).toThrow(/calendar file/);
	});
});

describe('hostile and broken events', () => {
	it.each([
		'FREQ=DAILY;BYMONTH=2;BYMONTHDAY=30',
		'FREQ=DAILY;BYDAY=2MO;BYMONTHDAY=20',
		'FREQ=DAILY;INTERVAL=999999999',
		'FREQ=WEEKLY;INTERVAL=999999999',
		'FREQ=WEEKLY;BYWEEKNO=53;BYMONTH=6',
		'FREQ=DAILY;COUNT=999999999;BYMONTH=2;BYMONTHDAY=30',
		'FREQ=SECONDLY',
		'FREQ=YEARLY;RSCALE=CHINESE',
	])('%s takes no time', (rule) => {
		const file = parseFile(
			calendar(
				'BEGIN:VEVENT',
				'UID:x',
				'DTSTART:20200101T100000Z',
				`RRULE:${rule}`,
				'END:VEVENT',
			),
		);
		const begin = Date.now();
		try {
			list(file, '2026-01-01T00:00:00Z', '2036-01-01T00:00:00Z');
		} catch (error) {
			expect(String(error)).toMatch(/does not work out/);
		}
		expect(Date.now() - begin).toBeLessThan(500);
	});

	it('refuses a zone that changes by the second, and reads one from 1601 fast', () => {
		const at = (rule: string) =>
			parseFile(
				calendar(
					...zoneLines('Odd', rule),
					'BEGIN:VEVENT',
					'UID:x',
					'DTSTART;TZID=Odd:20260715T100000',
					'END:VEVENT',
				),
			);
		expect(() => describeFirst(at('FREQ=SECONDLY'))).toThrow(
			/time zone that cannot be read/,
		);
		const begin = Date.now();
		for (let i = 0; i < 300; i++)
			describeFirst(at('FREQ=YEARLY;BYDAY=1SU;BYMONTH=11'));
		expect(Date.now() - begin).toBeLessThan(1500);
	});

	it('leaves out a stamp or alert it cannot read, and keeps the event', () => {
		const file = parseFile(
			calendar(
				'BEGIN:VEVENT',
				'UID:x',
				'DTSTART:20260101T100000Z',
				'CREATED:',
				'LAST-MODIFIED:20260101',
				'SUMMARY:Fine',
				'BEGIN:VALARM',
				'ACTION:DISPLAY',
				'TRIGGER:soon',
				'END:VALARM',
				'END:VEVENT',
			),
		);
		expect(describeFirst(file)).toMatchObject({
			title: 'Fine',
			createdAt: null,
			alerts: [],
		});
	});

	it('never lets a field start a new line of its own', () => {
		const evil =
			'x\r\nATTENDEE:mailto:victim@example.org\rATTENDEE:mailto:v2@example.org\u000bend';
		const file = createFile(
			{
				title: evil,
				start: '2026-01-01',
				description: evil,
				location: evil,
				url: evil,
			},
			'evil-00001',
		);
		addGuests(
			file,
			[
				{
					email: 'bo@example.org',
					name: 'Bo "B"\r\nATTENDEE:mailto:victim@example.org',
				},
			],
			{
				addresses: ['/me/principal'],
				organizer: '/me/principal/',
				name: 'Me\nORGANIZER:x',
			},
		);
		const again = parseFile(writeFile(file));
		const lines = writeFile(file)
			.replaceAll('\r\n ', '')
			.split(/\r\n|\r|\n/);
		expect(lines.filter((l) => /^(ATTENDEE|ORGANIZER)/.test(l))).toHaveLength(
			3,
		);
		expect(lines.join('')).not.toMatch(/[\u0000-\u0008\u000b-\u001f]/);
		expect(describeFirst(again).attendees.map(({ email }) => email)).toEqual([
			null,
			'bo@example.org',
		]);
		expect(() =>
			createFile(
				{
					title: 'x',
					start: '2026-01-01',
					recurrenceRule: 'FREQ=DAILY\r\nATTENDEE:mailto:v@example.org',
				},
				'evil-00002',
			),
		).toThrow(/not a repeat rule/);
	});
});

describe('changing times and zones', () => {
	const one = (start: string, end: string, timeZone?: string) =>
		createFile({ title: 'x', start, end, timeZone }, 'zones-00001');
	it.each([
		[
			'America/New_York',
			'Europe/London',
			'2026-06-01T09:00:00+01:00',
			'2026-06-01T10:00:00+01:00',
		],
		[
			'America/Los_Angeles',
			'Asia/Tokyo',
			'2026-06-01T09:00:00+09:00',
			'2026-06-01T10:00:00+09:00',
		],
		[
			'Asia/Tokyo',
			'America/Los_Angeles',
			'2026-06-01T09:00:00-07:00',
			'2026-06-01T10:00:00-07:00',
		],
	])('moves 09:00 to 10:00 from %s to %s', (from, to, start, end) => {
		const file = one('2026-06-01T09:00:00', '2026-06-01T10:00:00', from);
		updateSeries(file, { start: '2026-06-01T09:00:00', timeZone: to });
		expect(describeFirst(file)).toMatchObject({ start, end, timeZone: to });
	});

	it('gives a zone to an event created with only an offset', () => {
		const file = one('2026-06-01T09:30:00+05:30', '2026-06-01T10:30:00+05:30');
		expect(() => updateSeries(file, { recurrenceRule: 'FREQ=WEEKLY' })).toThrow(
			/needs timeZone/,
		);
		updateSeries(file, {
			start: '2026-06-01T09:30:00',
			timeZone: 'Asia/Kolkata',
			recurrenceRule: 'FREQ=WEEKLY',
		});
		expect(describeFirst(file)).toMatchObject({
			start: '2026-06-01T09:30:00+05:30',
			end: '2026-06-01T10:30:00+05:30',
		});
	});

	it('keeps both zones of a flight', () => {
		const file = parseFile(
			calendar(
				'BEGIN:VEVENT',
				'UID:f',
				'DTSTART;TZID=America/New_York:20260601T180000',
				'DTEND;TZID=Europe/London:20260602T060000',
				'END:VEVENT',
			),
		);
		updateSeries(file, { start: '2026-06-01T19:00:00' });
		expect(describeFirst(file)).toMatchObject({
			start: '2026-06-01T19:00:00-04:00',
			end: '2026-06-02T07:00:00+01:00',
		});
		updateSeries(file, { end: '2026-06-02T07:30:00' });
		expect(describeFirst(file).end).toBe('2026-06-02T07:30:00+01:00');
	});

	it.each([
		[
			'Europe/Berlin',
			'2026-12-01T09:00:00',
			'UNTIL=20261231T080000Z',
			{ timeZone: 'America/New_York' },
		],
		[
			'Asia/Tokyo',
			'2026-12-01T09:00:00',
			'UNTIL=20261231',
			{ timeZone: 'America/Los_Angeles' },
		],
		[
			'America/Los_Angeles',
			'2026-12-01T09:00:00',
			'UNTIL=20261231',
			{ timeZone: 'Asia/Tokyo' },
		],
		[
			'Pacific/Auckland',
			'2026-12-01T20:00:00',
			'UNTIL=20261231',
			{ start: '2026-12-01' },
		],
		[
			'America/New_York',
			'2026-12-01T03:00:00',
			'UNTIL=20261231',
			{ start: '2026-12-01' },
		],
	])(
		'a daily series in %s still ends on 31 December',
		(timeZone, start, until, change) => {
			const file = createFile(
				{ title: 'x', start, timeZone, recurrenceRule: `FREQ=DAILY;${until}` },
				'until-00001',
			);
			updateSeries(file, { start, ...change });
			const again = parseFile(writeFile(file));
			expect(
				list(again, '2026-12-29T00:00:00Z', '2027-02-01T00:00:00Z')
					.map((d) => d.slice(0, 10))
					.at(-1),
			).toBe('2026-12-31');
			expect(
				list(again, '2026-11-01T00:00:00Z', '2027-02-01T00:00:00Z'),
			).toHaveLength(31);
		},
	);

	it('refuses a later date of the series as its new start', () => {
		const file = createFile(
			{
				title: 'x',
				start: '2026-01-05T09:00:00',
				timeZone: 'Europe/Berlin',
				recurrenceRule: 'FREQ=DAILY;UNTIL=20260330',
			},
			'later-00001',
		);
		expect(() => updateSeries(file, { start: '2026-02-10T10:00:00' })).toThrow(
			/first date of the whole series, now 2026-01-05T09:00:00\+01:00/,
		);
		updateSeries(file, { start: '2026-01-05T10:00:00' });
		expect(
			list(file, '2026-01-01T00:00:00Z', '2026-05-01T00:00:00Z'),
		).toHaveLength(85);
		const weekly = createFile(
			{ title: 'x', start: '2026-01-05', recurrenceRule: 'FREQ=WEEKLY' },
			'later-00002',
		);
		updateSeries(weekly, { start: '2026-01-06' });
		expect(
			list(weekly, '2026-01-01T00:00:00Z', '2026-01-20T00:00:00Z'),
		).toEqual(['2026-01-06', '2026-01-13']);
	});
});

it('knows an event again in the order iCloud gives it back', () => {
	const one = (...body: string[]) =>
		parseFile(calendar('BEGIN:VEVENT', 'UID:x', ...body, 'END:VEVENT'));
	const alarm = (...body: string[]) => ['BEGIN:VALARM', ...body, 'END:VALARM'];
	const sent = one(
		'DTSTART:20260101T100000Z',
		'SUMMARY:Pay; "rent"',
		'RRULE:FREQ=MONTHLY;INTERVAL=2;BYMONTHDAY=1,-1;WKST=SU',
		...alarm('ACTION:DISPLAY', 'TRIGGER:-PT10M'),
		...alarm('ACTION:DISPLAY', 'TRIGGER:-PT1H'),
	);
	const back = (title: string, first = '-PT1H') =>
		one(
			`SUMMARY:${title}`,
			'RRULE:FREQ=MONTHLY;WKST=SU;INTERVAL=2;BYMONTHDAY=1,-1',
			'DTSTART:20260101T100000Z',
			...alarm(`TRIGGER:${first}`, 'ACTION:DISPLAY'),
			...alarm('TRIGGER:-PT10M', 'ACTION:DISPLAY'),
		);
	expect(sameEvents(sent, back('Pay; "rent"'))).toBe(true);
	expect(sameEvents(sent, back('Pay "rent"'))).toBe(false);
	expect(sameEvents(sent, back('Pay; "rent"', '-PT2H'))).toBe(false);
});

it("keeps the line break in Apple's map address", () => {
	const line =
		'X-APPLE-STRUCTURED-LOCATION;VALUE=URI;X-ADDRESS="Street 1\\nNew York":geo:1,2';
	const file = parseFile(
		calendar(
			'BEGIN:VEVENT',
			'UID:x',
			'DTSTART:20260101T100000Z',
			line,
			'END:VEVENT',
		),
	);
	updateSeries(file, { title: 'New' });
	const text = writeFile(file).replaceAll('\r\n ', '');
	expect(text).toContain('Street 1\\nNew York');
	expect(text).not.toContain('^n');
});
