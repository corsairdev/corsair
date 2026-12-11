import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { hubrise } from './index';

const route = 'mock-location';
const secret = 'test-hubrise secret';
const scope = { location_id: ['loc1'], customer_list_id: ['list1'] };
const raw = JSON.stringify(
	{
		id: 'ev1',
		resource_type: 'order',
		event_type: 'create',
		created_at: '2026-12-11T12:00:00+01:00',
		order_id: 'order1',
		location_id: 'loc1',
		new_state: { id: 'order1', status: 'new' },
	},
	null,
	2,
);
function sig(body: string, key = secret) {
	return {
		'X-HubRise-Hmac-SHA256': createHmac('sha256', key)
			.update(body)
			.digest('hex'),
	};
}
it('verifies a signed order event over the original body', async () => {
	const c = createCorsair({
		plugins: [
			hubrise({
				webhookRoute: route,
				webhookSecret: secret,
				webhookScope: scope,
			}),
		],
	});
	const query = { hubrise_route: route };
	await expect(processWebhook(c, sig(raw), raw, query)).resolves.toMatchObject({
		action: 'orders.created',
		response: { success: true },
	});
	await expect(
		processWebhook(c, sig(raw), raw.replace('new', 'received'), query),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
	await expect(
		processWebhook(c, sig(raw), raw, { hubrise_route: 'another' }),
	).resolves.toMatchObject({ response: { success: false } });
	const otherLocation = raw.replace('loc1', 'loc2');
	await expect(
		processWebhook(c, sig(otherLocation), otherLocation, query),
	).resolves.toMatchObject({
		response: { success: false },
	});
});
it('uses the default tenant callback scope option when the stored scope is missing', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'hubrise');
		const c = createCorsair({
			plugins: [hubrise({ webhookScope: scope })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const { keys } = c.hubrise;
		await keys.issue_new_dek();
		await keys.set_hubrise_route(route);
		await keys.set_hubrise_callback_secret(secret);
		expect(await keys.get_hubrise_callback_scope()).toBeNull();
		await expect(
			processWebhook(c, sig(raw), raw, { hubrise_route: route }),
		).resolves.toMatchObject({
			action: 'orders.created',
			response: { success: true },
		});
		await keys.set_hubrise_callback_scope(
			JSON.stringify({ location_id: ['loc2'] }),
		);
		await expect(
			processWebhook(c, sig(raw), raw, { hubrise_route: route }),
		).resolves.toMatchObject({
			response: {
				success: false,
				error: 'HubRise callback did not match a connected site.',
			},
		});
	} finally {
		await db.cleanup();
	}
});

it('uses the connected tenant’s callback secret and OAuth token', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'hubrise', 'loc1');
		const c = createCorsair({
			plugins: [
				hubrise({
					accessToken: 'default-token',
					webhookSecret: 'default-key',
					webhookRoute: 'default-loc',
				}),
			],
			database: db.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const { keys, api } = c.withTenant('loc1').hubrise;
		await keys.issue_new_dek();
		await keys.set_hubrise_route('loc1');
		await keys.set_hubrise_callback_secret('loc1-key');
		await keys.set_hubrise_callback_scope(JSON.stringify(scope));
		await keys.set_access_token('loc1-token');
		const query = { hubrise_route: 'loc1' };
		await expect(
			processWebhook(c, sig(raw, 'loc1-key'), raw, query),
		).resolves.toMatchObject({ response: { success: true } });
		await expect(
			processWebhook(c, sig(raw, 'default-key'), raw, query),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		jest.mocked(fetch).mockResolvedValueOnce(Response.json({ id: 'loc1' }));
		await expect(api.locations.current({})).resolves.toEqual({ id: 'loc1' });
		expect(
			new Headers(jest.mocked(fetch).mock.lastCall?.[1]?.headers).get(
				'X-Access-Token',
			),
		).toBe('loc1-token');
	} finally {
		await db.cleanup();
	}
});

it('projects customer callback state to safe fields in the dispatcher and handler', async () => {
	const c = createCorsair({
		plugins: [
			hubrise({
				webhookRoute: route,
				webhookSecret: secret,
				webhookScope: scope,
			}),
		],
	});
	const payload = {
		id: 'event_2',
		resource_type: 'customer',
		event_type: 'update',
		created_at: '2026-12-11T09:00:00Z',
		customer_id: 'c_1',
		customer_list_id: 'list1',
		new_state: {
			id: 'c_1',
			first_name: 'Jo',
			last_name: 'Doe',
			delivery_notes: 'Call jo@example.test',
			custom_fields: { instructions: 'Deliver privately' },
		},
	};
	const input = JSON.stringify(payload);
	const clean = { ...payload, new_state: { id: 'c_1' } };
	await expect(
		processWebhook(c, sig(input), input, { hubrise_route: route }),
	).resolves.toMatchObject({
		response: { success: true },
		body: clean,
	});
	expect(
		(await processWebhook(c, sig(input), input, { hubrise_route: route })).body,
	).toEqual(clean);
	await expect(
		c.hubrise.webhooks.customers.updated.handler({
			payload,
			rawBody: input,
			headers: sig(input),
			query: { hubrise_route: route },
		}),
	).resolves.toEqual({
		success: true,
		data: clean,
	});
});
