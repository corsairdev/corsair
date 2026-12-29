jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core');
	return { ...actual, logEventFromContext: jest.fn().mockResolvedValue('evt') };
});

import * as bookingCalendars from './endpoints/booking-calendars';
import * as bookingPages from './endpoints/booking-pages';
import * as bookings from './endpoints/bookings';
import * as contacts from './endpoints/contacts';
import * as eventTypes from './endpoints/event-types';
import * as masterPages from './endpoints/master-pages';
import * as smsNotifications from './endpoints/sms-notifications';
import * as teams from './endpoints/teams';
import { validateKey } from './endpoints/test';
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
	smsNotifications,
};

const BASE = 'https://api.oncehub.com/v2';
const KEY = 'oncehub-test-key';

/** A context the endpoints read: only `key` and `options` matter to them. */
function makeCtx(): ScheduleonceContext {
	return {
		key: KEY,
		options: {},
		db: {},
	} as unknown as ScheduleonceContext; // unknown: endpoints read only key, options and db
}

/** A bare OnceHub success body (no envelope wrapper on singles). */
function ok(data: object, status = 200): Response {
	return jsonResponse(data, status);
}

function jsonResponse(body: object, status = 200): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json' },
	});
}

/** The `{object:'list', data:[...]}` envelope every list returns. */
function listEnvelope(...data: object[]): object {
	return { object: 'list', data };
}

/**
 * The single fetch spy, created per test. Tests reach it through `mockFetch`
 * rather than importing a module-level binding, which would capture a stale
 * spy across `beforeEach` runs.
 */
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

function currentFetch(): jest.SpyInstance {
	if (!spy)
		throw new Error('installFetchMock() must run before currentFetch()');
	return spy;
}

/** Queues one response on the single fetch spy. */
function mockFetch(response: Response): void {
	currentFetch().mockResolvedValueOnce(response);
}

function lastCall() {
	const [url, init] = currentFetch().mock.calls[0]!;
	return { url: String(url), init: init! };
}

// The parsed body stays a string-keyed record because payloads differ per op.
type SentBody = Record<string, unknown>; // unknown: per-operation payload
function sentBody(): SentBody {
	// unknown: the parsed JSON body carries no static type
	const body = lastCall().init.body;
	if (typeof body !== 'string') {
		throw new Error('expected a JSON string body');
	}
	return JSON.parse(body) as Record<string, unknown>; // unknown: parsed JSON is untyped
}

function sentHeader(name: string): string | null {
	return new Headers(lastCall().init.headers).get(name);
}

function queryParam(name: string): string | null {
	return new URL(lastCall().url).searchParams.get(name);
}

// Minimal bodies that pass each operation's output schema; endpoints.test.ts
// covers the shapes in full.
const booking = {
	object: 'booking',
	id: 'BKNG-J4FR05BKEWEX',
	status: 'scheduled',
};
const calendar = { object: 'booking_calendar', id: 'BKC-LDJ878496X' };
const page = { id: 'BP-3F7JAWT4UA', object: 'booking_page' };
const eventType = { id: 'ET-7I7PKDTFJS', object: 'event_type' };
const masterPage = { id: 'MP-73E6RHFU77', object: 'master_page' };
const user = { id: 'USR-FSD423423', object: 'user', status: 'active' };
const team = { object: 'team', id: 'TM-GCJU8DLBTPY1', name: 'Sales' };
const contact = { object: 'contact', id: 'CTC-J4FR05BKEW' };
const webhook = { object: 'webhook', id: 'WHK-7JD9LBVZTQ' };
const oneTimeLink = {
	id: 'QUHVEKLPD93M',
	url: 'https://oncehub.com/.QUHVEKLPD93M',
};
const schedule = {
	object: 'schedule',
	timezone: 'America/Chicago',
	weekly: [{ day: 'Monday', working_hours: [] }],
};

beforeEach(installFetchMock);
afterEach(restoreFetchMock);

describe('Scheduleonce auth placement', () => {
	it('carries the raw key in the API-Key header and never Authorization', async () => {
		mockFetch(ok({ message: 'The API key is valid.' }));

		await endpoints.test.validateKey(makeCtx(), {});

		expect(sentHeader('API-Key')).toBe(KEY);
		expect(sentHeader('Authorization')).toBeNull();
	});
});

describe('Scheduleonce request shapes', () => {
	it('test.validateKey: GET /test', async () => {
		mockFetch(
			ok({
				message: 'The API key is valid for account: admin@example.com',
			}),
		);

		const result = await endpoints.test.validateKey(makeCtx(), {});

		expect(lastCall().url).toBe(`${BASE}/test`);
		expect(lastCall().init.method).toBe('GET');
		expect(result.message).toContain('admin@example.com');
	});

	it('bookings.list: GET /bookings with filters and pagination', async () => {
		mockFetch(ok(listEnvelope(booking)));

		await endpoints.bookings.list(makeCtx(), {
			status: 'scheduled',
			owner: 'USR-FSD423423',
			limit: 5,
			after: 'BKNG-PREV01',
		});

		expect(lastCall().init.method).toBe('GET');
		expect(lastCall().url.startsWith(`${BASE}/bookings?`)).toBe(true);
		expect(queryParam('status')).toBe('scheduled');
		expect(queryParam('owner')).toBe('USR-FSD423423');
		expect(queryParam('limit')).toBe('5');
		expect(queryParam('before')).toBeNull();
	});

	it('bookings.get: GET /bookings/{id} with no query when expand is unset', async () => {
		mockFetch(ok(booking));

		await endpoints.bookings.get(makeCtx(), { id: 'BKNG-J4FR05BKEWEX' });

		expect(lastCall().url).toBe(`${BASE}/bookings/BKNG-J4FR05BKEWEX`);
		expect(lastCall().init.method).toBe('GET');
	});

	it('bookings.get: sends expand comma-encoded in the query', async () => {
		mockFetch(ok(booking));

		await endpoints.bookings.get(makeCtx(), {
			id: 'BKNG-J4FR05BKEWEX',
			expand: 'booking_page,event_type',
		});

		expect(lastCall().url).toBe(
			`${BASE}/bookings/BKNG-J4FR05BKEWEX?expand=booking_page%2Cevent_type`,
		);
	});

	it('bookings.cancel: POST /bookings/{id}/cancel with the reason in the body', async () => {
		mockFetch(ok({ ...booking, status: 'canceled' }));

		await endpoints.bookings.cancel(makeCtx(), {
			id: 'BKNG-J4FR05BKEWEX',
			cancellation_reason: 'Duplicate booking',
			send_cancellation_email: false,
		});

		expect(lastCall().init.method).toBe('POST');
		expect(lastCall().url).toBe(`${BASE}/bookings/BKNG-J4FR05BKEWEX/cancel`);
		expect(sentBody()).toEqual({
			cancellation_reason: 'Duplicate booking',
			send_cancellation_email: false,
		});
	});

	it('bookings.noShow: POST /bookings/{id}/no-show with no body', async () => {
		mockFetch(ok({ ...booking, status: 'no_show' }));

		await endpoints.bookings.noShow(makeCtx(), { id: 'BKNG-J4FR05BKEWEX' });

		expect(lastCall().init.method).toBe('POST');
		expect(lastCall().url).toBe(`${BASE}/bookings/BKNG-J4FR05BKEWEX/no-show`);
		expect(lastCall().init.body).toBeUndefined();
	});

	it('bookings.requestReschedule: POST /bookings/{id}/request-reschedule', async () => {
		mockFetch(ok(booking));

		await endpoints.bookings.requestReschedule(makeCtx(), {
			id: 'BKNG-J4FR05BKEWEX',
			reschedule_reason: 'Out of office',
		});

		expect(lastCall().init.method).toBe('POST');
		expect(lastCall().url).toBe(
			`${BASE}/bookings/BKNG-J4FR05BKEWEX/request-reschedule`,
		);
		expect(sentBody()).toEqual({ reschedule_reason: 'Out of office' });
	});

	it('bookingCalendars.list: GET /booking-calendars with the host filter', async () => {
		mockFetch(ok(listEnvelope(calendar)));

		await endpoints.bookingCalendars.list(makeCtx(), {
			host: 'USR-HYPGJXN3A8',
			limit: 2,
		});

		expect(lastCall().init.method).toBe('GET');
		expect(queryParam('host')).toBe('USR-HYPGJXN3A8');
		expect(queryParam('limit')).toBe('2');
	});

	it('bookingCalendars.get: GET /booking-calendars/{id}', async () => {
		mockFetch(ok(calendar));

		await endpoints.bookingCalendars.get(makeCtx(), { id: 'BKC-LDJ878496X' });

		expect(lastCall().url).toBe(`${BASE}/booking-calendars/BKC-LDJ878496X`);
	});

	it('bookingCalendars.timeSlots: GET /booking-calendars/{id}/time-slots with the range encoded', async () => {
		mockFetch(ok([{ start_time: '2024-12-02T06:30:00Z', locations: [] }]));

		await endpoints.bookingCalendars.timeSlots(makeCtx(), {
			id: 'BKC-LDJ878496X',
			start_time: '2024-12-02T06:30:00Z',
			end_time: '2024-12-06T20:00:00Z',
		});

		expect(lastCall().init.method).toBe('GET');
		expect(lastCall().url).toBe(
			`${BASE}/booking-calendars/BKC-LDJ878496X/time-slots` +
				'?start_time=2024-12-02T06%3A30%3A00Z&end_time=2024-12-06T20%3A00%3A00Z',
		);
	});

	it('bookingCalendars.book: POST /booking-calendars/{id}/schedule with the guest and location', async () => {
		mockFetch(ok({ id: 'BKNG-J4FR05BKEWEX' }));

		await endpoints.bookingCalendars.book(makeCtx(), {
			id: 'BKC-LDJ878496X',
			start_time: '2024-12-02T06:30:00Z',
			guest_time_zone: 'America/New_York',
			booking_form: {
				name: 'Carrie Customer',
				email: 'carrie.customer@gmail.com',
			},
			location: { type: 'physical', value: 'ADD-17SE9FWWOC' },
		});

		expect(lastCall().init.method).toBe('POST');
		expect(lastCall().url).toBe(
			`${BASE}/booking-calendars/BKC-LDJ878496X/schedule`,
		);
		expect(sentBody()).toEqual({
			start_time: '2024-12-02T06:30:00Z',
			guest_time_zone: 'America/New_York',
			booking_form: {
				name: 'Carrie Customer',
				email: 'carrie.customer@gmail.com',
			},
			location: { type: 'physical', value: 'ADD-17SE9FWWOC' },
		});
	});

	it('bookingCalendars.oneTimeLink: POST /booking-calendars/{id}/one-time-links', async () => {
		mockFetch(ok(oneTimeLink));

		await endpoints.bookingCalendars.oneTimeLink(makeCtx(), {
			id: 'BKC-LDJ878496X',
			hide_url_params: true,
			booking_form: { name: 'Carrie Customer' },
		});

		expect(lastCall().init.method).toBe('POST');
		expect(lastCall().url).toBe(
			`${BASE}/booking-calendars/BKC-LDJ878496X/one-time-links`,
		);
		expect(sentBody()).toEqual({
			hide_url_params: true,
			booking_form: { name: 'Carrie Customer' },
		});
	});

	it('bookingPages.list: GET /booking-pages with page filters', async () => {
		mockFetch(ok(listEnvelope(page)));

		await endpoints.bookingPages.list(makeCtx(), {
			master_page: 'MP-73E6RHFU77',
			event_type: 'ET-7I7PKDTFJS',
		});

		expect(lastCall().init.method).toBe('GET');
		expect(queryParam('master_page')).toBe('MP-73E6RHFU77');
		expect(queryParam('event_type')).toBe('ET-7I7PKDTFJS');
	});

	it('bookingPages.get: GET /booking-pages/{id}', async () => {
		mockFetch(ok(page));

		await endpoints.bookingPages.get(makeCtx(), { id: 'BP-3F7JAWT4UA' });

		expect(lastCall().url).toBe(`${BASE}/booking-pages/BP-3F7JAWT4UA`);
	});

	it('eventTypes.list: GET /event-types with limit then after', async () => {
		mockFetch(ok(listEnvelope(eventType)));

		await endpoints.eventTypes.list(makeCtx(), {
			limit: 2,
			after: 'ET-PREV01',
		});

		expect(lastCall().url).toBe(`${BASE}/event-types?limit=2&after=ET-PREV01`);
	});

	it('eventTypes.get: GET /event-types/{id}', async () => {
		mockFetch(ok(eventType));

		await endpoints.eventTypes.get(makeCtx(), { id: 'ET-7I7PKDTFJS' });

		expect(lastCall().url).toBe(`${BASE}/event-types/ET-7I7PKDTFJS`);
	});

	it('masterPages.list: GET /master-pages with no query', async () => {
		mockFetch(ok(listEnvelope(masterPage)));

		await endpoints.masterPages.list(makeCtx(), {});

		expect(lastCall().url).toBe(`${BASE}/master-pages`);
	});

	it('masterPages.get: GET /master-pages/{id}', async () => {
		mockFetch(ok(masterPage));

		await endpoints.masterPages.get(makeCtx(), { id: 'MP-73E6RHFU77' });

		expect(lastCall().url).toBe(`${BASE}/master-pages/MP-73E6RHFU77`);
	});

	it('masterPages.oneTimeLink: POST /master-pages/{id}/one-time-links with no body', async () => {
		mockFetch(ok(oneTimeLink));

		await endpoints.masterPages.oneTimeLink(makeCtx(), {
			id: 'MP-73E6RHFU77',
		});

		// The docs show no request body for the master-page variant.
		expect(lastCall().init.method).toBe('POST');
		expect(lastCall().url).toBe(
			`${BASE}/master-pages/MP-73E6RHFU77/one-time-links`,
		);
		expect(lastCall().init.body).toBeUndefined();
	});

	it('users.list: GET /users with the email filter', async () => {
		mockFetch(ok(listEnvelope(user)));

		await endpoints.users.list(makeCtx(), {
			email: 'AndreaHartie@example.com',
			limit: 1,
		});

		expect(lastCall().init.method).toBe('GET');
		expect(queryParam('email')).toBe('AndreaHartie@example.com');
		expect(queryParam('limit')).toBe('1');
	});

	it('users.create: POST /users with the new user in the body', async () => {
		mockFetch(ok(user));

		await endpoints.users.create(makeCtx(), {
			email: 'carrie.customer@gmail.com',
			first_name: 'Carrie',
			last_name: 'Customer',
			role_name: 'Administrator',
			teams: ['TM-GCJU8DLBTPY1'],
		});

		expect(lastCall().init.method).toBe('POST');
		expect(lastCall().url).toBe(`${BASE}/users`);
		expect(sentBody()).toEqual({
			email: 'carrie.customer@gmail.com',
			first_name: 'Carrie',
			last_name: 'Customer',
			role_name: 'Administrator',
			teams: ['TM-GCJU8DLBTPY1'],
		});
	});

	it('users.get: GET /users/{id}', async () => {
		mockFetch(ok(user));

		await endpoints.users.get(makeCtx(), { id: 'USR-FSD423423' });

		expect(lastCall().url).toBe(`${BASE}/users/USR-FSD423423`);
	});

	it('users.update: PATCH /users/{id} with only the changed fields', async () => {
		mockFetch(ok(user));

		await endpoints.users.update(makeCtx(), {
			id: 'USR-FSD423423',
			first_name: 'Andrea Two',
		});

		expect(lastCall().init.method).toBe('PATCH');
		expect(lastCall().url).toBe(`${BASE}/users/USR-FSD423423`);
		expect(sentBody()).toEqual({ first_name: 'Andrea Two' });
	});

	it('users.remove: DELETE /users/{id} with no body', async () => {
		mockFetch(ok({ id: 'USR-FSD423423', deleted: true }));

		await endpoints.users.remove(makeCtx(), { id: 'USR-FSD423423' });

		expect(lastCall().init.method).toBe('DELETE');
		expect(lastCall().url).toBe(`${BASE}/users/USR-FSD423423`);
		expect(lastCall().init.body).toBeUndefined();
	});

	it('users.getAvailability: GET /users/{id}/scheduling-availability', async () => {
		mockFetch(ok(schedule));

		await endpoints.users.getAvailability(makeCtx(), { id: 'USR-FSD423423' });

		expect(lastCall().url).toBe(
			`${BASE}/users/USR-FSD423423/scheduling-availability`,
		);
	});

	it('users.updateAvailability: PATCH /users/{id}/scheduling-availability with the weekly slots', async () => {
		mockFetch(ok(schedule));

		await endpoints.users.updateAvailability(makeCtx(), {
			id: 'USR-FSD423423',
			weekly: [
				{
					day: 'Monday',
					working_hours: [
						{
							start_time: '09:00',
							end_time: '17:00',
							locations: [{ type: 'online_dynamic_link' }],
						},
					],
				},
			],
		});

		expect(lastCall().init.method).toBe('PATCH');
		expect(lastCall().url).toBe(
			`${BASE}/users/USR-FSD423423/scheduling-availability`,
		);
		expect(sentBody()).toEqual({
			weekly: [
				{
					day: 'Monday',
					working_hours: [
						{
							start_time: '09:00',
							end_time: '17:00',
							locations: [{ type: 'online_dynamic_link' }],
						},
					],
				},
			],
		});
	});

	it('teams.list: GET /teams with the user filter', async () => {
		mockFetch(ok(listEnvelope(team)));

		await endpoints.teams.list(makeCtx(), { user: 'USR-FSD423423' });

		expect(lastCall().init.method).toBe('GET');
		expect(lastCall().url).toBe(`${BASE}/teams?user=USR-FSD423423`);
	});

	it('teams.get: GET /teams/{id}', async () => {
		mockFetch(ok(team));

		await endpoints.teams.get(makeCtx(), { id: 'TM-GCJU8DLBTPY1' });

		expect(lastCall().url).toBe(`${BASE}/teams/TM-GCJU8DLBTPY1`);
	});

	it('contacts.list: GET /contacts with email and date filters', async () => {
		mockFetch(ok(listEnvelope(contact)));

		await endpoints.contacts.list(makeCtx(), {
			email: 'carrie.customer@gmail.com',
			'creation_time.gt': '2026-01-01',
		});

		expect(lastCall().init.method).toBe('GET');
		expect(queryParam('email')).toBe('carrie.customer@gmail.com');
		expect(queryParam('creation_time.gt')).toBe('2026-01-01');
	});

	it('contacts.create: POST /contacts with the contact in the body', async () => {
		mockFetch(ok(contact));

		await endpoints.contacts.create(makeCtx(), {
			first_name: 'Carrie',
			last_name: 'Customer',
			email: 'carrie.customer@gmail.com',
			mobile_phone: '+12025550195',
			has_consent: 'true',
		});

		expect(lastCall().init.method).toBe('POST');
		expect(lastCall().url).toBe(`${BASE}/contacts`);
		// `has_consent` is a string in the create docs and travels unchanged.
		expect(sentBody()).toEqual({
			first_name: 'Carrie',
			last_name: 'Customer',
			email: 'carrie.customer@gmail.com',
			mobile_phone: '+12025550195',
			has_consent: 'true',
		});
	});

	it('contacts.get: GET /contacts/{id}', async () => {
		mockFetch(ok(contact));

		await endpoints.contacts.get(makeCtx(), { id: 'CTC-J4FR05BKEW' });

		expect(lastCall().url).toBe(`${BASE}/contacts/CTC-J4FR05BKEW`);
	});

	it('contacts.remove: DELETE /contacts/{id} with no body', async () => {
		mockFetch(ok({ id: 'CTC-J4FR05BKEW', deleted: true }));

		await endpoints.contacts.remove(makeCtx(), { id: 'CTC-J4FR05BKEW' });

		expect(lastCall().init.method).toBe('DELETE');
		expect(lastCall().url).toBe(`${BASE}/contacts/CTC-J4FR05BKEW`);
		expect(lastCall().init.body).toBeUndefined();
	});

	it('webhooks.create: POST /webhooks with url, name and events', async () => {
		mockFetch(ok(webhook));

		await endpoints.webhooks.create(makeCtx(), {
			url: 'https://mywebsite.com/webhooks/booking',
			name: 'New booking webhook',
			events: ['booking.completed', 'booking.rescheduled'],
		});

		expect(lastCall().init.method).toBe('POST');
		expect(lastCall().url).toBe(`${BASE}/webhooks`);
		expect(sentBody()).toEqual({
			url: 'https://mywebsite.com/webhooks/booking',
			name: 'New booking webhook',
			events: ['booking.completed', 'booking.rescheduled'],
		});
	});

	it('webhooks.list: GET /webhooks with pagination', async () => {
		mockFetch(ok(listEnvelope(webhook)));

		await endpoints.webhooks.list(makeCtx(), { limit: 2 });

		expect(lastCall().init.method).toBe('GET');
		expect(lastCall().url).toBe(`${BASE}/webhooks?limit=2`);
	});

	it('webhooks.get: GET /webhooks/{id}', async () => {
		mockFetch(ok(webhook));

		await endpoints.webhooks.get(makeCtx(), { id: 'WHK-7JD9LBVZTQ' });

		expect(lastCall().url).toBe(`${BASE}/webhooks/WHK-7JD9LBVZTQ`);
	});

	it('webhooks.remove: DELETE /webhooks/{id} with no body', async () => {
		mockFetch(ok({ id: 'WHK-7JD9LBVZTQ', deleted: true }));

		await endpoints.webhooks.remove(makeCtx(), { id: 'WHK-7JD9LBVZTQ' });

		expect(lastCall().init.method).toBe('DELETE');
		expect(lastCall().url).toBe(`${BASE}/webhooks/WHK-7JD9LBVZTQ`);
		expect(lastCall().init.body).toBeUndefined();
	});
	it('bookings.reassign: POST /bookings/{id}/reassign with the new host and location', async () => {
		mockFetch(ok({ ...booking, owner: 'USR-NEW' }));

		await endpoints.bookings.reassign(makeCtx(), {
			id: 'BKNG-J4FR05BKEWEX',
			new_host: 'USR-NEW',
			location: { type: 'virtual', value: 'zoom' },
		});

		expect(lastCall().init.method).toBe('POST');
		expect(lastCall().url).toBe(`${BASE}/bookings/BKNG-J4FR05BKEWEX/reassign`);
		expect(sentBody()).toEqual({
			new_host: 'USR-NEW',
			location: { type: 'virtual', value: 'zoom' },
		});
	});

	it('bookings.reassign: rejects an in-person location override before sending', async () => {
		await expect(
			endpoints.bookings.reassign(makeCtx(), {
				id: 'BKNG-J4FR05BKEWEX',
				new_host: 'USR-NEW',
				location: { type: 'physical', value: 'zoom' } as never,
			}),
		).rejects.toThrow();
		expect(currentFetch()).not.toHaveBeenCalled();
	});

	it('contacts.update: PATCH /contacts/{id} with only the changed fields', async () => {
		mockFetch(ok({ ...contact, status: 'Qualified' }));

		await endpoints.contacts.update(makeCtx(), {
			id: 'CTC-J4FR05BKEW',
			status: 'Qualified',
			employees: 40,
			custom_fields: [{ name: 'budget', value: 5000 }],
		});

		expect(lastCall().init.method).toBe('PATCH');
		expect(lastCall().url).toBe(`${BASE}/contacts/CTC-J4FR05BKEW`);
		expect(sentBody()).toEqual({
			status: 'Qualified',
			employees: 40,
			custom_fields: [{ name: 'budget', value: 5000 }],
		});
	});

	it('contacts.update: refuses an update with no fields before sending', async () => {
		await expect(
			endpoints.contacts.update(makeCtx(), { id: 'CTC-J4FR05BKEW' }),
		).rejects.toThrow('at least one field');
		expect(currentFetch()).not.toHaveBeenCalled();
	});

	it('smsNotifications.list: GET /notifications/sms with filters and the next cursor', async () => {
		mockFetch(
			ok(
				listEnvelope({
					object: 'sms_notification',
					id: 'SMS-1',
					status: 'delivered',
					recipient: { object: 'contact', id: 'CTC-1' },
				}),
			),
		);

		const result = await endpoints.smsNotifications.list(makeCtx(), {
			recipient_type: 'contact',
			'creation_time.gt': '2026-12-01T00:00:00Z',
			expand: 'recipient',
			limit: 20,
		});

		expect(lastCall().init.method).toBe('GET');
		expect(new URL(lastCall().url).pathname).toBe('/v2/notifications/sms');
		expect(queryParam('recipient_type')).toBe('contact');
		expect(queryParam('creation_time.gt')).toBe('2026-12-01T00:00:00Z');
		expect(queryParam('expand')).toBe('recipient');
		expect(queryParam('limit')).toBe('20');
		expect(result.nextPageAfter).toBe('SMS-1');
		expect(result.data[0]?.recipient).toEqual({
			object: 'contact',
			id: 'CTC-1',
		});
	});

	it('bookingCalendars.timeSlots: sends the duration filter', async () => {
		mockFetch(ok([]));

		await endpoints.bookingCalendars.timeSlots(makeCtx(), {
			id: 'BKC-LDJ878496X',
			duration: 45,
		});

		expect(queryParam('duration')).toBe('45');
	});

	it('encodes an ID so it cannot reach another route', async () => {
		mockFetch(ok(booking));

		await endpoints.bookings.get(makeCtx(), { id: '../users?x=1' });

		expect(lastCall().url).toBe(`${BASE}/bookings/..%2Fusers%3Fx%3D1`);
	});

	it.each(['cancel', 'noShow', 'requestReschedule'] as const)(
		'bookings.%s: takes the booking out of the live `{ data }` envelope',
		async (action) => {
			mockFetch(ok({ data: { ...booking, status: 'canceled' } }));

			const result = await endpoints.bookings[action](makeCtx(), {
				id: 'BKNG-J4FR05BKEWEX',
			});

			expect(result.id).toBe('BKNG-J4FR05BKEWEX');
			expect(result.status).toBe('canceled');
		},
	);

	it('webhooks.list: accepts the numeric status the list returns', async () => {
		mockFetch(ok(listEnvelope({ ...webhook, status: 1, secret: 'whsec' })));

		const result = await endpoints.webhooks.list(makeCtx(), {});

		expect(result.data[0]?.status).toBe(1);
	});

	it('bookings.get: accepts expanded reference objects', async () => {
		mockFetch(
			ok({
				...booking,
				owner: { object: 'user', id: 'USR-1', email: 'host@example.com' },
				event_type: { object: 'event_type', id: 'ET-1', name: 'Demo' },
			}),
		);

		const result = await endpoints.bookings.get(makeCtx(), {
			id: 'BKNG-J4FR05BKEWEX',
			expand: 'owner,event_type',
		});

		expect(result.event_type).toMatchObject({ id: 'ET-1' });
		expect(result.owner).toMatchObject({ id: 'USR-1' });
	});
});
