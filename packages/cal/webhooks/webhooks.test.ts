import { createHmac } from 'node:crypto';
import type { RawWebhookRequest, WebhookRequest } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import type { CalContext } from '../index';
import { cal } from '../index';
import { calWebhooksNested } from './index';
import { matchCalTenantWebhook } from './tenant-matcher';
import type { CalWebhookTrigger } from './triggers';
import { calWebhookTriggers } from './triggers';
import type { CalWebhookEvent } from './types';
import { calWebhookSchema, createCalMatch } from './types';

const secret = 'fixture-webhook-secret';
const date = '2026-08-01T10:00:00Z';
const time = '2026-08-02T10:00:00Z';
const endpointGroups = Object.values(calWebhooksNested).flatMap((group) =>
	Object.values(group),
);

function delivery(
	trigger: CalWebhookTrigger,
	version = '2021-10-20',
): Record<string, unknown> {
	if (trigger === 'PING') return { triggerEvent: trigger };
	if (trigger === 'MEETING_STARTED' || trigger === 'MEETING_ENDED') {
		return {
			triggerEvent: trigger,
			createdAt: date,
			uid: 'fixture',
			userId: 15,
			startTime: time,
			status: 'ACCEPTED',
		};
	}
	if (trigger.startsWith('CAL_EVENT_REGISTRATION_')) {
		return {
			triggerEvent: trigger,
			createdAt: date,
			payload: {
				eventId: 'delivery',
				calEvent: { uid: 'event' },
				registration: { uid: 'registration', status: 'CONFIRMED' },
			},
		};
	}
	const payload = trigger.startsWith('BOOKING_')
		? {
				uid: 'fixture',
				startTime: time,
				status: 'ACCEPTED',
				...(version === '2026-07-27' &&
				[
					'BOOKING_CREATED',
					'BOOKING_RESCHEDULED',
					'BOOKING_CANCELLED',
					'BOOKING_SEAT_ACCEPTED',
					'BOOKING_PAID',
				].includes(trigger)
					? {
							attendeeIcsContent: 'BEGIN:VCALENDAR',
							organizerIcsContent: 'BEGIN:VCALENDAR',
						}
					: {}),
			}
		: {};
	return { triggerEvent: trigger, createdAt: date, payload };
}

function signed(payload: Record<string, unknown>, version?: string) {
	const rawBody = JSON.stringify(payload);
	const headers = {
		'x-cal-signature-256': createHmac('sha256', secret)
			.update(rawBody)
			.digest('hex'),
		'x-cal-webhook-version': version,
	};
	return { payload, rawBody, headers };
}

const basicContext = { db: {}, key: secret } as CalContext;

describe.each(['2021-10-20', '2026-07-27'])('webhooks %s', (version) => {
	it.each(calWebhookTriggers)('matches and verifies %s', async (trigger) => {
		const payload = delivery(trigger, version);
		const request = signed(payload, version);
		const raw: RawWebhookRequest = {
			body: request.rawBody,
			headers: request.headers,
		};
		const handlers = endpointGroups.filter((endpoint) => endpoint.match(raw));
		expect(handlers).toHaveLength(1);
		const event = calWebhookSchema(trigger).parse(payload);
		const handler = handlers[0]?.handler as (
			ctx: CalContext,
			request: WebhookRequest<CalWebhookEvent<CalWebhookTrigger>>,
		) => Promise<unknown>;
		await expect(
			handler(basicContext, { ...request, payload: event }),
		).resolves.toMatchObject({ success: true, data: payload });
		await expect(
			handler(basicContext, {
				...request,
				payload: event,
				headers: {
					...request.headers,
					'x-cal-signature-256': 'no-secret-provided',
				},
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	});
});

it('handles invalid JSON in both matchers and resolves a tenant from either envelope', () => {
	const headers = {};
	for (const body of ['{', 'null', null, [], 1]) {
		expect(createCalMatch('BOOKING_CREATED')({ body, headers })).toBe(false);
		expect(matchCalTenantWebhook({ body, headers })).toBeNull();
	}
	expect(
		matchCalTenantWebhook({
			headers,
			body: JSON.stringify({
				triggerEvent: 'BOOKING_CREATED',
				payload: { organizer: { id: 12 }, organizationId: 50 },
			}),
		}),
	).toEqual({ linkType: 'organization_id', externalId: '50' });
	expect(
		matchCalTenantWebhook({
			headers,
			body: {
				triggerEvent: 'DELEGATION_CREDENTIAL_ROTATION_REQUIRED',
				payload: { delegationCredential: { organizationId: 500 } },
			},
		}),
	).toEqual({ linkType: 'organization_id', externalId: '500' });
	expect(
		matchCalTenantWebhook({
			headers,
			body: { triggerEvent: 'MEETING_ENDED', userId: 12, uid: 'booking' },
		}),
	).toEqual({ linkType: 'user_id', externalId: '12' });
});

it('uses the signed bytes to validate the event and rejects mutated bytes', async () => {
	const request = signed(delivery('BOOKING_CREATED'));
	const event = calWebhookSchema('BOOKING_CREATED').parse(request.payload);
	const handler = calWebhooksNested.bookings.bookingCreated.handler;
	await expect(
		handler(basicContext, {
			...request,
			payload: event,
			rawBody: `${request.rawBody} `,
		}),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
	const wrong = signed(delivery('BOOKING_CANCELLED'));
	await expect(
		handler(basicContext, { ...wrong, payload: event }),
	).resolves.toMatchObject({ success: false, statusCode: 400 });
});

it('persists the latest booking event and maps flat times and status', async () => {
	let data: Record<string, unknown> | undefined;
	const upsertByEntityId = jest.fn(
		async (_uid: string, value: Record<string, unknown>) => {
			data = value;
			return { id: 'corsair-row' };
		},
	);
	const ctx = {
		database: {
			db: {
				insertInto: () => ({ values: () => ({ execute: async () => {} }) }),
			},
		},
		db: {
			bookings: {
				findByEntityId: async () => (data ? { id: 'corsair-row', data } : null),
				upsertByEntityId,
			},
		},
		key: secret,
		$getAccountId: async () => 'tenant-cal-account',
	} as unknown as CalContext;
	const newer = signed({
		triggerEvent: 'BOOKING_CANCELLED',
		createdAt: '2026-08-01T12:00:00Z',
		payload: {
			uid: 'fixture',
			status: 'CANCELLED',
			startTime: time,
			endTime: '2026-08-02T11:00:00Z',
			metadata: { source: 'website' },
			attendees: [
				{
					name: 'Guest',
					email: 'guest@example.test',
					timeZone: 'UTC',
					language: { locale: 'en' },
				},
			],
		},
	});
	const older = signed(delivery('BOOKING_CREATED'));
	const handlers = calWebhooksNested.bookings;
	await Promise.all([
		handlers.bookingCancelled.handler(ctx, {
			...newer,
			payload: calWebhookSchema('BOOKING_CANCELLED').parse(newer.payload),
		}),
		handlers.bookingCreated.handler(ctx, {
			...older,
			payload: calWebhookSchema('BOOKING_CREATED').parse(older.payload),
		}),
	]);
	expect(upsertByEntityId).toHaveBeenCalledTimes(1);
	expect(data).toMatchObject({
		uid: 'fixture',
		status: 'cancelled',
		start: time,
		end: '2026-08-02T11:00:00Z',
		webhookUpdatedAt: '2026-08-01T12:00:00Z',
	});
	expect(data).toMatchObject({
		metadata: { source: 'website' },
		attendees: [{ name: 'Guest', email: 'guest@example.test' }],
	});

	const flat = signed({
		...delivery('MEETING_ENDED'),
		uid: 'second',
		endTime: '2026-08-02T11:00:00Z',
	});
	data = undefined;
	await handlers.meetingEnded.handler(ctx, {
		...flat,
		payload: calWebhookSchema('MEETING_ENDED').parse(flat.payload),
	});
	expect(upsertByEntityId).toHaveBeenLastCalledWith(
		'second',
		expect.objectContaining({
			start: time,
			end: '2026-08-02T11:00:00Z',
			status: 'accepted',
		}),
	);
});

describe('published Cal webhook examples', () => {
	const fixtures: {
		trigger: string;
		body: unknown;
	}[] = require('./example-fixtures.json');

	it.each(fixtures)('parses $trigger', ({ trigger, body }) => {
		expect(
			calWebhookSchema(trigger as CalWebhookTrigger).safeParse(body),
		).toMatchObject({ success: true });
	});
});

it('acknowledges a signed booking through the bound webhook without a database', async () => {
	const corsair = createCorsair({ plugins: [cal({ webhookSecret: secret })] });
	const request = signed(delivery('BOOKING_CREATED'));
	const payload = calWebhookSchema('BOOKING_CREATED').parse(request.payload);
	await expect(
		corsair.cal.webhooks.bookings.bookingCreated.handler({
			...request,
			payload,
		}),
	).resolves.toMatchObject({ success: true, data: payload });
});

it('passes a signed delivery on when its payload has a new shape', async () => {
	const request = signed({
		triggerEvent: 'BOOKING_CREATED',
		createdAt: date,
		payload: { uid: 5, title: ['new shape'] },
	});
	const payload =
		request.payload as unknown as CalWebhookEvent<'BOOKING_CREATED'>;
	await expect(
		calWebhooksNested.bookings.bookingCreated.handler(basicContext, {
			...request,
			payload,
		}),
	).resolves.toMatchObject({ success: true, data: request.payload });
});

it('accepts a delivery the Hub verified, which carries no secret', async () => {
	const request = signed(delivery('BOOKING_CREATED'));
	const payload = calWebhookSchema('BOOKING_CREATED').parse(request.payload);
	const handler = calWebhooksNested.bookings.bookingCreated.handler;
	const ctx = { db: {} } as CalContext;
	await expect(
		handler(ctx, { ...request, payload, headers: {}, hubVerified: true }),
	).resolves.toMatchObject({ success: true });
	await expect(
		handler(ctx, { ...request, payload, headers: {} }),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});

it('delivers the event when the booking cache fails', async () => {
	const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
	const ctx = {
		database: {
			db: {
				insertInto: () => ({ values: () => ({ execute: async () => {} }) }),
			},
		},
		db: {
			bookings: {
				findByEntityId: async () => null,
				upsertByEntityId: async () => {
					throw new Error('guest@example.test could not be stored');
				},
			},
		},
		key: secret,
		$getAccountId: async () => 'account',
	} as unknown as CalContext;
	const request = signed(delivery('BOOKING_CREATED'));
	await expect(
		calWebhooksNested.bookings.bookingCreated.handler(ctx, {
			...request,
			payload: calWebhookSchema('BOOKING_CREATED').parse(request.payload),
		}),
	).resolves.toMatchObject({ success: true, data: request.payload });
	expect(warn.mock.calls.flat().join()).not.toContain('guest@example.test');
	warn.mockRestore();
});

it('logs the trigger without attendee details', async () => {
	const values = jest.fn((_row: { event_type: string; payload: unknown }) => ({
		execute: async () => undefined,
	}));
	const ctx = {
		database: { db: { insertInto: () => ({ values }) } },
		db: {},
		key: secret,
		$getAccountId: async () => 'account',
	} as unknown as CalContext;
	const request = signed({
		...delivery('BOOKING_NO_SHOW_UPDATED'),
		payload: { uid: 'fixture', attendees: [{ email: 'guest@example.test' }] },
	});
	await calWebhooksNested.bookings.bookingNoShowUpdated.handler(ctx, {
		...request,
		payload: calWebhookSchema('BOOKING_NO_SHOW_UPDATED').parse(request.payload),
	});
	expect(values).toHaveBeenCalledWith(
		expect.objectContaining({
			event_type: 'cal.webhook.bookingNoShowUpdated',
			payload: { triggerEvent: 'BOOKING_NO_SHOW_UPDATED' },
		}),
	);
});

describe('bookings that Cal reports out of order', () => {
	function store() {
		const rows = new Map<string, Record<string, unknown>>();
		const failOn = new Set<string>();
		const ctx = {
			database: {
				db: {
					insertInto: () => ({ values: () => ({ execute: async () => {} }) }),
				},
			},
			db: {
				bookings: {
					findByEntityId: async (uid: string) =>
						rows.has(uid) ? { id: uid, data: rows.get(uid) } : null,
					upsertByEntityId: async (
						uid: string,
						value: Record<string, unknown>,
					) => {
						if (failOn.has(uid)) throw new Error('not stored');
						rows.set(uid, value);
						return { id: uid };
					},
				},
			},
			key: secret,
			$getAccountId: async () => 'account',
		} as unknown as CalContext;
		const deliver = async (
			trigger: CalWebhookTrigger,
			createdAt: string,
			payload: Record<string, unknown>,
		) => {
			const request = signed({ triggerEvent: trigger, createdAt, payload });
			const [handler] = endpointGroups.filter((endpoint) =>
				endpoint.match({ body: request.rawBody, headers: request.headers }),
			);
			await (
				handler?.handler as (
					ctx: CalContext,
					request: WebhookRequest<unknown>,
				) => Promise<unknown>
			)(ctx, request);
		};
		return { rows, deliver, failOn };
	}

	it('keeps a rejection that was stamped before the request', async () => {
		const { rows, deliver } = store();
		await deliver('BOOKING_REJECTED', '2026-08-01T10:00:00Z', {
			uid: 'a',
			status: 'REJECTED',
		});
		await deliver('BOOKING_REQUESTED', '2026-08-01T10:00:01Z', {
			uid: 'a',
			status: 'PENDING',
			title: 'Intro',
		});
		expect(rows.get('a')).toMatchObject({ status: 'rejected', title: 'Intro' });
	});

	it('applies a cancellation that arrives late', async () => {
		const { rows, deliver } = store();
		await deliver('BOOKING_CREATED', '2026-08-01T10:00:05Z', {
			uid: 'a',
			status: 'ACCEPTED',
			title: 'Intro',
		});
		await deliver('BOOKING_CANCELLED', '2026-08-01T10:00:00Z', {
			uid: 'a',
			status: 'CANCELLED',
		});
		expect(rows.get('a')).toMatchObject({
			status: 'cancelled',
			title: 'Intro',
		});
	});

	it('closes the booking a reschedule replaced', async () => {
		const { rows, deliver } = store();
		await deliver('BOOKING_CREATED', '2026-08-01T10:00:00Z', {
			uid: 'old',
			status: 'ACCEPTED',
			title: 'Intro',
		});
		await deliver('BOOKING_RESCHEDULED', '2026-08-01T11:00:00Z', {
			uid: 'new',
			status: 'ACCEPTED',
			rescheduleUid: 'old',
			rescheduleStartTime: time,
		});
		expect(rows.get('old')).toMatchObject({
			status: 'cancelled',
			title: 'Intro',
			rescheduledToUid: 'new',
		});
		expect(rows.get('new')).toMatchObject({
			status: 'accepted',
			rescheduledFromUid: 'old',
		});
	});

	it.each([
		['old', 'the replaced booking'],
		['new', 'the replacement'],
	])('keeps the reschedule link when %s was updated later', async (uid) => {
		const { rows, deliver } = store();
		await deliver('BOOKING_TITLE_UPDATED', '2026-08-01T12:00:00Z', {
			uid,
			status: 'ACCEPTED',
			title: 'Later title',
		});
		await deliver('BOOKING_RESCHEDULED', '2026-08-01T11:00:00Z', {
			uid: 'new',
			status: 'ACCEPTED',
			title: 'Earlier title',
			rescheduleUid: 'old',
		});
		expect(rows.get('old')).toMatchObject({
			status: 'cancelled',
			rescheduledToUid: 'new',
		});
		expect(rows.get('new')).toMatchObject({
			status: 'accepted',
			rescheduledFromUid: 'old',
		});
		expect(rows.get(uid)).toMatchObject({ title: 'Later title' });
	});

	const ana = { name: 'Ana', email: 'ana@example.test' };
	const ben = { name: 'Ben', email: 'ben@example.test' };

	it('marks one attendee as a no-show by email', async () => {
		const { rows, deliver } = store();
		await deliver('BOOKING_CREATED', '2026-08-01T10:00:00Z', {
			uid: 'a',
			attendees: [ana, ben],
		});
		await deliver('BOOKING_NO_SHOW_UPDATED', '2026-08-01T11:00:00Z', {
			bookingUid: 'a',
			attendees: [{ email: 'BEN@example.test', noShow: true }],
		});
		expect(rows.get('a')?.attendees).toEqual([
			ana,
			expect.objectContaining({ name: 'Ben', noShow: true, absent: true }),
		]);
		await deliver('BOOKING_NO_SHOW_UPDATED', '2026-08-01T11:00:00Z', {
			bookingUid: 'unknown',
			attendees: [{ email: ben.email, noShow: true }],
		});
		expect(rows.get('unknown')?.attendees).toBeUndefined();
	});

	it('adds and removes one seat without touching the others', async () => {
		const { rows, deliver } = store();
		await deliver('BOOKING_CREATED', '2026-08-01T10:00:00Z', {
			uid: 'a',
			status: 'ACCEPTED',
			seatsPerTimeSlot: 5,
			attendees: [ana],
		});
		await deliver('BOOKING_SEAT_ACCEPTED', '2026-08-01T11:00:00Z', {
			uid: 'a',
			status: 'ACCEPTED',
			attendeeSeatId: 'seat-2',
			attendees: [ben],
		});
		expect(rows.get('a')?.attendees).toEqual([ana, ben]);
		await deliver('BOOKING_CANCELLED', '2026-08-01T12:00:00Z', {
			uid: 'a',
			status: 'CANCELLED',
			attendeeSeatId: 'seat-1',
			attendees: [ana],
		});
		expect(rows.get('a')).toMatchObject({
			status: 'accepted',
			attendees: [ben],
		});
	});

	it('orders seat changes by seat rather than by booking', async () => {
		const { rows, deliver } = store();
		const seat = (
			trigger: CalWebhookTrigger,
			minute: number,
			attendee: typeof ana,
		) =>
			deliver(trigger, `2026-08-01T11:0${minute}:00Z`, {
				uid: 'a',
				status: trigger === 'BOOKING_CANCELLED' ? 'CANCELLED' : 'ACCEPTED',
				attendeeSeatId: attendee.name,
				attendees: [attendee],
			});
		await deliver('BOOKING_TITLE_UPDATED', '2026-08-01T12:00:00Z', {
			uid: 'a',
			status: 'ACCEPTED',
			title: 'Later title',
		});
		await seat('BOOKING_SEAT_ACCEPTED', 2, ben);
		await seat('BOOKING_SEAT_ACCEPTED', 1, ana);
		expect(rows.get('a')?.attendees).toEqual([ben, ana]);
		await seat('BOOKING_CANCELLED', 4, ana);
		await seat('BOOKING_SEAT_ACCEPTED', 3, ana);
		expect(rows.get('a')).toMatchObject({
			title: 'Later title',
			status: 'accepted',
			attendees: [ben],
		});
	});

	it('keeps a full attendee list over an older seat change', async () => {
		const { rows, deliver } = store();
		await deliver('BOOKING_LOCATION_UPDATED', '2026-08-01T12:00:00Z', {
			uid: 'a',
			attendees: [ana, ben],
		});
		await deliver('BOOKING_CANCELLED', '2026-08-01T11:00:00Z', {
			uid: 'a',
			attendeeSeatId: 'seat-1',
			attendees: [ana],
		});
		expect(rows.get('a')?.attendees).toEqual([ana, ben]);
	});

	it('stores the other bookings of an event when one fails', async () => {
		const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
		const { rows, deliver, failOn } = store();
		failOn.add('old');
		await deliver('BOOKING_RESCHEDULED', '2026-08-01T11:00:00Z', {
			uid: 'new',
			status: 'ACCEPTED',
			rescheduleUid: 'old',
		});
		expect(rows.has('new')).toBe(true);
		expect(warn).toHaveBeenLastCalledWith(
			'Cal could not store 1 of 2 bookings from a webhook',
		);
		failOn.add('second');
		await deliver('SEQUENCE_BOOKING_CREATED', '2026-08-01T11:00:00Z', {
			segments: ['first', 'second', 'third'].map((uid) => ({
				uid,
				status: 'ACCEPTED',
			})),
		});
		expect([...rows.keys()]).toEqual(['new', 'first', 'third']);
		expect(warn).toHaveBeenCalledTimes(2);
		warn.mockRestore();
	});
});
