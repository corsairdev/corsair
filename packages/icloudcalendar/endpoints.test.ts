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
		).rejects.toMatchObject({
			status: 409,
			message: expect.stringMatching(/did not change/),
		});
		// Naming no property, or an error of its own, is no answer: the change may be there.
		for (const unclear of [
			'',
			'<response><href>/x/</href><propstat><prop><displayname/></prop><status>HTTP/1.1 500 Internal Server Error</status></propstat></response>',
		]) {
			icloud.queue.push(({ method }) =>
				method === 'PROPPATCH'
					? new Response(`<multistatus xmlns="DAV:">${unclear}</multistatus>`, {
							status: 207,
						})
					: null,
			);
			await expect(
				api.calendars.update({ calendarId: 'work', name: 'x' }),
			).rejects.toMatchObject({ status: 502 });
		}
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
				notified: null,
			},
			{
				name: 'Ana',
				email: 'ana@example.com',
				phone: null,
				response: 'needsAction',
				optional: false,
				self: true,
				notified: null,
			},
			{
				name: 'Cy',
				email: null,
				phone: '+919812345678',
				response: 'tentative',
				optional: true,
				self: false,
				notified: null,
			},
		]);
		const reports = icloud.calls.filter(({ method }) => method === 'REPORT');
		expect(reports.map(({ url }) => url)).toEqual([
			`${HOME}home/`,
			`${HOME}work/`,
		]);
		expect(reports[0]?.headers.depth).toBe('1');
		expect(reports[0]?.body).toContain(
			'<c:time-range start="20251231T000000Z" end="20260202T000000Z"/>',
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
		expect(icloud.calls.at(-1)?.body).toContain('start="20251230T183000Z"');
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

	it('events.move leaves an event that changed since it was read', async () => {
		const old = icloud.put('home', 'moving.ics', lunch);
		const etag = icloud.put('home', 'moving.ics', `${lunch}\r\n`);
		const move = (version: string) =>
			api.events.move({
				calendarId: 'home',
				eventId: 'moving.ics',
				toCalendarId: 'work',
				etag: version,
			});
		await expect(move(old)).rejects.toThrow(/changed since you read it/);
		expect(icloud.ics('home', 'moving.ics')).not.toBe('');
		await move(etag);
		expect(icloud.ics('work', 'moving.ics')).not.toBe('');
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
				eventId: null,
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
			/ATTENDEE;CN="Bo; Li";ROLE=REQ-PARTICIPANT;PARTSTAT=NEEDS-ACTION;CUTYPE=INDIVIDUAL;RSVP=TRUE;SCHEDULE-STATUS=1.1:mailto:bo@example.org/,
		);
		expect(now.attendees.map(({ email, self }) => [email, self])).toEqual([
			[null, true],
			['bo@example.org', false],
		]);
		await expect(
			api.events.invite({ ...where, guests: [{ email: 'bo@example.org' }] }),
		).rejects.toThrow(/on the event already/);
	});

	it('says whose email could not go out, and forgets that before the next change', async () => {
		const { event: now } = await api.events.invite({
			...where,
			guests: [{ email: 'bo@example.org' }, { email: 'cy@nowhere.invalid' }],
		});
		const told = (one: typeof now) =>
			one.attendees.map(({ email, notified }) => [email, notified]);
		expect(told(now)).toEqual([
			[null, null],
			['bo@example.org', true],
			['cy@nowhere.invalid', false],
		]);
		const put = () => icloud.sent.filter(({ method }) => method === 'PUT');
		const { event: later } = await api.events.updateAndNotify({
			...where,
			location: 'Room 2',
		});
		expect(put().at(-1)?.body).not.toContain('SCHEDULE-STATUS');
		expect(told(later)).toEqual(told(now));
		// The change is saved by then: a second look that fails takes nothing away.
		let puts = 0;
		icloud.queue = [
			({ method }) => {
				if (method === 'PUT') puts++;
				return method === 'GET' && puts
					? new Response(null, { status: 500 })
					: null;
			},
		];
		const { event: last } = await api.events.updateAndNotify({
			...where,
			location: 'Room 3',
		});
		expect(last.location).toBe('Room 3');
		// Nor does one that finds the event changed again.
		icloud.queue = [
			({ method, url }) =>
				method === 'GET' && url.endsWith('lunch.ics') && puts++ > 1
					? new Response(calendar(), { headers: { etag: '"x"' } })
					: null,
		];
		expect(
			(await api.events.updateAndNotify({ ...where, location: 'Room 4' })).event
				.location,
		).toBe('Room 4');
		expect(told(last)[1]).toEqual(['bo@example.org', null]);
	});

	it('invites nobody when iCloud does not say how to name the owner', async () => {
		icloud.queue.push(({ url }) =>
			url.endsWith('/1234567/principal/')
				? new Response(
						`<multistatus xmlns="DAV:"><response><href>/1234567/principal/</href><propstat><prop><calendar-home-set xmlns="urn:ietf:params:xml:ns:caldav"><href xmlns="DAV:">${HOME}</href></calendar-home-set><calendar-user-address-set xmlns="urn:ietf:params:xml:ns:caldav"><href xmlns="DAV:">mailto:ana@example.com</href></calendar-user-address-set></prop><status>HTTP/1.1 200 OK</status></propstat></response></multistatus>`,
						{ status: 207 },
					)
				: null,
		);
		await expect(
			api.events.invite({ ...where, guests: [{ email: 'bo@example.org' }] }),
		).rejects.toThrow(/nothing was saved and nobody was invited/);
		expect(icloud.ics('home', 'lunch.ics')).toBe(lunch);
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

describe('what a review found', () => {
	it('events.update refuses a series when any of its dates has guests', async () => {
		icloud.put(
			'home',
			's.ics',
			calendar(
				'BEGIN:VEVENT',
				'UID:s',
				'DTSTART:20260105T090000Z',
				'DTEND:20260105T093000Z',
				'RRULE:FREQ=DAILY;COUNT=5',
				'SUMMARY:S',
				'END:VEVENT',
				'BEGIN:VEVENT',
				'UID:s',
				'RECURRENCE-ID:20260107T090000Z',
				'DTSTART:20260107T090000Z',
				'DTEND:20260107T093000Z',
				'SUMMARY:S',
				`ORGANIZER:${ORGANIZER}`,
				'ATTENDEE:mailto:bo@example.org',
				'END:VEVENT',
			),
		);
		const where = { calendarId: 'home', eventId: 's.ics' };
		await expect(api.events.update({ ...where, title: 'x' })).rejects.toThrow(
			/updateAndNotify/,
		);
		await expect(
			api.events.update({ ...where, occurrence: '2026-01-06', title: 'x' }),
		).rejects.toThrow(/updateAndNotify/);
	});

	it('events.invite corrects an organizer iCloud would not send for', async () => {
		icloud.put(
			'home',
			'm.ics',
			event(
				'm',
				'DTSTART:20260105T090000Z',
				'SUMMARY:M',
				'ORGANIZER;CN=Ana:mailto:ana@example.com',
			),
		);
		await api.events.invite({
			calendarId: 'home',
			eventId: 'm.ics',
			guests: [{ email: 'bo@example.org' }],
		});
		expect(icloud.ics('home', 'm.ics').replaceAll('\r\n ', '')).toContain(
			`ORGANIZER;CN=Ana Silva:${ORGANIZER}`,
		);
	});

	it('one unreadable event is a problem of its own, not of the whole list', async () => {
		icloud.put('home', 'lunch.ics', lunch);
		icloud.put(
			'home',
			'odd.ics',
			event('odd', 'DTSTART:20260115T100000Z', 'RRULE:FREQ=MINUTELY'),
		);
		icloud.put(
			'home',
			'note.ics',
			event('note', 'DTSTART:20260116T100000Z', 'SUMMARY:Tab\u000bbed'),
		);
		const { events, problems } = await api.events.list(january);
		expect(events.map(({ title }) => title)).toEqual([
			'Lunch & learn &amp; café',
			'Tabbed',
		]);
		expect(problems).toEqual([
			{
				calendarId: 'home',
				eventId: 'odd.ics',
				reason: expect.stringMatching(/minutely/),
			},
		]);
		expect((await api.availability.get(january)).problems).toHaveLength(1);
	});

	it('an event iCloud names but does not send is a problem, not a gap', async () => {
		icloud.put('home', 'lunch.ics', lunch);
		icloud.queue.push(({ method, url }) =>
			method === 'REPORT' && url.endsWith('/work/')
				? new Response(
						'<multistatus xmlns="DAV:"><response><href>/1234567/calendars/work/lost.ics</href><propstat><prop><calendar-data xmlns="urn:ietf:params:xml:ns:caldav"/></prop><status>HTTP/1.1 500 Internal Server Error</status></propstat></response></multistatus>',
						{ status: 207 },
					)
				: null,
		);
		const { events, problems } = await api.events.list({
			...january,
			calendarIds: ['work', 'home'],
		});
		expect(events).toHaveLength(1);
		expect(problems).toEqual([
			{
				calendarId: 'work',
				eventId: 'lost.ics',
				reason: 'iCloud did not send this event.',
			},
		]);
	});

	it('an evening range still finds the whole-day event of that day', async () => {
		icloud.put(
			'home',
			'day.ics',
			event(
				'day',
				'DTSTART;VALUE=DATE:20260115',
				'DTEND;VALUE=DATE:20260116',
				'SUMMARY:Off',
				'TRANSP:OPAQUE',
			),
		);
		const evening = {
			from: '2026-01-15T17:00:00',
			to: '2026-01-15T20:00:00',
			timeZone: 'America/Los_Angeles',
		};
		expect((await api.events.list(evening)).events).toHaveLength(1);
		// 01:00 to 04:00 UTC on the 16th, asked for a day wider each way.
		expect(icloud.calls.at(-1)?.body).toContain(
			'start="20260115T010000Z" end="20260117T040000Z"',
		);
		expect((await api.availability.get(evening)).busy).toHaveLength(1);
		expect(
			(
				await api.events.list({
					...evening,
					from: '2026-01-16T00:00:00',
					to: '2026-01-16T09:00:00',
				})
			).events,
		).toEqual([]);
	});

	it('stops before a range with too much in it holds everyone up', async () => {
		for (let i = 0; i < 8; i++)
			icloud.put(
				'home',
				`d${i}.ics`,
				event(
					`d${i}`,
					'DTSTART;TZID=Europe/Berlin:20200101T090000',
					'RRULE:FREQ=DAILY',
				),
			);
		// Compared with one year in the same run, since a busy machine is slow at
		// both. Ten years take about 7 times as long.
		const begin = performance.now();
		const year = await api.events.list({
			from: '2026-01-01',
			to: '2027-01-01',
			limit: 1,
		});
		const oneYear = performance.now() - begin;
		expect(year.truncated).toBe(true);
		await expect(
			api.events.list({ from: '2026-01-01', to: '2035-12-01' }),
		).rejects.toThrow(/more than 20,000 events/);
		expect(performance.now() - begin - oneYear).toBeLessThan(50 * oneYear);
	});

	it('lets others work while it reads a calendar full of hard rules', async () => {
		const days = Array.from({ length: 366 }, (_, i) => i + 1).join(',');
		for (let i = 0; i < 40; i++)
			icloud.put(
				'home',
				`h${i}.ics`,
				event(
					`h${i}`,
					'DTSTART:16010101T090000Z',
					`RRULE:FREQ=YEARLY;COUNT=999999999;BYYEARDAY=${days}`,
				),
			);
		let turns = 0;
		const timer = setInterval(() => turns++, 1);
		try {
			await api.events.list(january);
		} finally {
			clearInterval(timer);
		}
		expect(turns).toBeGreaterThan(5);
	});

	it('shows both of the hours that happen twice', async () => {
		icloud.put(
			'home',
			'late.ics',
			event('late', 'DTSTART:20261101T063000Z', 'DTEND:20261101T070000Z'),
		);
		expect(
			(
				await api.availability.get({
					from: '2026-11-01',
					to: '2026-11-02',
					timeZone: 'America/New_York',
				})
			).busy,
		).toEqual([
			{ start: '2026-11-01T01:30:00-05:00', end: '2026-11-01T02:00:00-05:00' },
		]);
	});

	it('tells a revoked password from a change iCloud does not allow', async () => {
		icloud.put('home', 'lunch.ics', lunch);
		await api.account.get({});
		icloud.queue.push(({ method }) =>
			method === 'GET' ? new Response(null, { status: 403 }) : null,
		);
		icloud.queue.push(() => new Response(null, { status: 403 }));
		await expect(
			api.events.get({ calendarId: 'home', eventId: 'lunch.ics' }),
		).rejects.toThrow(/refused the sign-in/);
		icloud.queue.push(({ method }) =>
			method === 'GET' ? new Response(null, { status: 403 }) : null,
		);
		await expect(
			api.events.get({ calendarId: 'home', eventId: 'lunch.ics' }),
		).rejects.toThrow(/does not allow this/);
	});

	it('refuses fields it does not have, instead of dropping them in silence', async () => {
		// As from JavaScript: guests on create would otherwise vanish and look invited.
		const input = {
			title: 'x',
			start: '2026-01-01',
			attendees: ['bo@example.org'],
		};
		await expect(api.events.create(input)).rejects.toThrow(/attendees/);
		await expect(
			api.events.create({
				title: 'x',
				start: '2026-01-01',
				url: 'https://x.test/a\r\nATTENDEE:mailto:v@example.org',
			}),
		).rejects.toThrow(/one link/);
		expect(icloud.sent).toEqual([]);
	});
});

describe('answers that got lost', () => {
	const lost =
		(landed: boolean) =>
		(sent: { method: string; url: string; body: string }) => {
			if (sent.method !== 'PUT') return null;
			const [folder = '', id = ''] = sent.url
				.slice(HOME.length)
				.split('/')
				.map(decodeURIComponent);
			if (landed) icloud.put(folder, id, sent.body);
			return new Response(null, { status: 502 });
		};
	const file = { base64: Buffer.from(lunch).toString('base64') };

	it('a new event is looked up, not made twice', async () => {
		icloud.queue.push(lost(true));
		const { event: made } = await api.events.create({
			title: 'Call',
			start: '2026-01-15',
		});
		expect(made.etag).toBe('"v1"');
		icloud.put('home', 'older-0001.ics', lunch);
		icloud.queue.push(lost(false));
		await expect(
			api.events.create({
				title: 'Newer',
				start: '2026-01-15',
				uid: 'older-0001',
			}),
		).rejects.toThrow(/502.*check before you try again/);
	});

	it('an event that says something else is not proof, whatever its stamp', async () => {
		const older = lunch.replace('SUMMARY:Lunch', 'SUMMARY:Old lunch');
		icloud.put('home', 'lunch.ics', older);
		icloud.queue.push(lost(false));
		const { imported, failed } = await api.events.import({
			calendarId: 'home',
			file,
		});
		expect(imported).toEqual([]);
		expect(failed[0]).toMatchObject({ eventId: 'lunch.ics' });
		icloud.queue.push(lost(true));
		expect(
			(await api.events.import({ calendarId: 'home', file })).imported,
		).toEqual([{ eventId: 'lunch.ics', title: 'Lunch & learn &amp; café' }]);
	});

	it('one event that cannot be read does not cost the others', async () => {
		const bad = {
			base64: Buffer.from(
				calendar(
					...['a', 'b', 'c', 'd', 'e'].flatMap((uid) => [
						'BEGIN:VEVENT',
						`UID:${uid}`,
						// One has no start, and one a date ical.js only trips over later.
						...(uid === 'd'
							? ['DTSTART:2026XX01T100000Z']
							: uid === 'e'
								? []
								: ['DTSTART:20260110T100000Z']),
						`SUMMARY:${uid}`,
						'END:VEVENT',
					]),
				),
			).toString('base64'),
		};
		const { imported, failed } = await api.events.import({
			calendarId: 'home',
			file: bad,
		});
		expect(imported.map(({ title }) => title)).toEqual(['a', 'b', 'c']);
		expect(failed).toEqual([
			{
				title: 'd',
				reason: expect.stringMatching(/could not read/),
				eventId: null,
			},
			{ title: 'e', reason: expect.stringMatching(/no start/), eventId: null },
		]);
	});

	it('an event without a uid is imported once', async () => {
		const plain = {
			base64: Buffer.from(lunch.replace(/UID:.*\r\n/, '')).toString('base64'),
		};
		const send = () => api.events.import({ calendarId: 'home', file: plain });
		expect((await send()).imported).toHaveLength(1);
		await expect(send()).rejects.toThrow(/already in the calendar/);
	});

	it('a calendar that was only partly deleted is not deleted', async () => {
		icloud.queue.push(({ method }) =>
			method === 'DELETE'
				? new Response(
						'<multistatus xmlns="DAV:"><response><href>/1234567/calendars/home/a.ics</href><status>HTTP/1.1 423 Locked</status></response></multistatus>',
						{ status: 207 },
					)
				: null,
		);
		await expect(api.calendars.delete({ calendarId: 'home' })).rejects.toThrow(
			/only a part/,
		);
	});

	it('a new calendar too', async () => {
		icloud.queue.push(({ method, url }) => {
			if (method !== 'MKCALENDAR') return null;
			icloud.calendars.set(url.slice(HOME.length, -1), {
				name: 'Trips',
				events: new Map(),
			});
			return new Response(null, { status: 504 });
		});
		expect((await api.calendars.create({ name: 'Trips' })).calendar.name).toBe(
			'Trips',
		);
		icloud.queue.push(({ method }) =>
			method === 'MKCALENDAR' ? new Response(null, { status: 504 }) : null,
		);
		await expect(api.calendars.create({ name: 'Trips' })).rejects.toThrow(
			/504/,
		);
	});

	it('an import says which event is in doubt, and keeps a refusal as it came', async () => {
		icloud.queue.push(lost(false));
		expect(await api.events.import({ calendarId: 'home', file })).toEqual({
			imported: [],
			failed: [
				{
					title: 'Lunch & learn &amp; café',
					reason: expect.stringMatching(/may have gone through/),
					eventId: 'lunch.ics',
				},
			],
		});
		icloud.queue.push(({ method }) =>
			method === 'PUT'
				? new Response(null, {
						status: 429,
						headers: { 'retry-after': '3600' },
					})
				: null,
		);
		await expect(
			api.events.import({ calendarId: 'home', file }),
		).rejects.toMatchObject({ status: 429, retryAfter: 3_600_000 });
	});

	it('a list that failed everywhere keeps the status too', async () => {
		const down = ({ method }: { method: string }) =>
			method === 'REPORT' ? new Response(null, { status: 500 }) : null;
		icloud.queue.push(down, down);
		await expect(api.events.list(january)).rejects.toMatchObject({
			status: 500,
		});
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

	it('nor is one that was only found saved on a second look', async () => {
		icloud.queue.push(
			(sent) => {
				if (sent.method !== 'PUT') return null;
				icloud.put('home', 'tea-00001.ics', sent.body);
				return new Response('', { status: 502 });
			},
			({ method }) => {
				// The hour the account is remembered for ends while the event is looked up.
				if (method === 'GET') forgetAccounts();
				return null;
			},
		);
		// Everything after that look is told the account has no calendars.
		const { fetch } = icloud;
		jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (url, init) =>
				init?.method === 'PROPFIND' &&
				icloud.sent.some(({ method }) => method === 'GET')
					? new Response('<multistatus xmlns="DAV:"/>', { status: 207 })
					: fetch(url, init),
			);
		await expect(
			api.events.create({
				calendarId: 'home',
				uid: 'tea-00001',
				title: 'Tea',
				start: '2026-01-15',
			}),
		).rejects.toMatchObject({
			status: 502,
			message: expect.stringMatching(/^The change may have gone through, /),
		});
	});

	it('refuses input that does not fit, naming the field and not the value', async () => {
		const bad = api.events.create({
			title: '',
			start: '2026-01-01',
			// unknown: a wrong value on purpose, as a JavaScript caller could send it.
			alerts: ['soon' as unknown as number],
		});
		await expect(bad).rejects.toThrow(/title: .*alerts\.0: /);
		await expect(bad).rejects.not.toThrow(/soon/);
		expect(icloud.sent).toEqual([]);
	});

	it('says why with a status, so a refusal does not use up an approval', async () => {
		icloud.put('home', 'bo.ics', invitation());
		const refused = async (call: Promise<object>, status: number) => {
			const error = await call.catch((thrown) => thrown);
			expect(error).toBeInstanceOf(ApiError);
			// Hub reads the words from here, and shows 200 characters.
			expect(error.body.error.message).toBe(error.message);
			expect(error.message.length).toBeLessThanOrEqual(200);
			expect(error.status).toBe(status);
		};
		const invited = { calendarId: 'home', eventId: 'bo.ics' };
		await refused(
			api.events.list({ from: '2026-02-01', to: '2026-01-01' }),
			400,
		);
		const file = { base64: '!' };
		await refused(api.events.import({ calendarId: 'home', file }), 400);
		await refused(api.events.get({ ...invited, eventId: 'nope' }), 404);
		await refused(api.events.update({ ...invited, title: 'Mine' }), 409);
		jest.mocked(fetch).mockRejectedValue(new TypeError('fetch failed'));
		await refused(api.events.delete(invited), 504);
	});

	it('says a wrong password was refused where Hub looks for it', async () => {
		icloud.queue.push(() => new Response('Unauthorized', { status: 401 }));
		await expect(api.calendars.list({})).rejects.toMatchObject({
			status: 401,
			body: {
				error: {
					message: expect.stringMatching(
						/^.{0,40}refused the sign-in.{0,160}$/,
					),
				},
			},
		});
	});

	it('a change that was saved but not read back is no refusal', async () => {
		icloud.queue.push(() =>
			icloud.sent.at(-2)?.method === 'PROPPATCH'
				? new Response('', { status: 404 })
				: null,
		);
		await expect(
			api.calendars.update({ calendarId: 'work', name: 'Office' }),
		).rejects.toMatchObject({
			status: 502,
			message: expect.stringMatching(/^The change may have gone through, /),
		});
	});

	it('keeps ApiError as it is, for core and callers to read', async () => {
		const error = await api.events
			.get({ calendarId: 'home', eventId: 'nope' })
			.catch((e) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status: 404 });
	});
});
