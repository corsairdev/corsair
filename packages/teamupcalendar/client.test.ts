import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { calendar } from './client';
import { teamupcalendar } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const secret = 'ksmh1v99y2u1w168qn';
const api = createCorsair({
	plugins: [
		teamupcalendar({
			key: 'private-key',
			calendarKey: `https://teamup.com/${secret}?view=w`,
			permissions: { mode: 'open' },
		}),
	],
}).teamupcalendar.api;
const refusal = (id: string, status: number) =>
	Response.json({ error: { id, title: 'private title' } }, { status });
const body = () => JSON.parse(String(mock.mock.calls.at(-1)![1]?.body));

test('takes a calendar key or the whole link', () => {
	for (const raw of [
		secret,
		` ${secret} `,
		`https://teamup.com/${secret}`,
		`https://www.teamup.com/${secret}/events/1`,
		`https://api.teamup.com/${secret}?view=m#top`,
	])
		expect(calendar(raw)).toBe(secret);
	for (const raw of ['jch4f8', '', `https://example.org/${secret}`, '../keys'])
		expect(() => calendar(raw)).toThrow('Invalid Teamup calendar key');
});

test('reports a wrong API key or calendar key with status 401', async () => {
	// What Teamup answers to a wrong API key.
	mock.mockResolvedValueOnce(refusal('invalid_api_key', 400));
	await expect(api.calendar.get({})).rejects.toMatchObject({
		status: 401,
		message: expect.stringContaining('the API key was not accepted'),
	});
	mock.mockResolvedValueOnce(refusal('calendar_not_found', 404));
	await expect(api.calendar.get({})).rejects.toMatchObject({ status: 401 });
	// Also when the key is a part of that name, which errors never repeat.
	mock.mockResolvedValueOnce(refusal('invalid_api_key', 400));
	const { calendar: short } = createCorsair({
		plugins: [teamupcalendar({ key: 'invalid', calendarKey: secret })],
	}).teamupcalendar.api;
	await expect(short.get({})).rejects.toMatchObject({ status: 401 });
	// Other refusals keep their own status and never repeat the text.
	mock.mockResolvedValueOnce(refusal('event_validation', 400));
	const other = api.calendar.get({});
	await expect(other).rejects.toMatchObject({ status: 400 });
	await expect(other).rejects.not.toThrow('private');
	mock.mockResolvedValueOnce(refusal('event_not_found', 404));
	await expect(api.events.get({ eventId: '5' })).rejects.toMatchObject({
		status: 404,
	});
});

test('leaves secret keys and hashes out, and custom fields as they are', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			event: {
				id: '5',
				custom: { email_hash: 'mine' },
				signups: [{ id: 1, name: 'Sam', email_hash: 'private' }],
			},
		}),
	);
	expect(await api.events.get({ eventId: '5' })).toEqual({
		event: {
			id: '5',
			custom: { email_hash: 'mine' },
			signups: [{ id: 1, name: 'Sam' }],
		},
	});
	mock.mockResolvedValueOnce(
		Response.json({ keys: [{ id: 7, key: 'ksprivate', role: 'admin' }] }),
	);
	expect(await api.keys.list({})).toEqual({
		keys: [{ id: 7, role: 'admin' }],
	});
	mock.mockResolvedValueOnce(
		new Response(
			`BEGIN:VCALENDAR\r\nURL:https://teamup.com/${secret}/events/5\r\nEND:VCALENDAR`,
		),
	);
	expect(await api.events.exportIcs({ eventId: '5' })).toBe(
		'BEGIN:VCALENDAR\r\nURL:https://teamup.com/calendar/events/5\r\nEND:VCALENDAR',
	);
});

test('masks the address of a feed and does not save the mask', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			subcalendar: {
				id: 3,
				attributes: { feed_url: 'https://example.org/private-abc/a.ics' },
			},
		}),
	);
	const read = await api.subcalendars.get({ resourceId: 3 });
	expect(read.subcalendar.attributes).toEqual({
		feed_url: 'https://example.org/[set]',
	});
	mock.mockClear();
	await expect(
		api.subcalendars.update({
			resourceId: 3,
			feed_url: 'https://example.org/[set]',
		}),
	).rejects.toThrow('stands for a value');
	expect(mock).not.toHaveBeenCalled();
});

test('refuses event 0, an empty calendar list and days that do not exist', async () => {
	for (const eventId of ['0', 0])
		await expect(api.events.delete({ eventId })).rejects.toThrow(
			'0 is not the id of an event',
		);
	await expect(api.events.list({ subcalendarId: [] })).rejects.toThrow(
		'subcalendarId',
	);
	await expect(api.events.list({ startDate: '2027-02-30' })).rejects.toThrow(
		'startDate',
	);
	expect(mock).not.toHaveBeenCalled();
});

test('fills in what Teamup requires for a new event', async () => {
	mock.mockResolvedValueOnce(Response.json({ event: { id: '5' } }));
	const event = {
		subcalendar_ids: [4822408],
		start_dt: '2027-01-15T10:00:00',
		end_dt: '2027-01-15T11:00:00',
	};
	await api.events.create({ ...event, comments_enabled: true });
	expect(body()).toEqual({
		...event,
		signup_enabled: false,
		comments_enabled: true,
		attachments: [],
	});
});

test('wants what Teamup would clear from an event that is changed', async () => {
	const event = {
		eventId: '5',
		subcalendar_ids: [4822408],
		start_dt: '2027-01-15T10:00:00',
		end_dt: '2027-01-15T11:00:00',
		signup_enabled: false,
		comments_enabled: true,
	};
	const kept = { notes: '<p>Hi</p>', rrule: 'FREQ=WEEKLY', all_day: false };
	for (const name of ['notes', 'rrule', 'all_day'] as const)
		await expect(
			api.events.update({ ...event, ...kept, [name]: undefined } as never),
		).rejects.toThrow(name);
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(Response.json({ event: { id: '5' } }));
	await api.events.update({ ...event, ...kept });
	expect(body()).toMatchObject(kept);
});

test('can ask for events that are already gone again', async () => {
	mock.mockResolvedValueOnce(Response.json({ events: [], timestamp: 1 }));
	await api.events.listChanged({ modifiedSince: 1793383200, mode: 'monitor' });
	expect(String(mock.mock.calls[0]![0])).toContain('mode=monitor');
});

describe('attachments.upload', () => {
	const file = { base64: 'SGVsbG8=', filename: 'plan.txt' };
	const storage = 'https://storage.example.org/up?signature=abc';
	const address = () =>
		new Response(null, { status: 307, headers: { Location: storage } });

	test('sends the file to the signed address, without the keys', async () => {
		mock
			.mockResolvedValueOnce(address())
			.mockResolvedValueOnce(
				Response.json({ key: 'a/b', size: 5, type: 'text/plain' }),
			);
		expect(await api.attachments.upload({ file })).toEqual({
			name: 'plan.txt',
			size: 5,
			mimetype: 'text/plain',
			path: 'a/b',
			url: 'https://files.teamup.com/attachments/a/b',
		});
		const [[asked, first], [sent, second]] = mock.mock.calls as [
			[string, RequestInit],
			[URL, RequestInit],
		];
		expect(asked).toBe(
			`https://api.teamup.com/${secret}/attachments/uploadurl`,
		);
		expect(new Headers(first.headers).get('Teamup-Token')).toBe('private-key');
		expect(String(sent)).toBe(storage);
		expect(new Headers(second.headers).has('Teamup-Token')).toBe(false);
		expect(Buffer.from(second.body as Uint8Array).toString()).toBe('Hello');
	});

	test('says that no event changed when a step fails', async () => {
		for (const answers of [
			[],
			[new Response('')],
			[address()],
			[address(), new Response('private', { status: 403 })],
			[address(), new Response('private')],
		]) {
			mock.mockReset().mockRejectedValue(new Error('private'));
			for (const answer of answers) mock.mockResolvedValueOnce(answer);
			const failed = api.attachments.upload({ file });
			await expect(failed).rejects.toThrow('No event was changed');
			await expect(failed).rejects.not.toThrow('private');
		}
		mock.mockReset().mockResolvedValueOnce(refusal('invalid_api_key', 400));
		await expect(api.attachments.upload({ file })).rejects.toMatchObject({
			status: 401,
		});
		mock.mockReset().mockResolvedValueOnce(refusal('no_permission', 403));
		await expect(api.attachments.upload({ file })).rejects.toThrow(
			'the calendar link does not allow this',
		);
	});
});

test('refuses a calendar file that is empty or none', async () => {
	for (const wrong of ['', ' \n', '<html>Sign in</html>', 'Hello', '{}']) {
		mock.mockResolvedValueOnce(new Response(wrong));
		await expect(api.events.exportIcs({ eventId: '5' })).rejects.toThrow(
			/the answer is (empty|not a calendar file)/,
		);
	}
});

test('visits no file address before Teamup gives an upload address', async () => {
	mock.mockResolvedValueOnce(refusal('no_permission', 403));
	await expect(
		api.attachments.upload({
			file: { url: 'https://files.example.com/plan.txt' },
		}),
	).rejects.toThrow('the calendar link does not allow this');
	expect(mock).toHaveBeenCalledTimes(1);
});

test('takes an event back as it was read', async () => {
	// The event of the delivery Teamup signs in its own library, with notes as events.get gives them.
	const {
		dispatch: [{ event }],
	} = JSON.parse(
		JSON.parse(readFileSync(join(__dirname, 'teamup-delivery.json'), 'utf8'))
			.body,
	);
	mock
		.mockResolvedValueOnce(
			Response.json({
				event: { ...event, notes: '<p>Hi</p>', rrule: null, history: {} },
			}),
		)
		.mockResolvedValueOnce(Response.json({ event: { id: event.id } }));
	const { event: read } = await api.events.get({ eventId: event.id });
	await api.events.update({
		...read,
		eventId: event.id,
		title: 'Moved',
		// The read types some of these more loosely.
	} as never);
	const sent = body();
	expect(sent).toMatchObject({
		id: event.id,
		title: 'Moved',
		notes: '<p>Hi</p>',
		rrule: '',
		all_day: event.all_day,
		start_dt: event.start_dt,
		version: event.version,
		// The file of the event stays without being named.
		attachments: [],
	});
	for (const name of ['history', 'signups', 'readonly', 'creation_dt', 'tz'])
		expect(sent).not.toHaveProperty(name);
	await expect(
		api.events.update({
			...read,
			eventId: event.id,
			attachments: [{ id: 'a', name: 'x', deleted: true }],
		} as never),
	).rejects.toThrow('attachments');
});

test('takes reminders back as they were read', async () => {
	const own = { transport: 'email', offset: 'PT10M', tz: 'Europe/Amsterdam' };
	const read = { ...own, id: 5, res_id: 3, all_day: false, time_of_day: null };
	mock.mockImplementation(async () =>
		Response.json({ reminders: [], data: [] }),
	);
	await api.reminders.setDefaults({ resId: 3, body: [read] });
	expect(body()).toEqual([
		{ ...own, id: 5, all_day: false, time_of_day: null },
	]);
	mock.mockClear();
	await api.reminders.setForEvent({
		eventId: '9',
		body: [{ ...read, event_id: 9 }],
	});
	expect(body()).toEqual([{ ...own, time_of_day: null }]);
});

test('counts a flag given as undefined as left out', async () => {
	mock.mockResolvedValueOnce(Response.json({ event: { id: '5' } }));
	await api.events.create({
		subcalendar_ids: [4822408],
		start_dt: '2027-01-15T10:00:00',
		end_dt: '2027-01-15T11:00:00',
		signup_enabled: undefined,
	});
	expect(body()).toMatchObject({ signup_enabled: false, attachments: [] });
});
