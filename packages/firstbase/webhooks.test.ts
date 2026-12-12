import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { firstbase } from './index';

const event = {
	eventId: 'mock-event',
	eventType: 'UPDATED',
	resourceType: 'ORDER',
	resourceId: 'mock-order',
};
const headers = (key: string) => ({ 'X-Firstbase-Secret': key });

it('authenticates orders before calling a user hook and strips undocumented fields', async () => {
	const before = jest.fn((ctx, args) => ({ ctx, args, continue: true }));
	const corsair = createCorsair({
		plugins: [
			firstbase({
				webhookSecret: 'mock-shared-secret',
				webhookHooks: { orders: { changed: { before } } },
			}),
		],
	});
	await expect(
		processWebhook(corsair, headers('wrong'), { ...event }),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
	expect(before).not.toHaveBeenCalled();
	await expect(
		processWebhook(corsair, headers('mock-shared-secret'), {
			...event,
			privateNote: 'discarded',
		}),
	).resolves.toMatchObject({
		action: 'orders.changed',
		body: event,
		response: { success: true },
	});
	expect(before).toHaveBeenCalledTimes(1);
	expect(before.mock.calls[0]?.[1].payload).toEqual(event);
});

it.each([
	['RETURN_ORDER', 'returns.changed'],
	['INVENTORY_ORDER', 'inventoryOrders.changed'],
])(
	'dispatches %s notifications to the registered group',
	async (resourceType, action) => {
		const corsair = createCorsair({
			plugins: [firstbase({ webhookSecret: 'mock-shared-secret' })],
		});
		await expect(
			processWebhook(corsair, headers('mock-shared-secret'), {
				...event,
				resourceType,
			}),
		).resolves.toMatchObject({ action, response: { success: true } });
	},
);

it('acknowledges the vendor test shape', async () => {
	const corsair = createCorsair({
		plugins: [firstbase({ webhookSecret: 'mock-shared-secret' })],
	});
	await expect(
		processWebhook(corsair, headers('mock-shared-secret'), {
			type: 'webhook.test',
			timestamp: '2026-12-12T10:00:00Z',
		}),
	).resolves.toMatchObject({
		action: 'delivery.test',
		response: { success: true },
	});
});

it('isolates stored callback credentials across accounts', async () => {
	const database = createTestDatabase();
	try {
		await createIntegrationAndAccount(database.db, 'firstbase', 'tenant-a');
		const now = new Date();
		await database.db
			.insertInto('corsair_accounts')
			.values({
				id: 'firstbase-account-b',
				integration_id: 'firstbase-integration',
				tenant_id: 'tenant-b',
				config: {},
				created_at: now,
				updated_at: now,
			})
			.execute();
		const corsair = createCorsair({
			plugins: [firstbase({ webhookSecret: 'default-secret' })],
			database: database.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
		});
		for (const tenant of ['tenant-a', 'tenant-b']) {
			const keys = corsair.withTenant(tenant).firstbase.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_client_id(tenant);
			await keys.set_webhook_secret(`mock-${tenant}`);
			await expect(
				processWebhook(
					corsair,
					headers(`mock-${tenant}`),
					{ ...event },
					{ clientId: tenant },
				),
			).resolves.toMatchObject({ response: { success: true } });
		}
		await expect(
			processWebhook(
				corsair,
				headers('mock-tenant-a'),
				{ ...event },
				{ clientId: 'tenant-b' },
			),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
	} finally {
		database.cleanup();
	}
});
