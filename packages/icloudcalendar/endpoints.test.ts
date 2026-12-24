import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { forgetAccounts } from './dav';
import { APPLE_ID, FakeICloud, HOME, ORGANIZER, PASSWORD } from './fake-icloud';
import { iCloudCalendarEndpointSchemas, icloudcalendar } from './index';

let icloud: FakeICloud;
const setUp = () =>
	createCorsair({
		plugins: [icloudcalendar({ appleId: APPLE_ID, key: PASSWORD })],
	}).icloudcalendar.api;
let api: ReturnType<typeof setUp>;

beforeEach(() => {
	forgetAccounts();
	icloud = new FakeICloud();
	jest.spyOn(globalThis, 'fetch').mockImplementation(icloud.fetch);
	api = setUp();
});

const calendar = (...body: string[]) =>
	[
		'BEGIN:VCALENDAR',
		'VERSION:2.0',
		'PRODID:-//Apple//EN',
		...body,
		'END:VCALENDAR',
	].join('\r\n');
const event = (uid: string, ...body: string[]) =>
	calendar(
		'BEGIN:VEVENT',
		`UID:${uid}`,
		'DTSTAMP:20260101T000000Z',
		...body,
		'END:VEVENT',
	);
const lunch = event(
	'lunch',
	'DTSTART;TZID=America/New_York:20260115T120000',
	'DTEND;TZID=America/New_York:20260115T130000',
	'SUMMARY:Lunch & learn &amp; café',
);
const invitation = (partstat = 'NEEDS-ACTION') =>
	event(
		'invited',
		'DTSTART:20260115T150000Z',
		'DTEND:20260115T160000Z',
		'SUMMARY:Review',
		'ORGANIZER;CN=Bo:mailto:bo@example.org',
		'ATTENDEE;CN=Bo;PARTSTAT=ACCEPTED;ROLE=CHAIR:mailto:bo@example.org',
		`ATTENDEE;CN=Ana;PARTSTAT=${partstat};RSVP=TRUE;EMAIL=ana@example.com:/1234567/principal/`,
		'ATTENDEE;CN=Cy;ROLE=OPT-PARTICIPANT;PARTSTAT=TENTATIVE:tel:+IN+919812345678',
	);
const january = { from: '2026-01-01', to: '2026-02-01' };

describe('account and calendars', () => {
	it('account.get names the owner', async () => {
		expect(await api.account.get({})).toEqual({
			name: 'Ana Silva',
			emails: ['ana@example.com', 'ana.silva@icloud.com'],
			phones: ['+919876543210'],
		});
	});

	it('calendars.list leaves out the inbox and the old reminder lists', async () => {
		icloud.calendars.set('shared', {
			name: 'Team',
			readOnly: true,
			shared: true,
			events: new Map(),
		});
		const { calendars } = await api.calendars.list({});
		expect(calendars).toEqual([
			{
				id: 'home',
				name: 'Home & family',
				color: '#1BADF8',
				description: null,
				readOnly: false,
				shared: false,
				isDefault: true,
			},
			{
				id: 'work',
				name: 'Work',
				color: null,
				description: null,
				readOnly: false,
				shared: false,
				isDefault: false,
			},
			{
				id: 'shared',
				name: 'Team',
				color: null,
				description: null,
				readOnly: true,
				shared: true,
				isDefault: false,
			},
		]);
	});

	it('calendars.create escapes the name and writes the color as Apple does', async () => {
		const { calendar: made } = await api.calendars.create({
			name: 'R&D <2>',
			color: '#ff2968',
		});
		const sent = icloud.calls.find(({ method }) => method === 'MKCALENDAR');
		expect(sent?.body).toContain(
			'<d:displayname>R&amp;D &lt;2&gt;</d:displayname>',
		);
		expect(sent?.body).toContain(
			'<a:calendar-color>#FF2968FF</a:calendar-color>',
		);
		expect(sent?.body).toContain('<c:comp name="VEVENT"/>');
		expect(sent?.url).toBe(`${HOME}${made.id}/`);
		expect(made.color).toBe('#FF2968');
	});

	it('calendars.update changes what is sent and says when iCloud refused it', async () => {
		const { calendar: changed } = await api.calendars.update({
			calendarId: 'work',
			name: 'Office',
		});
		expect(changed.name).toBe('Office');
		await expect(api.calendars.update({ calendarId: 'work' })).rejects.toThrow(
			/name, color or description/,
		);
		icloud.queue.push(({ method }) =>
			method === 'PROPPATCH'
				? new Response(
						'<multistatus xmlns="DAV:"><response><href>/x/</href><propstat><prop><displayname/></prop><status>HTTP/1.1 403 Forbidden</status></propstat></response></multistatus>',
						{ status: 207 },
					)
				: null,
		);
		await expect(
			api.calendars.update({ calendarId: 'work', name: 'x' }),
		).rejects.toThrow(/did not change/);
	});

	it('calendars.delete only deletes a calendar', async () => {
		expect(await api.calendars.delete({ calendarId: 'work' })).toEqual({
			deleted: true,
			calendarId: 'work',
		});
		expect(icloud.calendars.has('work')).toBe(false);
		await expect(api.calendars.delete({ calendarId: 'tasks' })).rejects.toThrow(
			/not a calendar with events/,
		);
		await expect(api.calendars.delete({ calendarId: '..' })).rejects.toThrow(
			/not one iCloud uses/,
		);
		expect(icloud.calendars.has('tasks')).toBe(true);
	});
});

describe('reading events', () => {
	it('events.list reads every calendar, soonest first, and leaves out what is outside the range', async () => {
		icloud.put('home', 'lunch.ics', lunch);
		icloud.put('work', 'review.ics', invitation());
		icloud.put(
			'work',
			'old.ics',
			event(
				'old',
				'DTSTART:20250101T100000Z',
				'DTEND:20250101T110000Z',
				'SUMMARY:Old',
			),
		);
		const { events, truncated, problems } = await api.events.list(january);
		expect(
			events.map(({ title, calendarName }) => [title, calendarName]),
		).toEqual([
			['Review', 'Work'],
			['Lunch & learn &amp; café', 'Home & family'],
		]);
		expect({ truncated, problems }).toEqual({ truncated: false, problems: [] });
		expect(events[0]).toMatchObject({
			id: 'review.ics',
			calendarId: 'work',
			etag: '"v2"',
			organizer: { name: 'Bo', email: 'bo@example.org', phone: null },
			myResponse: 'needsAction',
		});
		expect(events[0]?.attendees).toEqual([
			{
				name: 'Bo',
				email: 'bo@example.org',
				phone: null,
				response: 'accepted',
				optional: false,
				self: false,
			},
			{
				name: 'Ana',
				email: 'ana@example.com',
				phone: null,
				response: 'needsAction',
				optional: false,
				self: true,
			},
			{
				name: 'Cy',
				email: null,
				phone: '+919812345678',
				response: 'tentative',
				optional: true,
				self: false,
			},
		]);
		const reports = icloud.calls.filter(({ method }) => method === 'REPORT');
		expect(reports.map(({ url }) => url)).toEqual([
			`${HOME}home/`,
			`${HOME}work/`,
		]);
		expect(reports[0]?.headers.depth).toBe('1');
		expect(reports[0]?.body).toContain(
			'<c:time-range start="20260101T000000Z" end="20260201T000000Z"/>',
		);
	});

	it('events.list reads the range and shows the times in timeZone', async () => {
		icloud.put('home', 'lunch.ics', lunch);
		const { events } = await api.events.list({
			...january,
			timeZone: 'Asia/Kolkata',
		});
		expect(events[0]).toMatchObject({
			start: '2026-01-15T22:30:00+05:30',
			timeZone: 'America/New_York',
		});
		expect(icloud.calls.at(-1)?.body).toContain('start="20251231T183000Z"');
	});

	it('events.list searches without minding accents or case, and says when there is more', async () => {
		icloud.put('home', 'lunch.ics', lunch);
		icloud.put(
			'home',
			'b.ics',
			event('b', 'DTSTART:20260116T100000Z', 'SUMMARY:Cafe run'),
		);
		expect(
			(await api.events.list({ ...january, query: 'CAFÉ' })).events,
		).toHaveLength(2);
		expect(
			(await api.events.list({ ...january, query: 'cafe learn' })).events,
		).toHaveLength(1);
		const one = await api.events.list({ ...january, limit: 1 });
		expect(one).toMatchObject({ truncated: true });
		expect(one.events).toHaveLength(1);
	});

	it('events.list reports a broken event or calendar and returns the rest', async () => {
		icloud.put('home', 'lunch.ics', lunch);
		icloud.put('home', 'broken.ics', 'BEGIN:VCALENDAR\r\nnonsense');
		const { events, problems } = await api.events.list({
			...january,
			calendarIds: ['home', 'gone'],
		});
		expect(events).toHaveLength(1);
		expect(
			problems.sort((a, b) => a.calendarId.localeCompare(b.calendarId)),
		).toEqual([
			{
				calendarId: 'gone',
				eventId: null,
				reason: 'There is no calendar with this id.',
			},
			{
				calendarId: 'home',
				eventId: 'broken.ics',
				reason: expect.stringMatching(/can read/),
			},
		]);
		await expect(
			api.events.list({ ...january, calendarIds: ['gone'] }),
		).rejects.toThrow(/no calendar with this id/);
	});

	it.each([
		[{ from: '2026-02-01', to: '2026-01-01' }, /later than from/],
		[{ from: '2026-02-01', to: '2046-01-01' }, /ten years/],
		[{ from: 'today', to: '2026-01-01' }, /not a time/],
		[{ ...january, timeZone: 'Nowhere' }, /time zone name/],
	])('events.list refuses the range %j', async (input, message) => {
		await expect(api.events.list(input)).rejects.toThrow(message);
	});

	it('events.get reads one event, or one date of a series', async () => {
		icloud.put(
			'home',
			'gym.ics',
			event(
				'gym',
				'DTSTART;TZID=Europe/London:20260105T070000',
				'DTEND;TZID=Europe/London:20260105T080000',
				'RRULE:FREQ=WEEKLY',
				'SUMMARY:Gym',
			),
		);
		const whole = await api.events.get({
			calendarId: 'home',
			eventId: 'gym.ics',
		});
		expect(whole.event).toMatchObject({
			start: '2026-01-05T07:00:00Z'.replace('Z', '+00:00'),
			recurrenceRule: 'FREQ=WEEKLY',
			occurrence: null,
			etag: '"v1"',
		});
		const one = await api.events.get({
			calendarId: 'home',
			eventId: 'gym.ics',
			occurrence: '2026-07-06T06:00:00Z',
		});
		expect(one.event).toMatchObject({
			start: '2026-07-06T07:00:00+01:00',
			occurrence: '2026-07-06T06:00:00Z',
		});
		// Naming the day is enough.
		expect(
			(
				await api.events.get({
					calendarId: 'home',
					eventId: 'gym.ics',
					occurrence: '2026-07-06',
				})
			).event.start,
		).toBe('2026-07-06T07:00:00+01:00');
		await expect(
			api.events.get({ calendarId: 'home', eventId: 'nope.ics' }),
		).rejects.toThrow(/nothing with that id/);
	});

	it('events.export returns the file as iCloud has it', async () => {
		icloud.put('home', 'lunch.ics', lunch);
		const file = await api.events.export({
			calendarId: 'home',
			eventId: 'lunch.ics',
		});
		expect(file).toMatchObject({
			contentType: 'text/calendar',
			filename: 'lunch.ics',
			byteLength: Buffer.byteLength(lunch),
		});
		expect(
			file.text ?? Buffer.from(file.contentBase64 ?? '', 'base64').toString(),
		).toBe(lunch);
	});

	it('availability.get joins busy times and skips free, cancelled and declined ones', async () => {
		const busy = (uid: string, from: string, to: string, ...more: string[]) =>
			icloud.put(
				'home',
				`${uid}.ics`,
				event(
					uid,
					`DTSTART:20260115T${from}00Z`,
					`DTEND:20260115T${to}00Z`,
					...more,
				),
			);
		busy('a', '0900', '1000');
		busy('b', '0930', '1100');
		busy('c', '1100', '1130');
		busy('d', '1300', '1400', 'TRANSP:TRANSPARENT');
		busy('e', '1400', '1430', 'STATUS:CANCELLED');
		icloud.put('work', 'f.ics', invitation('DECLINED'));
		busy('g', '1700', '1800');
		expect(await api.availability.get(january)).toEqual({
			busy: [
				{ start: '2026-01-15T09:00:00Z', end: '2026-01-15T11:30:00Z' },
				{ start: '2026-01-15T17:00:00Z', end: '2026-01-15T18:00:00Z' },
			],
			problems: [],
		});
	});
});

describe('writing events', () => {
	const make = (fields: object = {}) =>
		api.events.create({
			title: 'Call',
			start: '2026-01-15T10:00:00',
			timeZone: 'America/New_York',
			...fields,
		});

	it('events.create uses the default calendar and never overwrites', async () => {
		const { event: made } = await make({ uid: 'call-0001', alerts: [5] });
		expect(made).toMatchObject({
			id: 'call-0001.ics',
			calendarId: 'home',
			etag: '"v1"',
			end: '2026-01-15T11:00:00-05:00',
			alerts: [5],
		});
		const sent = icloud.calls.at(-1);
		expect(sent).toMatchObject({
			method: 'PUT',
			url: `${HOME}home/call-0001.ics`,
		});
		expect(sent?.headers).toMatchObject({
			'if-none-match': '*',
			'content-type': 'text/calendar; charset=utf-8',
		});
		expect(sent?.body).toContain('BEGIN:VTIMEZONE');
		await expect(make({ uid: 'call-0001' })).rejects.toThrow(
			/already in the calendar/,
		);
	});

	it('events.update saves over the version it read, and nothing else', async () => {
		icloud.put('home', 'lunch.ics', lunch);
		const { event: changed } = await api.events.update({
			calendarId: 'home',
			eventId: 'lunch.ics',
			title: 'Dinner',
			etag: '"v1"',
		});
		expect(changed).toMatchObject({ title: 'Dinner', etag: '"v2"' });
		expect(icloud.calls.at(-1)?.headers['if-match']).toBe('"v1"');
		await expect(
			api.events.update({
				calendarId: 'home',
				eventId: 'lunch.ics',
				title: 'x',
				etag: '"v1"',
			}),
		).rejects.toThrow(/changed since you read it/);
		await expect(
			api.events.update({ calendarId: 'home', eventId: 'lunch.ics' }),
		).rejects.toThrow(/at least one field/);
	});

	it('events.update loses to a change made while it ran', async () => {
		icloud.put('home', 'lunch.ics', lunch);
		icloud.queue.push(({ method }) => {
			if (method === 'PUT') icloud.put('home', 'lunch.ics', lunch);
			return null;
		});
		await expect(
			api.events.update({
				calendarId: 'home',
				eventId: 'lunch.ics',
				title: 'x',
			}),
		).rejects.toThrow(/412.*changed since it was read/);
		expect(icloud.ics('home', 'lunch.ics')).toBe(lunch);
	});

	it('events.delete removes the event, or one date of a series', async () => {
		await make({ uid: 'series-01', recurrenceRule: 'FREQ=DAILY;COUNT=3' });
		const where = { calendarId: 'home', eventId: 'series-01.ics' };
		expect(
			await api.events.delete({ ...where, occurrence: '2026-01-16T15:00:00Z' }),
		).toMatchObject({ occurrence: '2026-01-16T15:00:00Z' });
		expect(
			(await api.events.list(january)).events.map(({ start }) =>
				start.slice(0, 10),
			),
		).toEqual(['2026-01-15', '2026-01-17']);
		await expect(
			api.events.delete({ ...where, etag: '"old"' }),
		).rejects.toThrow(/412/);
		await api.events.delete(where);
		expect((await api.events.list(january)).events).toEqual([]);
	});

	it('events.move keeps the id and refuses to overwrite', async () => {
		icloud.put('home', 'lunch.ics', lunch);
		expect(
			await api.events.move({
				calendarId: 'home',
				eventId: 'lunch.ics',
				toCalendarId: 'work',
			}),
		).toEqual({ eventId: 'lunch.ics', calendarId: 'work' });
		expect(icloud.calls.at(-1)?.headers).toMatchObject({
			destination: `${HOME}work/lunch.ics`,
			overwrite: 'F',
		});
		await expect(
			api.events.move({
				calendarId: 'work',
				eventId: 'lunch.ics',
				toCalendarId: 'work',
			}),
		).rejects.toThrow(/already in that calendar/);
	});

	it('events.import adds each event once and says which failed', async () => {
		const file = {
			base64: Buffer.from(
				calendar(
					'METHOD:REQUEST',
					...['one', 'has/slash'].flatMap((uid) => [
						'BEGIN:VEVENT',
						`UID:${uid}`,
						'DTSTART:20260110T100000Z',
						`SUMMARY:${uid}`,
						'ORGANIZER:mailto:bo@example.org',
						'END:VEVENT',
					]),
				),
			).toString('base64'),
		};
		icloud.put('home', 'one.ics', lunch);
		const { imported, failed } = await api.events.import({
			calendarId: 'home',
			file,
		});
		expect(imported).toEqual([
			{
				eventId: expect.stringMatching(/^[0-9a-f]{40}\.ics$/),
				title: 'has/slash',
			},
		]);
		expect(failed).toEqual([
			{
				title: 'one',
				reason: expect.stringMatching(/already in the calendar/),
			},
		]);
		expect(icloud.ics('home', imported[0]?.eventId ?? '')).not.toContain(
			'ORGANIZER',
		);
		await expect(
			api.events.import({
				calendarId: 'home',
				file: { base64: Buffer.from('hi').toString('base64') },
			}),
		).rejects.toThrow(/can read/);
	});
});

describe('guests', () => {
	const where = { calendarId: 'home', eventId: 'lunch.ics' };
	beforeEach(() => icloud.put('home', 'lunch.ics', lunch));

	it('events.invite names the owner the way iCloud needs to send anything', async () => {
		const { invited, event: now } = await api.events.invite({
			...where,
			guests: [
				{ email: 'Bo@Example.org', name: 'Bo; Li' },
				{ email: 'ana@example.com' },
			],
		});
		expect(invited).toBe(1);
		const text = icloud.ics('home', 'lunch.ics').replace(/\r\n[ \t]/g, '');
		expect(text).toContain(`ORGANIZER;CN=Ana Silva:${ORGANIZER}`);
		expect(text).toMatch(
			/ATTENDEE;CN="Bo; Li";ROLE=REQ-PARTICIPANT;PARTSTAT=NEEDS-ACTION;CUTYPE=INDIVIDUAL;RSVP=TRUE:mailto:bo@example.org/,
		);
		expect(now.attendees.map(({ email, self }) => [email, self])).toEqual([
			[null, true],
			['bo@example.org', false],
		]);
		await expect(
			api.events.invite({ ...where, guests: [{ email: 'bo@example.org' }] }),
		).rejects.toThrow(/on the event already/);
	});

	it('events.update leaves an event with guests to updateAndNotify', async () => {
		await api.events.invite({
			...where,
			guests: [{ email: 'bo@example.org' }],
		});
		const before = icloud.ics('home', 'lunch.ics');
		await expect(api.events.update({ ...where, title: 'x' })).rejects.toThrow(
			/events.updateAndNotify/,
		);
		expect(icloud.ics('home', 'lunch.ics')).toBe(before);
		const { event: told } = await api.events.updateAndNotify({
			...where,
			title: 'New name',
		});
		expect(told).toMatchObject({ title: 'New name' });
		expect(told.attendees).toHaveLength(2);
	});

	it('events.uninvite takes guests off, and the last one leaves a plain event', async () => {
		await api.events.invite({
			...where,
			guests: [{ email: 'bo@example.org' }, { email: 'cy@example.org' }],
		});
		expect(
			(await api.events.uninvite({ ...where, emails: ['bo@example.org'] }))
				.event.attendees,
		).toHaveLength(2);
		const { removed, event: plain } = await api.events.uninvite({
			...where,
			emails: ['CY@example.org'],
		});
		expect(removed).toBe(1);
		expect(plain).toMatchObject({ attendees: [], organizer: null });
		await expect(
			api.events.uninvite({ ...where, emails: ['bo@example.org'] }),
		).rejects.toThrow(/None of these/);
	});

	it("an invitation can be answered, but not edited as if it were the owner's", async () => {
		icloud.put('home', 'review.ics', invitation());
		const review = { calendarId: 'home', eventId: 'review.ics' };
		for (const call of [api.events.update, api.events.updateAndNotify])
			await expect(call({ ...review, title: 'Mine' })).rejects.toThrow(
				/Someone else organizes/,
			);
		await expect(
			api.events.invite({ ...review, guests: [{ email: 'dee@example.org' }] }),
		).rejects.toThrow(/only they can invite/);
		await expect(
			api.events.uninvite({ ...review, emails: ['bo@example.org'] }),
		).rejects.toThrow(/only they can change/);
		expect(
			(await api.events.update({ ...review, alerts: [30] })).event.alerts,
		).toEqual([30]);
		const { event: answered } = await api.events.respond({
			...review,
			response: 'accepted',
		});
		expect(answered.myResponse).toBe('accepted');
		expect(
			icloud.ics('home', 'review.ics').replace(/\r\n[ \t]/g, ''),
		).toContain('PARTSTAT=TENTATIVE:tel:+IN+919812345678');
		await expect(
			api.events.respond({ ...where, response: 'accepted' }),
		).rejects.toThrow(/your own event/);
	});
});

describe('what the catalog says', () => {
	const plugin = icloudcalendar();
	it('marks what reaches other people or cannot be undone as destructive', () => {
		const levels = Object.entries(plugin.endpointMeta ?? {}).map(
			([name, meta]) => [name, meta?.riskLevel],
		);
		const named = (level: string) =>
			levels
				.filter(([, risk]) => risk === level)
				.map(([name]) => name)
				.sort();
		expect(named('destructive')).toEqual([
			'calendars.delete',
			'events.delete',
			'events.invite',
			'events.respond',
			'events.uninvite',
			'events.updateAndNotify',
		]);
		expect(named('write')).toEqual([
			'calendars.create',
			'calendars.update',
			'events.create',
			'events.import',
			'events.move',
			'events.update',
		]);
		expect(named('read')).toEqual([
			'account.get',
			'availability.get',
			'calendars.list',
			'events.export',
			'events.get',
			'events.list',
		]);
		expect(Object.keys(iCloudCalendarEndpointSchemas).sort()).toEqual(
			levels.map(([name]) => name).sort(),
		);
	});

	it('refuses input that does not fit, naming the field and not the value', async () => {
		const bad = api.events.create({
			title: '',
			start: '2026-01-01',
			alerts: ['soon' as unknown as number],
		});
		await expect(bad).rejects.toThrow(/title: .*alerts\.0: /);
		await expect(bad).rejects.not.toThrow(/soon/);
		expect(icloud.sent).toEqual([]);
	});

	it('keeps ApiError as it is, for core and callers to read', async () => {
		const error = await api.events
			.get({ calendarId: 'home', eventId: 'nope' })
			.catch((e) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status: 404 });
	});
});
