import { createCorsair } from 'corsair/core';
import { endpointMeta } from './endpoints';
import { addevent, addeventEndpointInputSchemas as inputs } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const { api } = createCorsair({
	plugins: [addevent({ key: 'fixture-key', permissions: { mode: 'open' } })],
}).addevent;
const words = <T>(promise: Promise<T>) =>
	promise.then(
		() => 'no failure',
		(error: Error) => error.message,
	);
const sent = () => {
	const [address, init] = mock.mock.calls.at(-1)!;
	return {
		url: new URL(String(address)),
		body: init?.body ? JSON.parse(String(init.body)) : null,
	};
};
const event = { title: 'Webinar', datetime_start: '2026-11-28 10:00' };
const attendee = {
	event_id: 'evt-1',
	email: 'ana@example.com',
	rsvp_form_data: { name: 'Ana Lopez' },
};

test('emails an attendee only when asked', async () => {
	mock.mockImplementation(async () =>
		Response.json({ id: 'a1', event_id: 'evt-1' }, { status: 201 }),
	);
	await api.rsvps.create(attendee);
	expect(sent().body).toEqual({
		email: 'ana@example.com',
		rsvp_form_data: { name: 'Ana Lopez' },
	});
	await api.rsvps.createAndNotify(attendee);
	expect(sent().body).toEqual({
		email: 'ana@example.com',
		rsvp_form_data: { name: 'Ana Lopez' },
		notify: 'active',
	});
	for (const id of ['rsvps.create', 'rsvps.createAndNotify'] as const)
		expect(
			inputs[id].safeParse({ ...attendee, notify: 'active' }).success,
		).toBe(false);
	expect(
		inputs['rsvps.update'].safeParse({
			attendee_id: 'a1',
			attending: 'maybe',
			notify: 'active',
		}).success,
	).toBe(false);
	// Reminders and changed answers lead to emails without notify, too.
	for (const id of [
		'rsvps.create',
		'rsvps.createAndNotify',
		'rsvps.update',
	] as const)
		expect(endpointMeta[id].riskLevel).toBe('destructive');
});

test('turning RSVP off is an operation of its own', async () => {
	const update = (rsvp_enabled: boolean) =>
		inputs['events.update'].safeParse({ event_id: 'evt-1', rsvp_enabled })
			.success;
	expect([update(true), update(false)]).toEqual([true, false]);
	mock.mockResolvedValueOnce(
		Response.json({ id: 'evt-1', rsvp_enabled: false }),
	);
	await api.events.disableRsvp({ event_id: 'evt-1' });
	expect(sent().body).toEqual({ rsvp_enabled: false });
	// Only an event that shows RSVP as off proves it.
	for (const still of [{ rsvp_enabled: true }, {}, { rsvp_enabled: null }]) {
		mock.mockResolvedValueOnce(Response.json({ id: 'evt-1', ...still }));
		expect(
			await words(api.events.disableRsvp({ event_id: 'evt-1' })),
		).toContain('at rsvp_enabled. Check the outcome before retrying.');
	}
	mock.mockResolvedValueOnce(
		Response.json({ id: 'evt-1', rsvp_enabled: true }),
	);
	await expect(
		api.events.update({ event_id: 'evt-1', rsvp_enabled: true }),
	).resolves.toMatchObject({ rsvp_enabled: true });
	expect(
		inputs['events.disableRsvp'].safeParse({ event_id: 'evt-1', title: 'New' })
			.success,
	).toBe(false);
	expect(endpointMeta['events.disableRsvp']).toMatchObject({
		riskLevel: 'destructive',
		irreversible: true,
		description: expect.stringContaining('not recoverable'),
	});
	expect(endpointMeta['calendars.update'].riskLevel).toBe('destructive');
});

test('ids read from a reply go out as text', async () => {
	mock.mockImplementation(async () =>
		Response.json({ id: 'evt-1' }, { status: 201 }),
	);
	await api.events.create({
		...event,
		calendar_id: 1701121309493871,
		rsvp_form_id: 12,
		landing_page_template_id: 7,
	});
	expect(sent().body).toEqual({
		...event,
		calendar_id: '1701121309493871',
		rsvp_form_id: '12',
		landing_page_template_id: '7',
	});
	await api.events.update({ event_id: 'evt-1', calendar_id: 1701121309493871 });
	expect(sent().body).toEqual({ calendar_id: '1701121309493871' });
});

test('the default form needs a name, so form values are never left out', () => {
	const { rsvp_form_data: _, ...bare } = attendee;
	expect(inputs['rsvps.create'].safeParse(bare).success).toBe(false);
	expect(
		inputs['rsvps.create'].safeParse({ ...bare, rsvp_form_data: {} }).success,
	).toBe(false);
});

test('takes times of the clock, and only ones that exist', () => {
	const at = (datetime_start: string) =>
		inputs['events.create'].safeParse({ ...event, datetime_start }).success;
	for (const good of [
		'2026-11-28',
		'2026-11-28 10:00',
		'2026-11-28 10:00:30',
		'2028-02-29',
	])
		expect([good, at(good)]).toEqual([good, true]);
	for (const bad of [
		'2026-02-29',
		'2026-11-28 25:00',
		'2026-11-28T10:00:00Z',
		'2026-11-28 10:00+01:00',
		'28/11/2026',
		'tomorrow',
		'',
	])
		expect([bad, at(bad)]).toEqual([bad, false]);
});

test('an event ends after it starts, also when one of them is only a day', () => {
	const ends = (datetime_start: string, datetime_end: string) =>
		inputs['events.create'].safeParse({
			...event,
			datetime_start,
			datetime_end,
		}).success;
	expect(ends('2026-11-28 10:00', '2026-11-28 11:00')).toBe(true);
	expect(ends('2026-11-28 10:00', '2026-11-28 09:00')).toBe(false);
	expect(ends('2026-11-28 10:00', '2026-11-28')).toBe(true);
	expect(ends('2026-11-28', '2026-11-29 09:00')).toBe(true);
	expect(ends('2026-11-28', '2026-11-27')).toBe(false);
	for (const [id, args] of [
		['events.create', event],
		['events.update', { event_id: 'evt-1' }],
	] as const) {
		const day = (datetime_end: string, all_day_event: boolean) =>
			inputs[id].safeParse({
				...args,
				datetime_start: '2026-11-28 10:00',
				datetime_end,
				all_day_event,
			}).success;
		expect([
			day('2026-11-28 09:00', true),
			day('2026-11-28 09:00', false),
			day('2026-11-27 11:00', true),
		]).toEqual([true, false, false]);
	}
});

test('refuses halves of pairs and an empty change', () => {
	const make = (more: object) =>
		inputs['events.create'].safeParse({ ...event, ...more }).success;
	expect(make({ location: 'Room 1', location_id: 4 })).toBe(false);
	expect(make({ organizer_name: 'Ana' })).toBe(false);
	expect(
		make({ organizer_name: 'Ana', organizer_email: 'ana@example.com' }),
	).toBe(true);
	expect(make({ title: ' ' })).toBe(false);
	expect(make({ title: 'Two\nlines' })).toBe(false);
	expect(
		inputs['events.list'].safeParse({ custom_data_key: 'id' }).success,
	).toBe(false);
	expect(inputs['events.list'].safeParse({ sort_order: 'asc' }).success).toBe(
		false,
	);
	expect(inputs['events.update'].safeParse({ event_id: 'evt-1' }).success).toBe(
		false,
	);
	expect(inputs['calendars.update'].safeParse({ calendar_id: 1 }).success).toBe(
		false,
	);
	// An empty object could clear every value that is saved.
	expect(
		inputs['events.update'].safeParse({ event_id: 'evt-1', custom_data: {} })
			.success,
	).toBe(false);
	expect(
		inputs['calendars.update'].safeParse({ calendar_id: 1, custom_data: {} })
			.success,
	).toBe(false);
	expect(
		inputs['rsvps.update'].safeParse({ attendee_id: 'a1', rsvp_form_data: {} })
			.success,
	).toBe(false);
	expect(
		inputs['events.update'].safeParse({
			event_id: 'evt-1',
			custom_data: { room: 'B2' },
		}).success,
	).toBe(true);
	// An update can take the organizer away.
	expect(
		inputs['events.update'].safeParse({
			event_id: 'evt-1',
			organizer_name: '',
			organizer_email: '',
		}).success,
	).toBe(true);
	expect(make({ organizer_name: '', organizer_email: '' })).toBe(false);
});

test('lists of ids go out in one value', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			pagination: { current_page: 1, total_pages: 0 },
			events: [],
		}),
	);
	await api.events.list({ calendar_ids: ['1', 2], datetime_min: '2026-11-01' });
	expect(sent().url.search).toBe('?calendar_ids=1%2C2&datetime_min=2026-11-01');
	expect(inputs['events.list'].safeParse({ calendar_ids: [] }).success).toBe(
		false,
	);
});

test('a deleted record leaves nothing to read', async () => {
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(api.events.delete({ event_id: 'evt-1' })).resolves.toBeNull();
});

test('names the refused fields and keeps the reason to itself', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{
				error_message:
					'There are a number of validation errors with the request',
				property_validation_errors: [
					{ name: 'title', reason: 'Cannot be private value' },
				],
			},
			{ status: 400 },
		),
	);
	const refused = await words(api.events.create(event));
	expect(refused).toContain('Check title.');
	expect(refused).not.toContain('private');
	mock.mockResolvedValueOnce(
		Response.json(
			{
				invalid_param_responses: [
					{ name: 'sort_by', reason: 'Invalid sorting field provided' },
				],
			},
			{ status: 400 },
		),
	);
	expect(await words(api.events.list({}))).toContain('Check sort_by.');
	mock.mockResolvedValueOnce(
		Response.json({ error_message: '', error_code: 900 }, { status: 403 }),
	);
	expect(await words(api.events.list({}))).toContain(
		'the plan does not include the API',
	);
	mock.mockResolvedValueOnce(
		Response.json(
			{ error_id: '1-6b', error_message: '', error_code: 900 },
			{ status: 401 },
		),
	);
	await expect(api.calendars.list({})).rejects.toMatchObject({ status: 401 });
});
