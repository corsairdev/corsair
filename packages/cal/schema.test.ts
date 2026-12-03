import { calEndpointSchemas } from './endpoints/catalog';
import type { CalContext } from './index';
import { persistCalResponse } from './persist';

it('enforces documented enums and keeps descriptions visible', () => {
	const schema = calEndpointSchemas['bookings.list'].input;
	expect(
		schema.safeParse({ status: 'cancelled', sortUpdatedAt: 'desc', teamId: 5 })
			.success,
	).toBe(true);
	expect(schema.safeParse({ status: 'unknown' }).success).toBe(false);
	expect(schema.safeParse({ 'cal-api-version': '2024-08-13' }).success).toBe(
		false,
	);
	expect(schema.safeParse({ take: 5, cursor: 'later' }).success).toBe(false);
	const document = JSON.stringify(schema.toJSONSchema());
	expect(document).toContain('Filter bookings by a single status');
	expect(document).toContain('sortUpdatedAt');
});

it('retains extra fields and accepts null and empty arrays on output', () => {
	const result = {
		status: 'success',
		data: [
			{ id: 1, uid: 'fixture', hosts: null, guests: [], newField: 'extra' },
		],
		pagination: null,
	};
	const schema = calEndpointSchemas['bookings.list'].output;
	expect(schema.parse(result)).toEqual(result);
	expect(schema.safeParse({ status: 'success', data: [] }).success).toBe(true);
	expect(schema.safeParse({ status: 'success', data: 1 }).success).toBe(false);
});

it('updates and deletes cached records using only explicit storage fields', async () => {
	const upsertByEntityId = jest.fn();
	const deleteByEntityId = jest.fn();
	const search = jest.fn().mockResolvedValue([{ entity_id: 'wh2' }]);
	const ctx = {
		database: {
			db: {
				insertInto: () => ({ values: () => ({ execute: async () => {} }) }),
			},
		},
		db: {
			webhooks: {
				upsertByEntityId,
				deleteByEntityId,
				search,
				findByEntityId: jest.fn().mockResolvedValue(null),
			},
			contacts: {
				upsertByEntityId,
				deleteByEntityId,
				findByEntityId: jest.fn().mockResolvedValue(null),
			},
		},
	} as unknown as CalContext;
	await persistCalResponse(
		ctx,
		'eventTypeWebhooks.list',
		{ eventTypeId: 4 },
		{
			status: 'success',
			data: [
				{
					id: 'wh2',
					active: true,
					subscriberUrl: 'https://example.test/callback',
					secret: 'fixture-secret',
					customHeaders: [{ name: 'Authorization', value: 'sensitive' }],
					verificationCode: '123456',
				},
			],
		},
	);
	expect(upsertByEntityId).toHaveBeenCalledWith('wh2', {
		id: 'wh2',
		active: true,
		subscriberUrl: 'https://example.test/callback',
		eventTypeScope: '4',
	});
	await persistCalResponse(
		ctx,
		'eventTypeWebhooks.deleteAll',
		{ eventTypeId: 4 },
		undefined,
	);
	expect(search).toHaveBeenCalledWith({ data: { eventTypeScope: '4' } });
	expect(deleteByEntityId).toHaveBeenCalledWith('wh2');
	await persistCalResponse(
		ctx,
		'contacts.create',
		{},
		{
			status: 'success',
			data: { id: 'contact', email: 'person@example.test' },
		},
	);
	await persistCalResponse(
		ctx,
		'contacts.delete',
		{ id: 'contact' },
		{ status: 'success' },
	);
	expect(upsertByEntityId).toHaveBeenCalledWith('contact', {
		id: 'contact',
		email: 'person@example.test',
	});
	expect(deleteByEntityId).toHaveBeenCalledWith('contact');
});

describe('inputs that Cal documents outside its schema types', () => {
	const accepts = (id: keyof typeof calEndpointSchemas, input: unknown) =>
		calEndpointSchemas[id].input.safeParse(input).success;

	it('takes null to clear a setting', () => {
		expect(
			accepts('eventTypes.update', { eventTypeId: 1, weekStart: null }),
		).toBe(true);
		expect(
			accepts('eventTypes.update', { eventTypeId: 1, weekStart: 'Someday' }),
		).toBe(false);
		expect(accepts('teams.update', { teamId: 1, metadata: null })).toBe(true);
	});

	it('ties a booking window value to its type', () => {
		const window = (bookingWindow: unknown) =>
			accepts('eventTypes.update', { eventTypeId: 1, bookingWindow });
		expect(window({ type: 'calendarDays', value: 5, rolling: true })).toBe(
			true,
		);
		expect(window({ type: 'range', value: ['2030-09-05', '2030-09-09'] })).toBe(
			true,
		);
		expect(window({ type: 'range', value: 5 })).toBe(false);
		expect(window({ type: 'calendarDays', value: ['2030-09-05'] })).toBe(false);
	});

	it('needs a start unless the booking is instant', () => {
		const attendee = {
			name: 'Guest',
			email: 'guest@example.test',
			timeZone: 'UTC',
		};
		const create = (input: object) =>
			accepts('bookings.create', { attendee, eventTypeId: 1, ...input });
		expect(create({ instant: true })).toBe(true);
		expect(create({ instant: false })).toBe(false);
		expect(create({ instant: false, start: '2030-09-05T10:00:00Z' })).toBe(
			true,
		);
	});

	it('identifies each patched booking field by slug', () => {
		const patch = (field: object) =>
			accepts('eventTypes.updateBookingFields', {
				eventTypeId: 1,
				bookingFields: [field],
			});
		expect(patch({ slug: 'location', label: 'Office' })).toBe(true);
		expect(patch({ slug: 'company', showWhen: null })).toBe(true);
		expect(patch({ slug: 'choices', options: ['Sales'] })).toBe(true);
		expect(patch({ label: 'Office' })).toBe(false);
		expect(patch({ slug: 'notes' })).toBe(false);
		expect(patch({ slug: 'name', field: 'name' })).toBe(false);
		expect(patch({ slug: 'choices', options: 42 })).toBe(false);
	});

	it('refuses named hosts on instant and recurring bookings', () => {
		const create = (input: object) =>
			accepts('bookings.create', {
				attendee: { name: 'Guest', timeZone: 'UTC' },
				eventTypeId: 1,
				hostUsernames: ['alice'],
				...input,
			});
		const start = '2030-09-05T10:00:00Z';
		expect(create({ start })).toBe(true);
		expect(create({ start, recurrenceCount: 3 })).toBe(false);
		expect(create({ instant: true })).toBe(false);
		expect(create({ instant: true, hostUsernames: undefined })).toBe(true);
	});

	it('needs a calendar for busy times', () => {
		const busy = (input: object) =>
			accepts('calendars.listBusyTimes', {
				dateFrom: '2030-09-05',
				dateTo: '2030-09-06',
				...input,
			});
		expect(busy({ calendar: ['1,guest@example.test'] })).toBe(true);
		expect(busy({ calendar: [] })).toBe(false);
		expect(busy({})).toBe(false);
	});

	it('takes the ids that Cal returns', () => {
		expect(accepts('webhooks.get', { webhookId: 'a-uuid' })).toBe(true);
		expect(accepts('webhooks.get', { webhookId: 12 })).toBe(true);
		expect(
			accepts('orgTeamWorkflows.updateForRoutingForms', {
				orgId: 1,
				teamId: 2,
				workflowId: 3,
				activation: {
					isActiveOnAllRoutingForms: false,
					activeOnRoutingFormIds: ['5cacdec7-1234-6e1b-78d9-7bcda8a1b332'],
				},
			}),
		).toBe(true);
		for (const id of ['0bce7b70-d7f0-4e5f-bcce-2f41b6fd5116', 42]) {
			expect(
				accepts('teamBookingLimitPools.update', {
					teamId: 1,
					poolId: 'pool',
					eventTypeIds: [id],
				}),
			).toBe(true);
		}
	});
});

it('stores a workflow under its trigger type', async () => {
	const upsertByEntityId = jest.fn();
	const ctx = {
		database: {},
		db: {
			workflows: { upsertByEntityId, findByEntityId: async () => null },
		},
	} as unknown as CalContext;
	await persistCalResponse(
		ctx,
		'workflows.get',
		{},
		{
			data: { id: 5, name: 'Reminder', trigger: { type: 'beforeEvent' } },
		},
	);
	expect(upsertByEntityId).toHaveBeenCalledWith(
		'5',
		expect.objectContaining({ name: 'Reminder', trigger: 'beforeEvent' }),
	);
});
