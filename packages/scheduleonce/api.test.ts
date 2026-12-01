/**
 * Live tests against the ScheduleOnce (OnceHub) API. They run only when
 * SCHEDULEONCE_API_KEY is set (CI has none, so they skip). The API is
 * Enterprise-gated and rate limited to 5 requests per second, so the suite
 * is read-only and sequential: one key check and nine list calls.
 */
import {
	BookingCalendars,
	BookingPages,
	Bookings,
	Contacts,
	EventTypes,
	MasterPages,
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

const describeIfKey = process.env.SCHEDULEONCE_API_KEY
	? describe
	: describe.skip;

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
});
