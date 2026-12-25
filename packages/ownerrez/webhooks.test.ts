import { createCorsair, processWebhook } from 'corsair';
import { ownerrez } from './index';

const secret = 'a long: random password';
const plugin = ownerrez({ webhookSecret: secret });
const contract = plugin.webhookContract!;
// The example of the reference: https://api.ownerrez.com/help/guides/api-webhooks
const documented = {
	id: '3f6e2a8c-1b7d-4c55-9e0a-6d2f8b1c4a70',
	user_id: 56789,
	action: 'entity_update',
	entity_type: 'property',
	entity_id: 12345,
	categories: ['descriptions'],
	entity: { property: 'private value' },
};
const delivery = (value: object, password = secret) => ({
	rawBody: JSON.stringify(value),
	query: {},
	url: 'https://hooks.example.org/a',
	headers: {
		'content-type': 'application/json',
		authorization: `Basic ${Buffer.from(`hook-user:${password}`).toString('base64')}`,
	},
});

test('takes the documented delivery and passes on the ids only', async () => {
	const request = delivery(documented);
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe('property.updated');
	const seen = jest.fn();
	const corsair = createCorsair({
		plugins: [
			ownerrez({
				webhookSecret: secret,
				webhookHooks: {
					property: {
						updated: {
							before: (ctx, args) => {
								seen(args.payload);
								return { ctx, args };
							},
						},
					},
				},
			}),
		],
	});
	const result = await processWebhook(
		corsair,
		request.headers,
		request.rawBody,
	);
	expect(result).toMatchObject({
		plugin: 'ownerrez',
		action: 'property.updated',
		response: { success: true },
	});
	expect(seen).toHaveBeenCalledWith({
		event: 'property.entity_update',
		deliveryId: documented.id,
		userId: 56789,
		entityId: 12345,
		categories: ['descriptions'],
	});
	expect(
		plugin.webhookSchemas!['property.updated']!.payload!.safeParse(
			seen.mock.calls[0]![0],
		).success,
	).toBe(true);
});

test.each([
	...[
		'booking',
		'guest',
		'inquiry',
		'property',
		'quote',
		'surcharge',
		'task',
		'expense',
		'review',
		'note',
		'thread',
	].map((type) => [type, type]),
	['thread_message', 'message'],
])('names every change of a %s', (entity_type, group) => {
	for (const [action, verb] of [
		['entity_create', 'created'],
		['entity_update', 'updated'],
		['entity_delete', 'deleted'],
	])
		expect(
			contract.eventName(delivery({ ...documented, entity_type, action })),
		).toBe(`${group}.${verb}`);
});

test('reads a removed app and the test delivery, and nothing else', () => {
	expect(
		contract.eventName(
			delivery({
				id: 'a',
				user_id: 1,
				action: 'application_authorization_revoked',
			}),
		),
	).toBe('application.revoked');
	// The delivery of "Send a Test Webhook" in the reference.
	expect(
		contract.eventName(
			delivery({
				...documented,
				action: 'webhook_test',
				entity_type: 'api_application',
			}),
		),
	).toBe('application.tested');
	for (const other of [
		{ ...documented, entity_type: 'constructor' },
		{ ...documented, id: undefined },
	])
		expect(contract.eventName(delivery(other))).toBeNull();
	for (const rawBody of ['', '[]', 'x'])
		expect(contract.eventName({ ...delivery({}), rawBody })).toBeNull();
});

test('refuses a delivery without the right password', async () => {
	const good = delivery(documented);
	for (const bad of [
		delivery(documented, 'another password'),
		delivery(documented, ''),
		{ ...good, headers: {} },
		{ ...good, headers: { authorization: 'Basic' } },
		{ ...good, headers: { authorization: `Bearer ${secret}` } },
		{
			...good,
			headers: {
				authorization: `Basic ${Buffer.from(secret.replace(':', '')).toString('base64')}`,
			},
		},
	])
		expect(await contract.verify(bad, secret)).toBe(false);
	expect(await contract.verify(delivery(documented, ''), ' ')).toBe(false);
});
