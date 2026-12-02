jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core');
	return { ...actual, logEventFromContext: jest.fn().mockResolvedValue('evt') };
});

import * as bookingCalendars from './endpoints/booking-calendars';
import * as bookingPages from './endpoints/booking-pages';
import * as bookings from './endpoints/bookings';
import { removeShape } from './endpoints/call';
import * as contacts from './endpoints/contacts';
import * as eventTypes from './endpoints/event-types';
import * as masterPages from './endpoints/master-pages';
import * as teams from './endpoints/teams';
import { validateKey } from './endpoints/test';
import {
	ScheduleonceEndpointOutputSchemas as Outputs,
	SCHEDULEONCE_DEFAULT_LIMIT,
} from './endpoints/types';
import * as users from './endpoints/users';
import * as webhooks from './endpoints/webhooks';
import type { ScheduleonceContext } from './index';

// index.ts is assembled separately; these are the same handler functions it
// registers, so the tests target exactly what production calls.
const endpoints = {
	test: { validateKey },
	bookings,
	bookingCalendars,
	bookingPages,
	eventTypes,
	masterPages,
	users,
	teams,
	contacts,
	webhooks,
};

/** A context the endpoints read: only `key` and `options` matter to them. */
function makeCtx(): ScheduleonceContext {
	return {
		key: 'oncehub-test-key',
		options: {},
		db: {},
	} as unknown as ScheduleonceContext; // unknown: endpoints read only key, options and db
}

/** A bare OnceHub success body (no envelope wrapper on singles). */
function ok(data: object, status = 200): Response {
	return new Response(JSON.stringify(data), {
		status,
		headers: { 'Content-Type': 'application/json' },
	});
}

type RawListEntry = unknown; // unknown: malformed entries feed rejection tests

/** The `{object:'list', data:[...]}` envelope every list returns. */
function listEnvelope(...data: RawListEntry[]): object {
	return { object: 'list', data };
}

let spy: jest.SpyInstance | undefined;

function installFetchMock(): void {
	// A call with no queued response must fail the test, not reach OnceHub.
	spy = jest.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
		throw new Error(`Unmocked fetch in a Scheduleonce test: ${String(input)}`);
	});
}

function restoreFetchMock(): void {
	jest.restoreAllMocks();
	spy = undefined;
}

function mockFetch(response: Response): void {
	if (!spy) throw new Error('installFetchMock() must run before mockFetch()');
	spy.mockResolvedValueOnce(response);
}

// Response examples from the reconstructed spec (openapi.json), plus the real
// booking object published in the webhook signature docs.
const booking = {
	object: 'booking',
	id: 'BKNG-J4FR05BKEWEX',
	tracking_id: 'D36E0002',
	subject: 'Live demo',
	status: 'scheduled',
	creation_time: '2020-03-22T09:48:48Z',
	starting_time: '2020-03-22T04:30:00Z',
	customer_timezone: 'America/New_York',
	last_updated_time: '2020-03-22T09:48:48Z',
	owner: 'USR-FSD423423',
	duration_minutes: 60,
	virtual_conferencing: { join_url: 'https://meet.google.com/izv-daci-fyi' },
	location_description: '123 Office Street',
	rescheduled_booking_id: 'BKNG-J4FR05BKEWEX',
	cancel_reschedule_information: {
		reason: 'Change in schedule',
		actioned_by: 'user',
		user_id: 'USR-FSD423423',
	},
	attendees: ['andrea.hartie@example.com', 'carrie.customer@gmail.com'],
	form_submission: {
		name: 'Carrie Customer',
		email: 'carrie.customer@gmail.com',
		phone: null,
		mobile_phone: '1-2025550195',
		note: 'I want to discuss whether your product can work for our office.',
		company: null,
		guests: [],
		custom_fields: [
			{ name: 'Title', value: 'Executive Assistant' },
			{ name: 'Office size', value: '30-50 people' },
		],
	},
	booking_page: 'BP-X0LCRU5LES',
	master_page: 'MP-ZID28U5946',
	event_type: 'ET-7NC41GHIDZ',
	ics_url: 'https://oncehub.com/api/bookings/ics/62ad3bdd-axs01j',
	external_calendar: {
		type: 'google',
		name: 'andrea.hartie@example.com',
		id: 'andrea.hartie@example.com',
		event_id: '8kvu74dda8kcv0gmmlm3folrhc',
	},
	utm_params: {
		source: 'facebook',
		medium: 'social',
		campaign: null,
		term: null,
		content: null,
	},
	contact: 'CTC-262WER5NR9CG38',
	booking_calendar: 'BKC-03WJV0R52Z',
	cancel_url: 'https://oncehub.com/m/BKNG-3KM0HY2BF9SL/cancel',
	reschedule_url: 'https://oncehub.com/m/BKNG-3KM0HY2BF9SL',
};

const calendar = {
	object: 'booking_calendar',
	id: 'BKC-LDJ878496X',
	subject: 'Meeting with Andrea Hartie',
	host: 'USR-HYPGJXN3A8',
	url: 'https://oncehub.com/andreahartie',
	name: 'Andrea Hartie booking calendar',
	published: true,
	duration_minutes: 30,
};

const timeSlots = [
	{
		start_time: '2024-12-02T06:30:00.000Z',
		locations: [
			{ type: 'virtual', value: 'google_meet', id: null },
			{ type: 'virtual_static', value: null, id: null },
			{ type: 'guest_phone', value: '+12025550195', id: null },
		],
	},
	{
		start_time: '2024-12-05T14:30:00.000Z',
		locations: [{ type: 'physical', value: null, id: 'ADD-17SE9FWWOC' }],
	},
];

const oneTimeLink = {
	id: 'QUHVEKLPD93M',
	url: 'https://oncehub.com/.QUHVEKLPD93M',
	creation_time: '2024-06-18T14:28:19Z',
};

const bookingPage = {
	id: 'BP-3F7JAWT4UA',
	object: 'booking_page',
	name: 'Andrea Hartie',
	label: 'AndreaHartie',
	url: 'https://go.oncehub.com/andreahartie',
	active: true,
	timezone: 'America/Chicago',
};

const eventType = {
	id: 'ET-7I7PKDTFJS',
	object: 'event_type',
	name: 'Live demo',
	description:
		'Schedule a live demo with us for an in-depth look at our enterprise solutions.',
};

const masterPage = {
	id: 'MP-73E6RHFU77',
	object: 'master_page',
	name: 'Star Software LLC',
	label: 'Dana',
	url: 'https://go.oncehub.com/dana',
	active: true,
};

const user = {
	id: 'USR-FSD423423',
	object: 'user',
	first_name: 'Andrea',
	last_name: 'Hartie',
	email: 'AndreaHartie@example.com',
	status: 'active',
	role_name: 'Member',
	timezone: 'America/Chicago',
	teams: ['TM-GCJU8DLBTPY1'],
};

const schedule = {
	object: 'schedule',
	timezone: 'America/Chicago',
	weekly: [
		{
			day: 'Monday',
			working_hours: [
				{
					start_time: '10:00',
					end_time: '16:00',
					locations: [{ type: 'online_dynamic_link', value: 'zoom', id: null }],
				},
			],
		},
		{ day: 'Saturday', working_hours: [] },
	],
	overrides: [
		{
			date: '2025-12-25',
			day: 'Thursday',
			working_hours: [
				{
					start_time: '10:00',
					end_time: '12:00',
					locations: [
						{ type: 'online_dynamic_link', value: 'google_meet', id: null },
					],
				},
			],
		},
	],
};

const team = { object: 'team', id: 'TM-GCJU8DLBTPY1', name: 'Sales' };

const contact = {
	object: 'contact',
	id: 'CTC-J4FR05BKEW',
	creation_time: '2020-03-22T09:48:48Z',
	last_updated_time: '2020-03-22T09:48:48Z',
	last_interacted_time: '',
	owner: 'USR-FSD423423',
	status: 'Qualified',
	city: 'Carrie Customer',
	company_size: null,
	company: null,
	country: null,
	email: 'so.carrie.customer@gmail.com',
	employees: 1,
	first_name: 'Carrie',
	has_consent: false,
	job_title: null,
	last_name: 'Customer',
	mobile_phone: null,
	phone: null,
	post_code: null,
	salutation: null,
	state: null,
	street_address: null,
	terms_of_sevice: null,
	timezone: 'America/New_York',
	custom_fields: [
		{ name: 'resume', value: null },
		{ name: 'contact_second_number', value: null },
	],
};

const webhook = {
	object: 'webhook',
	id: 'WHK-7JD9LBVZTQ',
	api_version: 'v2',
	name: 'New booking webhook',
	url: 'https://mywebsite.com/webhooks/booking',
	events: ['booking.completed', 'booking.rescheduled'],
	creation_time: '2020-09-06T20:57:17.467Z',
};

// The create example names the credential `secret`; the signature docs call
// it `signing_secret`. Both spellings must parse.
const webhookCreated = {
	...webhook,
	secret: 'd7686b8c83f04913929079aeae40189e',
};

beforeEach(installFetchMock);
afterEach(restoreFetchMock);

describe('Scheduleonce output parsing', () => {
	it('test.validateKey parses the confirmation message', async () => {
		mockFetch(ok({ message: 'The API key is valid for account: x@y.com' }));

		const result = await endpoints.test.validateKey(makeCtx(), {});

		expect(result.message).toContain('The API key is valid');
	});

	it('bookings.list parses the envelope and derives the cursor from the last item', async () => {
		mockFetch(ok(listEnvelope(booking, { ...booking, id: 'BKNG-NEXT0002' })));

		const result = await endpoints.bookings.list(makeCtx(), {});

		expect(result.object).toBe('list');
		expect(result.data).toHaveLength(2);
		expect(result.nextPageAfter).toBe('BKNG-NEXT0002');
	});

	it('bookings.list pins the documented default limit of 10', () => {
		expect(SCHEDULEONCE_DEFAULT_LIMIT).toBe(10);
	});

	it('bookings.list returns a null cursor on an empty page', async () => {
		mockFetch(ok(listEnvelope()));

		const result = await endpoints.bookings.list(makeCtx(), {});

		expect(result.data).toEqual([]);
		// listShape always sets the key, so it is null rather than absent.
		expect(result.nextPageAfter).toBeNull();
	});

	it('bookings.list rejects an envelope with no data', async () => {
		mockFetch(ok({ object: 'list' }));

		await expect(endpoints.bookings.list(makeCtx(), {})).rejects.toThrow();
	});

	it('bookings.list rejects a data entry that is not an object', async () => {
		mockFetch(ok(listEnvelope('BKNG-J4FR05BKEWEX')));

		await expect(endpoints.bookings.list(makeCtx(), {})).rejects.toThrow();
	});

	it('bookings.get parses the full booking object', async () => {
		mockFetch(ok(booking));

		const result = await endpoints.bookings.get(makeCtx(), {
			id: 'BKNG-J4FR05BKEWEX',
		});

		expect(result.id).toBe('BKNG-J4FR05BKEWEX');
		expect(result.tracking_id).toBe('D36E0002');
		expect(result.duration_minutes).toBe(60);
		expect(result.virtual_conferencing?.join_url).toBe(
			'https://meet.google.com/izv-daci-fyi',
		);
		expect(result.form_submission?.custom_fields?.[0]?.name).toBe('Title');
		expect(result.external_calendar?.type).toBe('google');
		expect(result.booking_calendar).toBe('BKC-03WJV0R52Z');
	});

	it('bookings.get keeps fields the schema never named', async () => {
		mockFetch(ok(booking));

		const result = (await endpoints.bookings.get(makeCtx(), {
			id: 'BKNG-J4FR05BKEWEX',
		})) as ReturnType<typeof Outputs.bookingsGet.parse> & {
			ics_url?: string;
		};

		expect(result.ics_url).toBe(
			'https://oncehub.com/api/bookings/ics/62ad3bdd-axs01j',
		);
	});

	it('bookings.get rejects a duration_minutes that is not a number', async () => {
		mockFetch(ok({ ...booking, duration_minutes: '45' }));

		await expect(
			endpoints.bookings.get(makeCtx(), { id: 'BKNG-J4FR05BKEWEX' }),
		).rejects.toThrow();
	});

	it('bookings.cancel parses the canceled status', async () => {
		mockFetch(ok({ ...booking, status: 'canceled' }));

		const result = await endpoints.bookings.cancel(makeCtx(), {
			id: 'BKNG-J4FR05BKEWEX',
			cancellation_reason: 'Duplicate',
		});

		expect(result.status).toBe('canceled');
		expect(result.cancel_reschedule_information?.reason).toBe(
			'Change in schedule',
		);
	});

	it('bookings.noShow parses the no_show status', async () => {
		mockFetch(ok({ ...booking, status: 'no_show' }));

		const result = await endpoints.bookings.noShow(makeCtx(), {
			id: 'BKNG-J4FR05BKEWEX',
		});

		expect(result.status).toBe('no_show');
	});

	it('bookings.requestReschedule parses the echoed booking', async () => {
		mockFetch(ok(booking));

		const result = await endpoints.bookings.requestReschedule(makeCtx(), {
			id: 'BKNG-J4FR05BKEWEX',
			reschedule_reason: 'Out of office',
		});

		expect(result.id).toBe('BKNG-J4FR05BKEWEX');
		expect(result.reschedule_url).toBe(
			'https://oncehub.com/m/BKNG-3KM0HY2BF9SL',
		);
	});

	it('bookingCalendars.list parses calendars and the cursor', async () => {
		mockFetch(ok(listEnvelope(calendar)));

		const result = await endpoints.bookingCalendars.list(makeCtx(), {});

		expect(result.data[0]?.host).toBe('USR-HYPGJXN3A8');
		expect(result.data[0]?.published).toBe(true);
		expect(result.nextPageAfter).toBe('BKC-LDJ878496X');
	});

	it('bookingCalendars.get parses the calendar', async () => {
		mockFetch(ok(calendar));

		const result = await endpoints.bookingCalendars.get(makeCtx(), {
			id: 'BKC-LDJ878496X',
		});

		expect(result.duration_minutes).toBe(30);
		expect(result.url).toBe('https://oncehub.com/andreahartie');
	});

	it('bookingCalendars.timeSlots parses the bare array with locations', async () => {
		mockFetch(ok(timeSlots));

		const result = await endpoints.bookingCalendars.timeSlots(makeCtx(), {
			id: 'BKC-LDJ878496X',
		});

		// Time slots are a bare array, not the {object:'list'} envelope.
		expect(result).toHaveLength(2);
		expect(result[0]?.start_time).toBe('2024-12-02T06:30:00.000Z');
		expect(result[0]?.locations?.map((slot) => slot.type)).toEqual([
			'virtual',
			'virtual_static',
			'guest_phone',
		]);
		expect(result[1]?.locations?.[0]?.id).toBe('ADD-17SE9FWWOC');
	});

	it('bookingCalendars.book parses the created booking id', async () => {
		mockFetch(
			ok({
				id: 'BKNG-J4FR05BKEWEX',
				start_time: '2024-12-02T06:30:00Z',
				guest_time_zone: 'America/New_York',
				booking_form: {
					name: 'Carrie Customer',
					email: 'carrie.customer@gmail.com',
				},
			}),
		);

		const result = await endpoints.bookingCalendars.book(makeCtx(), {
			id: 'BKC-LDJ878496X',
			start_time: '2024-12-02T06:30:00Z',
			guest_time_zone: 'America/New_York',
			booking_form: {
				name: 'Carrie Customer',
				email: 'carrie.customer@gmail.com',
			},
		});

		expect(result.id).toBe('BKNG-J4FR05BKEWEX');
	});

	it('bookingCalendars.oneTimeLink parses the single-use url', async () => {
		mockFetch(ok(oneTimeLink));

		const result = await endpoints.bookingCalendars.oneTimeLink(makeCtx(), {
			id: 'BKC-LDJ878496X',
		});

		expect(result.id).toBe('QUHVEKLPD93M');
		expect(result.url).toBe('https://oncehub.com/.QUHVEKLPD93M');
	});

	it('bookingPages.list parses pages and the cursor', async () => {
		mockFetch(ok(listEnvelope(bookingPage)));

		const result = await endpoints.bookingPages.list(makeCtx(), {});

		expect(result.data[0]?.timezone).toBe('America/Chicago');
		expect(result.nextPageAfter).toBe('BP-3F7JAWT4UA');
	});

	it('bookingPages.get parses the page', async () => {
		mockFetch(ok(bookingPage));

		const result = await endpoints.bookingPages.get(makeCtx(), {
			id: 'BP-3F7JAWT4UA',
		});

		expect(result.active).toBe(true);
		expect(result.url).toBe('https://go.oncehub.com/andreahartie');
	});

	it('eventTypes.list parses names and the cursor', async () => {
		mockFetch(ok(listEnvelope(eventType)));

		const result = await endpoints.eventTypes.list(makeCtx(), {});

		expect(result.data[0]?.name).toBe('Live demo');
		expect(result.nextPageAfter).toBe('ET-7I7PKDTFJS');
	});

	it('eventTypes.list yields a null cursor when items carry no id', async () => {
		mockFetch(ok(listEnvelope({ object: 'event_type', name: 'Live demo' })));

		const result = await endpoints.eventTypes.list(makeCtx(), {});

		expect(result.nextPageAfter).toBeNull();
	});

	it('eventTypes.get parses the description', async () => {
		mockFetch(ok(eventType));

		const result = await endpoints.eventTypes.get(makeCtx(), {
			id: 'ET-7I7PKDTFJS',
		});

		expect(result.description).toContain('live demo');
	});

	it('masterPages.list parses labels and the cursor', async () => {
		mockFetch(ok(listEnvelope(masterPage)));

		const result = await endpoints.masterPages.list(makeCtx(), {});

		expect(result.data[0]?.label).toBe('Dana');
		expect(result.nextPageAfter).toBe('MP-73E6RHFU77');
	});

	it('masterPages.get parses the page', async () => {
		mockFetch(ok(masterPage));

		const result = await endpoints.masterPages.get(makeCtx(), {
			id: 'MP-73E6RHFU77',
		});

		expect(result.name).toBe('Star Software LLC');
		expect(result.active).toBe(true);
	});

	it('masterPages.oneTimeLink parses the url and creation time', async () => {
		mockFetch(
			ok({
				id: 'S617NW9C',
				url: 'https://go.oncehub.com/.S617NW9C',
				creation_time: '2023-12-08T10:21:01Z',
			}),
		);

		const result = await endpoints.masterPages.oneTimeLink(makeCtx(), {
			id: 'MP-73E6RHFU77',
		});

		expect(result.url).toBe('https://go.oncehub.com/.S617NW9C');
		expect(result.creation_time).toBe('2023-12-08T10:21:01Z');
	});

	it('users.list parses members and the cursor', async () => {
		mockFetch(ok(listEnvelope(user)));

		const result = await endpoints.users.list(makeCtx(), {});

		expect(result.data[0]?.email).toBe('AndreaHartie@example.com');
		expect(result.data[0]?.teams).toEqual(['TM-GCJU8DLBTPY1']);
		expect(result.nextPageAfter).toBe('USR-FSD423423');
	});

	it('users.create parses the created user', async () => {
		mockFetch(ok({ ...user, role_name: 'Administrator' }));

		const result = await endpoints.users.create(makeCtx(), {
			email: 'carrie.customer@gmail.com',
			first_name: 'Carrie',
			last_name: 'Customer',
		});

		expect(result.role_name).toBe('Administrator');
		expect(result.status).toBe('active');
	});

	it('users.get parses the member', async () => {
		mockFetch(ok(user));

		const result = await endpoints.users.get(makeCtx(), {
			id: 'USR-FSD423423',
		});

		expect(result.first_name).toBe('Andrea');
		expect(result.timezone).toBe('America/Chicago');
	});

	it('users.update parses the updated member', async () => {
		mockFetch(ok({ ...user, role_name: 'Administrator' }));

		const result = await endpoints.users.update(makeCtx(), {
			id: 'USR-FSD423423',
			role_name: 'Administrator',
		});

		expect(result.role_name).toBe('Administrator');
	});

	it('users.remove parses the redacted deleted object', async () => {
		mockFetch(ok({ id: 'USR-FSD423423', object: 'user', deleted: true }));

		const result = await endpoints.users.remove(makeCtx(), {
			id: 'USR-FSD423423',
		});

		expect(result.id).toBe('USR-FSD423423');
		expect(result.deleted).toBe(true);
	});

	it('users.getAvailability parses the weekly schedule and overrides', async () => {
		mockFetch(ok(schedule));

		const result = await endpoints.users.getAvailability(makeCtx(), {
			id: 'USR-FSD423423',
		});

		expect(result.object).toBe('schedule');
		expect(result.weekly?.map((day) => day.day)).toEqual([
			'Monday',
			'Saturday',
		]);
		expect(result.overrides?.[0]?.date).toBe('2025-12-25');
		expect(result.overrides?.[0]?.working_hours?.[0]?.start_time).toBe('10:00');
	});

	it('users.updateAvailability parses the echoed schedule', async () => {
		mockFetch(ok(schedule));

		const result = await endpoints.users.updateAvailability(makeCtx(), {
			id: 'USR-FSD423423',
			weekly: [
				{
					day: 'Monday',
					working_hours: [
						{
							start_time: '10:00',
							end_time: '16:00',
							locations: [{ type: 'online_dynamic_link' }],
						},
					],
				},
			],
		});

		expect(result.timezone).toBe('America/Chicago');
		expect(result.weekly?.[0]?.working_hours?.[0]?.locations?.[0]?.type).toBe(
			'online_dynamic_link',
		);
	});

	it('teams.list parses names and the cursor', async () => {
		mockFetch(ok(listEnvelope(team)));

		const result = await endpoints.teams.list(makeCtx(), {});

		expect(result.data[0]?.name).toBe('Sales');
		expect(result.nextPageAfter).toBe('TM-GCJU8DLBTPY1');
	});

	it('teams.get parses the team', async () => {
		mockFetch(ok(team));

		const result = await endpoints.teams.get(makeCtx(), {
			id: 'TM-GCJU8DLBTPY1',
		});

		expect(result.id).toBe('TM-GCJU8DLBTPY1');
		expect(result.name).toBe('Sales');
	});

	it('contacts.list parses contacts and the cursor', async () => {
		mockFetch(ok(listEnvelope(contact)));

		const result = await endpoints.contacts.list(makeCtx(), {});

		expect(result.data[0]?.email).toBe('so.carrie.customer@gmail.com');
		// The read example types employees as a number.
		expect(result.data[0]?.employees).toBe(1);
		expect(result.nextPageAfter).toBe('CTC-J4FR05BKEW');
	});

	it('contacts.create parses the created contact', async () => {
		mockFetch(
			ok({ ...contact, terms_of_sevice: false, mobile_phone: '+12025550195' }),
		);

		const result = await endpoints.contacts.create(makeCtx(), {
			first_name: 'Carrie',
			last_name: 'Customer',
			email: 'carrie.customer@gmail.com',
		});

		expect(result.status).toBe('Qualified');
		expect(result.terms_of_sevice).toBe(false);
		expect(result.creation_time).toBe('2020-03-22T09:48:48Z');
	});

	it('contacts.get parses custom fields and a string employees value', async () => {
		mockFetch(ok({ ...contact, employees: '1-50' }));

		const result = await endpoints.contacts.get(makeCtx(), {
			id: 'CTC-J4FR05BKEW',
		});

		// The create docs type employees as a string and the read example as a
		// number, so the schema accepts both.
		expect(result.employees).toBe('1-50');
		expect(result.custom_fields?.[0]?.name).toBe('resume');
	});

	it('contacts.remove parses the bare deleted object', async () => {
		mockFetch(ok({ id: 'CTC-J4FR05BKEW', deleted: true }));

		const result = await endpoints.contacts.remove(makeCtx(), {
			id: 'CTC-J4FR05BKEW',
		});

		expect(result.id).toBe('CTC-J4FR05BKEW');
		expect(result.deleted).toBe(true);
	});

	it('webhooks.create parses the signing secret named secret', async () => {
		mockFetch(ok(webhookCreated));

		const result = await endpoints.webhooks.create(makeCtx(), {
			url: 'https://mywebsite.com/webhooks/booking',
			name: 'New booking webhook',
		});

		expect(result.secret).toBe('d7686b8c83f04913929079aeae40189e');
		expect(result.signing_secret).toBeUndefined();
	});

	it('webhooks.create also parses the signing_secret spelling', async () => {
		mockFetch(
			ok({ ...webhook, signing_secret: 'd7686b8c83f04913929079aeae40189e' }),
		);

		const result = await endpoints.webhooks.create(makeCtx(), {
			url: 'https://mywebsite.com/webhooks/booking',
		});

		expect(result.signing_secret).toBe('d7686b8c83f04913929079aeae40189e');
		expect(result.secret).toBeUndefined();
	});

	it('webhooks.list parses endpoints and the cursor', async () => {
		mockFetch(ok(listEnvelope(webhook)));

		const result = await endpoints.webhooks.list(makeCtx(), {});

		expect(result.data[0]?.events).toEqual([
			'booking.completed',
			'booking.rescheduled',
		]);
		expect(result.nextPageAfter).toBe('WHK-7JD9LBVZTQ');
	});

	it('webhooks.get parses the endpoint', async () => {
		mockFetch(ok(webhook));

		const result = await endpoints.webhooks.get(makeCtx(), {
			id: 'WHK-7JD9LBVZTQ',
		});

		expect(result.api_version).toBe('v2');
		expect(result.url).toBe('https://mywebsite.com/webhooks/booking');
	});

	it('webhooks.remove parses the deleted object', async () => {
		mockFetch(ok({ id: 'WHK-7JD9LBVZTQ', object: 'webhook', deleted: true }));

		const result = await endpoints.webhooks.remove(makeCtx(), {
			id: 'WHK-7JD9LBVZTQ',
		});

		expect(result.deleted).toBe(true);
	});
});

describe('Scheduleonce input validation', () => {
	it('rejects limit 0', async () => {
		mockFetch(ok(listEnvelope(booking)));

		await expect(
			endpoints.bookings.list(makeCtx(), { limit: 0 }),
		).rejects.toThrow(/Too small/);
	});

	it('rejects limit 101', async () => {
		mockFetch(ok(listEnvelope(booking)));

		await expect(
			endpoints.bookings.list(makeCtx(), { limit: 101 }),
		).rejects.toThrow(/Too big/);
	});

	it('rejects after and before together', async () => {
		mockFetch(ok(listEnvelope(booking)));

		await expect(
			endpoints.bookings.list(makeCtx(), {
				after: 'BKNG-J4FR05BKEWEX',
				before: 'BKNG-NEXT0002',
			}),
		).rejects.toThrow(/not both/);
	});

	it('rejects an empty cursor next to the other one', async () => {
		mockFetch(ok(listEnvelope(booking)));

		await expect(
			endpoints.bookings.list(makeCtx(), {
				after: '',
				before: 'BKNG-NEXT0002',
			}),
		).rejects.toThrow(/not both/);
		await expect(
			endpoints.bookings.list(makeCtx(), { after: '' }),
		).rejects.toThrow(/Too small/);
	});

	it('accepts before alone', async () => {
		mockFetch(ok(listEnvelope(booking)));

		const result = await endpoints.bookings.list(makeCtx(), {
			before: 'BKNG-NEXT0002',
		});
		expect(result.object).toBe('list');
	});

	it('takes a date or a full ISO timestamp on the time filters', async () => {
		mockFetch(ok(listEnvelope(booking)));
		await endpoints.bookings.list(makeCtx(), {
			'last_updated_time.gt': '2026-12-01T12:30:00.000Z',
			'starting_time.lt': '2026-12-31T00:00:00+05:30',
			'creation_time.gt': '2026-11-01',
		});
		mockFetch(ok(listEnvelope(contact)));
		await endpoints.contacts.list(makeCtx(), {
			'last_updated_time.gt': '2026-12-01T12:30:00Z',
		});

		await expect(
			endpoints.bookings.list(makeCtx(), {
				'last_updated_time.gt': 'yesterday',
			}),
		).rejects.toThrow();
		// A timestamp without a zone is ambiguous and is refused.
		await expect(
			endpoints.bookings.list(makeCtx(), {
				'last_updated_time.gt': '2026-12-01T12:30:00',
			}),
		).rejects.toThrow();
	});

	it('contacts.create rejects an input with no email and no mobile_phone', async () => {
		mockFetch(ok(contact));

		await expect(
			endpoints.contacts.create(makeCtx(), {
				first_name: 'Carrie',
				last_name: 'Customer',
			}),
		).rejects.toThrow(/At least one of 'email' or 'mobile_phone' is required/);
	});

	it('contacts.create accepts an input with only first_name, last_name and email', async () => {
		mockFetch(ok(contact));

		const result = await endpoints.contacts.create(makeCtx(), {
			first_name: 'Carrie',
			last_name: 'Customer',
			email: 'carrie.customer@gmail.com',
		});

		expect(result.id).toBe('CTC-J4FR05BKEW');
	});
});

describe('Scheduleonce remove responses', () => {
	// DELETE answers 204 with no body; removeShape turns that into
	// `{deleted: true}` while a redacted body passes through.
	it('contacts.remove reports deleted for an empty body and keeps a redacted one', () => {
		const empty = Outputs.contactsRemove.parse(removeShape(undefined));
		expect(empty.deleted).toBe(true);
		expect(empty.id).toBeUndefined();

		const redacted = Outputs.contactsRemove.parse(
			removeShape({ id: 'CTC-J4FR05BKEW', object: 'contact', deleted: true }),
		);
		expect(redacted.id).toBe('CTC-J4FR05BKEW');
		expect(redacted.object).toBe('contact');
		expect(redacted.deleted).toBe(true);
	});

	it('users.remove reports deleted for an empty body and keeps a redacted one', () => {
		const empty = Outputs.usersRemove.parse(removeShape(undefined));
		expect(empty.deleted).toBe(true);
		expect(empty.id).toBeUndefined();

		const redacted = Outputs.usersRemove.parse(
			removeShape({ id: 'USR-FSD423423', object: 'user', deleted: true }),
		);
		expect(redacted.id).toBe('USR-FSD423423');
		expect(redacted.object).toBe('user');
		expect(redacted.deleted).toBe(true);
	});

	it('webhooks.remove reports deleted for an empty body and keeps a redacted one', () => {
		const empty = Outputs.webhooksRemove.parse(removeShape(undefined));
		expect(empty.deleted).toBe(true);
		expect(empty.id).toBeUndefined();

		const redacted = Outputs.webhooksRemove.parse(
			removeShape({ id: 'WHK-7JD9LBVZTQ', object: 'webhook', deleted: true }),
		);
		expect(redacted.id).toBe('WHK-7JD9LBVZTQ');
		expect(redacted.object).toBe('webhook');
		expect(redacted.deleted).toBe(true);
	});
});
