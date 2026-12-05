import { request } from 'corsair/http';
import { listOutgoingCommunications } from './endpoints/activity-log';
import { updateAvailability } from './endpoints/event-types';
import { create as createInvitee } from './endpoints/invitees';
import { deleteData as deleteEventData } from './endpoints/scheduled-events';
import { CalendlyEndpointInputSchemas } from './endpoints/types';
import { listMeetingLocations } from './endpoints/users';
import { create as createWebhookSubscription } from './endpoints/webhook-subscriptions';

// Paths and bodies checked against Calendly's OpenAPI document
// (developer.calendly.com/api-docs, exported 2026-12-05).

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = request as jest.MockedFunction<typeof request>;

// Event logging has no database here; it catches that and only warns.
const ctx = {
	key: 'token',
	db: {},
	$getAccountId: async () => {
		throw new Error('no account in tests');
	},
} as never;

function sent() {
	expect(mockRequest).toHaveBeenCalledTimes(1);
	return mockRequest.mock.calls[0]![1];
}

beforeEach(() => {
	mockRequest.mockReset();
	jest.spyOn(console, 'warn').mockImplementation(() => {});
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('invitees.create', () => {
	it('books through POST /invitees with the event type, slot and invitee', async () => {
		const input = CalendlyEndpointInputSchemas.inviteesCreate.parse({
			event_type: 'https://api.calendly.com/event_types/ET1',
			start_time: '2026-12-10T15:00:00Z',
			invitee: { email: 'ada@example.com', timezone: 'UTC', name: 'Ada' },
			event_guests: ['guest@example.com'],
		});
		mockRequest.mockResolvedValue({
			resource: {
				uri: 'https://api.calendly.com/scheduled_events/E1/invitees/I1',
			},
		});

		await createInvitee(ctx, input);

		expect(sent()).toMatchObject({
			method: 'POST',
			url: 'invitees',
			body: input,
		});
	});

	it('accepts null tracking values, as Calendly does', () => {
		expect(
			CalendlyEndpointInputSchemas.inviteesCreate.safeParse({
				event_type: 'https://api.calendly.com/event_types/ET1',
				start_time: '2026-12-10T15:00:00Z',
				invitee: { email: 'ada@example.com', timezone: 'UTC' },
				tracking: { utm_source: null, utm_campaign: 'launch' },
			}).success,
		).toBe(true);
	});

	it('refuses the old shape that had no slot or invitee', () => {
		expect(
			CalendlyEndpointInputSchemas.inviteesCreate.safeParse({
				event_type_uuid: 'ET1',
				email: 'ada@example.com',
			}).success,
		).toBe(false);
	});
});

describe('eventTypes.updateAvailability', () => {
	const rules = [
		{
			type: 'wday' as const,
			wday: 'monday' as const,
			intervals: [{ from: '09:00', to: '17:00' }],
		},
	];

	it('PATCHes /event_type_availability_schedules for the event type URI', async () => {
		mockRequest.mockResolvedValue({ resource: {} });

		await updateAvailability(ctx, {
			uuid: 'ET1',
			rules,
			timezone: 'America/New_York',
		});

		expect(sent()).toMatchObject({
			method: 'PATCH',
			url: `event_type_availability_schedules?event_type=${encodeURIComponent(
				'https://api.calendly.com/event_types/ET1',
			)}`,
			body: {
				availability_rule: { rules, timezone: 'America/New_York' },
			},
		});
	});

	it('takes a full event type URI as the uuid', async () => {
		mockRequest.mockResolvedValue({ resource: {} });
		const uri = 'https://api.calendly.com/event_types/ET2';

		await updateAvailability(ctx, {
			uuid: uri,
			user_availability_schedule:
				'https://api.calendly.com/user_availability_schedules/S1',
			availability_setting: 'host',
		});

		expect(sent()).toMatchObject({
			url: `event_type_availability_schedules?event_type=${encodeURIComponent(uri)}`,
			body: {
				availability_rule: {
					user_availability_schedule:
						'https://api.calendly.com/user_availability_schedules/S1',
				},
				availability_setting: 'host',
			},
		});
	});
});

describe('eventTypes.updateAvailability modes', () => {
	it('refuses a named schedule together with custom hours', async () => {
		await expect(
			updateAvailability(ctx, {
				uuid: 'ET1',
				timezone: 'UTC',
				user_availability_schedule:
					'https://api.calendly.com/user_availability_schedules/S1',
			}),
		).rejects.toThrow(/not both/);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('refuses a request with neither mode', async () => {
		await expect(updateAvailability(ctx, { uuid: 'ET1' })).rejects.toThrow(
			/user_availability_schedule, or rules/,
		);
		expect(mockRequest).not.toHaveBeenCalled();
	});
});

describe('users.listMeetingLocations', () => {
	it('reads GET /locations for the user', async () => {
		mockRequest.mockResolvedValue({ collection: [] });
		const user = 'https://api.calendly.com/users/U1';

		await listMeetingLocations(ctx, { user });

		expect(sent()).toMatchObject({
			method: 'GET',
			url: 'locations',
			query: { user },
		});
	});
});

describe('scheduledEvents.deleteData', () => {
	it('POSTs the time range to /data_compliance/deletion/events', async () => {
		mockRequest.mockResolvedValue(undefined);
		const range = {
			start_time: '2020-01-01T00:00:00Z',
			end_time: '2020-01-02T00:00:00Z',
		};

		await deleteEventData(ctx, range);

		expect(sent()).toMatchObject({
			method: 'POST',
			url: 'data_compliance/deletion/events',
			body: range,
		});
	});
});

describe('activityLog.listOutgoingCommunications', () => {
	it('reads GET /outgoing_communications with its filters', async () => {
		mockRequest.mockResolvedValue({ collection: [], pagination: {} });
		const query = {
			organization: 'https://api.calendly.com/organizations/O1',
			count: 10,
			min_created_at: '2026-12-01T00:00:00Z',
		};

		await listOutgoingCommunications(ctx, query);

		expect(sent()).toMatchObject({
			method: 'GET',
			url: 'outgoing_communications',
			query,
		});
	});
});

describe('webhookSubscriptions.create', () => {
	const base = {
		url: 'https://example.com/hook',
		events: ['invitee.created'],
		organization: 'https://api.calendly.com/organizations/O1',
		scope: 'organization',
	};

	beforeEach(() => {
		mockRequest.mockResolvedValue({ resource: { uri: 'x/W1' } });
	});

	it('sends signing_key, the field Calendly reads', async () => {
		await createWebhookSubscription(ctx, { ...base, signing_key: 'k1' });
		expect(sent()).toMatchObject({
			method: 'POST',
			url: 'webhook_subscriptions',
			body: { ...base, signing_key: 'k1' },
		});
	});

	it('sends the old signature_secret as signing_key', async () => {
		await createWebhookSubscription(ctx, { ...base, signature_secret: 'k2' });
		const body = sent().body as Record<string, unknown>;
		expect(body.signing_key).toBe('k2');
		expect(body).not.toHaveProperty('signature_secret');
	});

	it('falls back to signature_secret when signing_key is empty', async () => {
		await createWebhookSubscription(ctx, {
			...base,
			signing_key: '',
			signature_secret: 'k3',
		});
		expect((sent().body as Record<string, unknown>).signing_key).toBe('k3');
	});

	it('sends no key when none is given', async () => {
		await createWebhookSubscription(ctx, base);
		expect(sent().body).toEqual(base);
	});
});
