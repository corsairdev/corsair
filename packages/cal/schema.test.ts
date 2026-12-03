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
