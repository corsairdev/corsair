/**
 * Live tests against the ScheduleOnce (OnceHub) API. They run only when
 * SCHEDULEONCE_API_KEY is set (CI has none, so they skip). The API needs an
 * Enterprise plan or a trial and allows 5 requests per second, so the suite
 * runs sequentially: reads, then a contact and a webhook it creates and
 * deletes. Bookings are not made here, because booking emails the guest.
 */
import {
	BookingCalendars,
	BookingPages,
	Bookings,
	Contacts,
	EventTypes,
	MasterPages,
	SmsNotifications,
	Teams,
	Test,
	Users,
	Webhooks,
} from './endpoints';
import { ScheduleonceEndpointOutputSchemas as Outputs } from './endpoints/types';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const hasKey = Boolean(process.env.SCHEDULEONCE_API_KEY);
const describeIfKey = hasKey ? describe : describe.skip;
if (!hasKey) {
	console.warn(
		'scheduleonce api.test.ts: SCHEDULEONCE_API_KEY is not set, skipping the live suite',
	);
}

const ctx = {
	key: process.env.SCHEDULEONCE_API_KEY ?? '',
} as unknown as Parameters<typeof Test.validateKey>[0]; // unknown: only ctx.key is read; the runtime provides the rest.

// Every list response is re-parsed through its output schema, then checked
// for the envelope shape; item IDs are checked only when the account has any.
function expectListEnvelope<T extends { id?: string | null }>(
	parsed: { object: string; data: T[] },
	idPrefix: RegExp,
) {
	expect(parsed.object).toBe('list');
	expect(Array.isArray(parsed.data)).toBe(true);
	for (const item of parsed.data) {
		if (item.id) {
			expect(item.id).toMatch(idPrefix);
		}
	}
}

describeIfKey('scheduleonce live API', () => {
	it('test.validateKey confirms the key works', async () => {
		const raw = await Test.validateKey(ctx, {});
		const parsed = Outputs.testValidateKey.parse(raw);
		expect(parsed.message.length).toBeGreaterThan(0);
	});

	it('bookings.list returns bookings', async () => {
		const raw = await Bookings.list(ctx, { limit: 2 });
		expectListEnvelope(Outputs.bookingsList.parse(raw), /^BKNG-/);
	});

	it('users.list returns users', async () => {
		const raw = await Users.list(ctx, { limit: 2 });
		expectListEnvelope(Outputs.usersList.parse(raw), /^USR-/);
	});

	it('teams.list returns teams', async () => {
		const raw = await Teams.list(ctx, { limit: 2 });
		expectListEnvelope(Outputs.teamsList.parse(raw), /^TM-/);
	});

	it('contacts.list returns contacts', async () => {
		const raw = await Contacts.list(ctx, { limit: 2 });
		expectListEnvelope(Outputs.contactsList.parse(raw), /^CTC-/);
	});

	it('bookingPages.list returns booking pages', async () => {
		const raw = await BookingPages.list(ctx, { limit: 2 });
		expectListEnvelope(Outputs.bookingPagesList.parse(raw), /^BP-/);
	});

	it('bookingCalendars.list returns booking calendars', async () => {
		const raw = await BookingCalendars.list(ctx, { limit: 2 });
		expectListEnvelope(Outputs.bookingCalendarsList.parse(raw), /^BKC-/);
	});

	it('eventTypes.list returns event types', async () => {
		const raw = await EventTypes.list(ctx, { limit: 2 });
		expectListEnvelope(Outputs.eventTypesList.parse(raw), /^ET-/);
	});

	it('masterPages.list returns master pages', async () => {
		const raw = await MasterPages.list(ctx, { limit: 2 });
		expectListEnvelope(Outputs.masterPagesList.parse(raw), /^MP-/);
	});

	it('webhooks.list returns webhooks', async () => {
		const raw = await Webhooks.list(ctx, { limit: 2 });
		expectListEnvelope(Outputs.webhooksList.parse(raw), /^WHK-/);
	});

	it('smsNotifications.list returns SMS notifications', async () => {
		const raw = await SmsNotifications.list(ctx, { limit: 2 });
		expectListEnvelope(Outputs.smsNotificationsList.parse(raw), /./);
	});

	it('users.getAvailability and bookingCalendars.timeSlots read schedules', async () => {
		const users = await Users.list(ctx, { limit: 1 });
		const userId = users.data[0]?.id;
		if (!userId) return;
		const schedule = await Users.getAvailability(ctx, { id: userId });
		expect(schedule.weekly?.length).toBe(7);

		const calendars = await BookingCalendars.list(ctx, { limit: 1 });
		const calendarId = calendars.data[0]?.id;
		if (!calendarId) return;
		const slots = await BookingCalendars.timeSlots(ctx, { id: calendarId });
		expect(Array.isArray(slots)).toBe(true);
	});

	it('contacts: create, update, get, delete', async () => {
		const created = await Contacts.create(ctx, {
			first_name: 'Corsair',
			last_name: 'Live Test',
			email: `corsair-live-${Date.now()}@example.com`,
			status: 'Qualified',
		});
		// Cleanup first: a failed check below must not leave the contact behind.
		const id = created.id ?? '';
		try {
			expect(id).toMatch(/^CTC-/);
			const updated = await Contacts.update(ctx, {
				id,
				company: 'Corsair Test Co',
				status: 'Disqualified',
			});
			expect(updated.company).toBe('Corsair Test Co');
			expect(updated.status).toBe('Disqualified');
			const fetched = await Contacts.get(ctx, { id });
			expect(fetched.id).toBe(id);
		} finally {
			if (id) {
				const removed = await Contacts.remove(ctx, { id });
				expect(removed.deleted).toBe(true);
			}
		}
	});

	it('webhooks: create returns the signing secret, then delete', async () => {
		const created = await Webhooks.create(ctx, {
			url: 'https://example.com/corsair-scheduleonce-live-test',
			name: `corsair-live-${Date.now()}`,
			events: ['booking.scheduled'],
		});
		// Cleanup first: a failed check below must not leave an active
		// subscription in the account.
		const id = created.id ?? '';
		try {
			expect(id).toMatch(/^WHK-/);
			expect(created.secret?.length).toBeGreaterThan(0);
			// List reports `status` as a number and get as a boolean.
			const listed = await Webhooks.list(ctx, { limit: 100 });
			expect(listed.data.some((hook) => hook.id === id)).toBe(true);
			const fetched = await Webhooks.get(ctx, { id });
			expect(fetched.id).toBe(id);
		} finally {
			if (id) {
				const removed = await Webhooks.remove(ctx, { id });
				expect(removed.deleted).toBe(true);
			}
		}
	});
});
