import { createCorsair } from 'corsair/core';
import { icloudcalendar } from './index';

// Runs every operation on a real iCloud account, inside a calendar of its own
// that is deleted at the end. ICLOUD_GUEST gets a real invitation, a change and
// a cancellation by email, so it has to be an inbox of yours; without it the
// guest operations are skipped.
const appleId = process.env.ICLOUD_APPLE_ID?.trim();
const key = process.env.ICLOUD_APP_PASSWORD?.trim();
const guest = process.env.ICLOUD_GUEST?.trim();
const live = Boolean(process.env.ICLOUD_LIVE && appleId && key);
if (!live)
	process.stderr.write(
		'Skipping iCloud Calendar live tests. Set ICLOUD_LIVE=1, ICLOUD_APPLE_ID and ICLOUD_APP_PASSWORD to run them.\n',
	);

const timeZone = 'America/New_York';

(live ? describe : describe.skip)('iCloud Calendar, live', () => {
	const { api } = createCorsair({
		plugins: [icloudcalendar({ appleId, key })],
	}).icloudcalendar;
	const run = Date.now();
	const range = { from: '2027-03-01', to: '2027-04-01', timeZone };
	let calendarId = '';
	let second = '';
	let eventId = '';
	const list = async (query?: string) => {
		const found = await api.events.list({
			...range,
			calendarIds: [calendarId],
			query,
		});
		expect(found.problems).toEqual([]);
		return found.events;
	};

	beforeAll(async () => {
		const made = await api.calendars.create({
			name: `Corsair live test ${run} & co`,
			color: '#1badf8',
		});
		calendarId = made.calendar.id;
		expect(made.calendar).toMatchObject({
			name: `Corsair live test ${run} & co`,
			color: '#1BADF8',
			readOnly: false,
		});
		second = (await api.calendars.create({ name: `Corsair second ${run}` }))
			.calendar.id;
	});

	afterAll(async () => {
		for (const id of [calendarId, second])
			if (id) await api.calendars.delete({ calendarId: id });
		const left = (await api.calendars.list({})).calendars.map(({ id }) => id);
		expect(left).not.toContain(calendarId);
		expect(left).not.toContain(second);
	});

	it('knows whose account it is', async () => {
		const me = await api.account.get({});
		expect(me.emails.length + me.phones.length).toBeGreaterThan(0);
	});

	it('lists, renames and recolors calendars', async () => {
		const { calendars } = await api.calendars.list({});
		expect(calendars.map(({ id }) => id)).toContain(calendarId);
		const { calendar } = await api.calendars.update({
			calendarId,
			name: `Corsair live test ${run}`,
			color: '#FF2968',
		});
		expect(calendar).toMatchObject({
			name: `Corsair live test ${run}`,
			color: '#FF2968',
		});
	});

	it('creates an event once, whatever it is called', async () => {
		const input = {
			calendarId,
			uid: `corsair-live-${run}`,
			title: 'Dentist; Zoë, "2nd" floor 🦷',
			start: '2027-03-10T09:30:00',
			end: '2027-03-10T10:15:00',
			timeZone,
			location: '5 Main St\nNew York',
			description: 'Bring <card> & ID',
			url: 'https://example.com/a?b=1&c=2',
			alerts: [10, 1440],
		};
		const { event } = await api.events.create(input);
		eventId = event.id;
		expect(event.etag).toBeTruthy();
		const [stored] = await list('zoe dentist');
		expect(stored).toMatchObject({
			id: eventId,
			title: input.title,
			start: '2027-03-10T09:30:00-05:00',
			end: '2027-03-10T10:15:00-05:00',
			timeZone,
			location: input.location,
			description: input.description,
			url: input.url,
			alerts: [10, 1440],
			showAs: 'busy',
			etag: event.etag,
			calendarName: expect.stringContaining(`Corsair live test ${run}`),
		});
		await expect(api.events.create(input)).rejects.toThrow(
			/already in the calendar/,
		);
	});

	it('changes only what it is told to, and not over a newer version', async () => {
		const before = (await api.events.get({ calendarId, eventId })).event;
		const { event } = await api.events.update({
			calendarId,
			eventId,
			start: '2027-03-11T14:00:00',
			location: null,
			etag: before.etag ?? undefined,
		});
		expect(event).toMatchObject({
			title: before.title,
			start: '2027-03-11T14:00:00-05:00',
			end: '2027-03-11T14:45:00-05:00',
			location: null,
			alerts: [10, 1440],
		});
		await expect(
			api.events.update({
				calendarId,
				eventId,
				title: 'Too late',
				etag: before.etag ?? undefined,
			}),
		).rejects.toThrow(/changed since you read it/);
		const after = (
			await api.events.get({ calendarId, eventId, timeZone: 'Asia/Kolkata' })
		).event;
		expect(after).toMatchObject({
			title: before.title,
			start: '2027-03-12T00:30:00+05:30',
		});
	});

	it('changes and skips single dates of a series across a clock change', async () => {
		const { event } = await api.events.create({
			calendarId,
			title: 'Stand-up',
			start: '2027-03-08T09:00:00',
			end: '2027-03-08T09:15:00',
			timeZone,
			recurrenceRule: 'FREQ=WEEKLY;BYDAY=MO,TH;UNTIL=20270325',
		});
		const dates = async () =>
			(await list('stand-up')).map(({ start }) => start);
		expect(await dates()).toEqual([
			'2027-03-08T09:00:00-05:00',
			'2027-03-11T09:00:00-05:00',
			'2027-03-15T09:00:00-04:00',
			'2027-03-18T09:00:00-04:00',
			'2027-03-22T09:00:00-04:00',
			'2027-03-25T09:00:00-04:00',
		]);
		const [, second, , fourth] = await list('stand-up');
		await api.events.update({
			calendarId,
			eventId: event.id,
			occurrence: second?.occurrence ?? '',
			start: '2027-03-12T16:00:00',
			title: 'Stand-up (moved)',
		});
		await api.events.delete({
			calendarId,
			eventId: event.id,
			occurrence: fourth?.occurrence ?? '',
		});
		expect(await dates()).toEqual([
			'2027-03-08T09:00:00-05:00',
			'2027-03-12T16:00:00-05:00',
			'2027-03-15T09:00:00-04:00',
			'2027-03-22T09:00:00-04:00',
			'2027-03-25T09:00:00-04:00',
		]);
		await api.events.update({
			calendarId,
			eventId: event.id,
			start: '2027-03-08T10:00:00',
		});
		expect(await dates()).toEqual([
			'2027-03-08T10:00:00-05:00',
			'2027-03-12T16:00:00-05:00',
			'2027-03-15T10:00:00-04:00',
			'2027-03-22T10:00:00-04:00',
			'2027-03-25T10:00:00-04:00',
		]);
		await api.events.delete({ calendarId, eventId: event.id });
		expect(await dates()).toEqual([]);
	});

	it('keeps whole days whole, and tells free from busy', async () => {
		await api.events.create({
			calendarId,
			title: 'Conference',
			start: '2027-03-20',
			end: '2027-03-22',
		});
		const [day] = await list('conference');
		expect(day).toMatchObject({
			start: '2027-03-20',
			end: '2027-03-22',
			allDay: true,
			showAs: 'free',
		});
		const { busy } = await api.availability.get({
			...range,
			calendarIds: [calendarId],
		});
		expect(busy).toEqual([
			{ start: '2027-03-11T14:00:00-05:00', end: '2027-03-11T14:45:00-05:00' },
		]);
	});

	it('hands an event over as a file and takes one in', async () => {
		const file = await api.events.export({ calendarId, eventId });
		expect(file).toMatchObject({ contentType: 'text/calendar' });
		const ics =
			file.text ?? Buffer.from(file.contentBase64 ?? '', 'base64').toString();
		expect(ics).toContain('BEGIN:VTIMEZONE');
		const { imported, failed } = await api.events.import({
			calendarId: second,
			file: {
				base64: Buffer.from(
					ics.replaceAll(`corsair-live-${run}`, `corsair-import-${run}`),
				).toString('base64'),
				filename: 'event.ics',
			},
		});
		expect(failed).toEqual([]);
		expect(imported).toHaveLength(1);
	});

	it('knows its own event when the answer got lost', async () => {
		const real = globalThis.fetch;
		// iCloud saves it, and the plugin is told that it failed.
		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (input, init) => {
				const reply = await real(input, init);
				return init?.method === 'PUT'
					? new Response(null, { status: 502 })
					: reply;
			});
		const title = `Lost, "found"; \\ é ${run}`;
		try {
			const { event } = await api.events.create({
				calendarId,
				title,
				start: '2027-03-01T23:00:00',
				end: '2027-03-02T07:00:00',
				timeZone,
				recurrenceRule: 'FREQ=DAILY;COUNT=20',
				description: 'Line 1\nLine 2; 100% 日本 🎉',
				location: '5 Main St, Apt 2',
				url: 'https://example.com/a?b=c,d;e',
				alerts: [10, 1440],
			});
			expect(event.etag).toBeTruthy();
			const ics = [
				'BEGIN:VCALENDAR',
				'VERSION:2.0',
				'PRODID:-//Test//EN',
				'BEGIN:VEVENT',
				'DTSTART;TZID=Asia/Tokyo:20270310T100000',
				'DURATION:PT45M',
				'SUMMARY;LANGUAGE=en:No uid',
				'X-ODD;X-P="a b":kept',
				'CATEGORIES:A,B',
				'BEGIN:VALARM',
				'ACTION:AUDIO',
				'TRIGGER;RELATED=END:-PT15M',
				'END:VALARM',
				'END:VEVENT',
				'END:VCALENDAR',
				'',
			].join('\r\n');
			const file = { base64: Buffer.from(ics).toString('base64') };
			const first = await api.events.import({ calendarId, file });
			expect(first).toMatchObject({ imported: [{ title: 'No uid' }] });
			spy.mockRestore();
			// The same file again finds it there.
			await expect(api.events.import({ calendarId, file })).rejects.toThrow(
				/already in the calendar/,
			);
			expect((await list('no uid'))[0]).toMatchObject({ alerts: [-30] });
			// Eight hours each night, also when one of them is skipped by the clocks.
			const nights = await list('lost');
			expect(nights).toHaveLength(20);
			expect(nights.map(({ end }) => end).slice(12, 14)).toEqual([
				'2027-03-14T08:00:00-04:00',
				'2027-03-15T07:00:00-04:00',
			]);
		} finally {
			spy.mockRestore();
		}
	});

	it('keeps the time zone of an event iCloud has no name for', async () => {
		// iCloud drops the definition of a zone it doesn't know, and with it the time.
		const zoneAt = async (id: string) => {
			const { text, contentBase64 } = await api.events.export({
				calendarId,
				eventId: id,
			});
			return (
				/BEGIN:VTIMEZONE[\s\S]*?TZID:([^\r\n]+)/.exec(
					text ?? Buffer.from(contentBase64 ?? '', 'base64').toString(),
				)?.[1] ?? null
			);
		};
		const { event } = await api.events.create({
			calendarId,
			title: `Kyiv ${run}`,
			start: '2027-03-20T10:00:00',
			timeZone: 'europe/kyiv',
		});
		expect(event.start).toBe('2027-03-20T10:00:00+02:00');
		expect(await zoneAt(event.id)).toBe('Europe/Kiev');
		const change = (kind: string, from: string, to: string, rule: string) => [
			`BEGIN:${kind}`,
			'DTSTART:16010101T020000',
			`TZOFFSETFROM:${from}`,
			`TZOFFSETTO:${to}`,
			`RRULE:FREQ=YEARLY;${rule}`,
			`END:${kind}`,
		];
		const { imported, failed } = await api.events.import({
			calendarId,
			file: {
				base64: Buffer.from(
					[
						'BEGIN:VCALENDAR',
						'VERSION:2.0',
						'PRODID:-//Test//EN',
						'BEGIN:VTIMEZONE',
						'TZID:(UTC-05:00) Eastern Time (US & Canada)',
						...change('STANDARD', '-0400', '-0500', 'BYDAY=1SU;BYMONTH=11'),
						...change('DAYLIGHT', '-0500', '-0400', 'BYDAY=2SU;BYMONTH=3'),
						'END:VTIMEZONE',
						// Sixteen, since iCloud answers 500 to some of the writes it gets at once.
						...Array.from({ length: 16 }, (_, i) => [
							'BEGIN:VEVENT',
							`UID:corsair-outlook-${run}-${i}`,
							`DTSTART;TZID="(UTC-05:00) Eastern Time (US & Canada)":202703${i + 10}T100000`,
							'DURATION:PT30M',
							`SUMMARY:Outlook ${i}`,
							'END:VEVENT',
						]).flat(),
						'END:VCALENDAR',
						'',
					].join('\r\n'),
				).toString('base64'),
			},
		});
		expect(failed).toEqual([]);
		expect(imported).toHaveLength(16);
		expect(await zoneAt(imported[0]?.eventId ?? '')).toBe('America/New_York');
		const found = await list('outlook');
		expect(found).toHaveLength(16);
		expect(found[0]?.start).toBe('2027-03-10T10:00:00-05:00');
		expect(found.at(-1)?.start).toBe('2027-03-25T10:00:00-04:00');
	});

	it('moves an event to another calendar', async () => {
		await api.events.move({ calendarId, eventId, toCalendarId: second });
		const { event } = await api.events.get({ calendarId: second, eventId });
		expect(event.start).toBe('2027-03-11T14:00:00-05:00');
		await expect(api.events.get({ calendarId, eventId })).rejects.toThrow(
			/404/,
		);
		await api.events.move({
			calendarId: second,
			eventId,
			toCalendarId: calendarId,
		});
	});

	(guest ? it : it.skip)('invites, tells and uninvites a guest', async () => {
		const { event, invited } = await api.events.invite({
			calendarId,
			eventId,
			guests: [{ email: guest as string, name: 'Corsair Tests' }],
		});
		expect(invited).toBe(1);
		expect(event.organizer).not.toBeNull();
		const read = (await api.events.get({ calendarId, eventId })).event;
		expect(read.etag).toBe(event.etag);
		expect(event.attendees).toEqual(read.attendees);
		expect(read.attendees).toEqual(
			expect.arrayContaining([
				expect.objectContaining({ email: guest, self: false, notified: true }),
				expect.objectContaining({ self: true, response: 'accepted' }),
			]),
		);
		await expect(
			api.events.update({ calendarId, eventId, title: 'Quietly' }),
		).rejects.toThrow(/updateAndNotify/);
		const told = await api.events.updateAndNotify({
			calendarId,
			eventId,
			start: '2027-03-11T15:00:00',
		});
		expect(told.event.start).toBe('2027-03-11T15:00:00-05:00');
		expect(told.event.attendees).toEqual(
			expect.arrayContaining([
				expect.objectContaining({ email: guest, notified: true }),
			]),
		);
		const { removed } = await api.events.uninvite({
			calendarId,
			eventId,
			emails: [guest as string],
		});
		expect(removed).toBe(1);
		expect(
			(await api.events.get({ calendarId, eventId })).event.attendees,
		).toEqual([]);
	});

	it('refuses a wrong password in words that help', async () => {
		const wrong = createCorsair({
			plugins: [icloudcalendar({ appleId, key: 'abcd-abcd-abcd-abcd' })],
		}).icloudcalendar;
		await expect(wrong.api.calendars.list({})).rejects.toThrow(
			/refused the sign-in \(40[13]\).*app-specific password/,
		);
	});
});
