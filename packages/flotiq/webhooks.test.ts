import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { flotiq } from './index';

const create = {
	webhookId: '_webhooks-167011',
	action: 'Create',
	contentTypeName: 'product',
	ref: '/api/v1/content/product/product-399121/version/1',
	payload: {
		id: 'product-399121',
		name: 'Premium pack',
		price: 500,
		internal: {
			createdAt: '2021-11-22T10:47:16+00:00',
			deletedAt: '',
			updatedAt: '2021-11-22T10:47:16+00:00',
			contentType: 'product',
			objectTitle: 'Premium pack',
		},
	},
};
const deletion = {
	webhookId: '_webhooks-167011',
	action: 'Delete',
	contentTypeName: 'product',
	ref: '/api/v1/content/product/product-399121/version/1',
	payload: { id: 'product-399121' },
};

test('uses webhook IDs to route verified content events to two real tenant keyrings', async () => {
	const database = createTestDatabase();
	try {
		await createIntegrationAndAccount(database.db, 'flotiq', 'north');
		const date = new Date();
		await database.db
			.insertInto('corsair_accounts')
			.values({
				id: 'flotiq-account-south',
				created_at: date,
				updated_at: date,
				tenant_id: 'south',
				integration_id: 'flotiq-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const after = jest.fn();
		const corsair = createCorsair({
			database: database.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
			plugins: [flotiq({ webhookHooks: { objects: { created: { after } } } })],
		});
		for (const tenant of ['north', 'south']) {
			const keys = corsair.withTenant(tenant).flotiq.keys;
			await keys.issue_new_dek();
			const id = tenant === 'north' ? create.webhookId : '_webhooks-167012';
			await keys.set_webhook_id(id);
			await keys.set_webhook_secret(`mock-${tenant}-secret`);
			const event = {
				...create,
				webhookId: id,
				payload: {
					...create.payload,
					id: '1234567890',
					location: { lat: 12.3456, lon: 34.5678 },
					x_auth_token: 'mock-secret',
					email: 'person@example.net',
				},
			};
			await expect(
				processWebhook(corsair, { AUTH: `mock-${tenant}-secret` }, event),
			).resolves.toMatchObject({
				plugin: 'flotiq',
				action: 'objects.created',
				response: { success: true },
			});
		}
		await expect(
			processWebhook(corsair, { AUTH: 'mock-south-secret' }, create),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		expect(after.mock.calls.map(([ctx]) => ctx.tenantId)).toEqual([
			'north',
			'south',
		]);
		expect(after.mock.calls[0]?.[1]?.data?.payload).toEqual({
			id: '1234567890',
		});
	} finally {
		database.cleanup();
	}
});

test('accepts the vendor Delete envelope on a verified Hub replay with no auth header', async () => {
	const corsair = createCorsair({ plugins: [flotiq()] });
	await expect(
		processWebhook(corsair, {}, deletion, undefined, {
			plugin: 'flotiq',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'objects.deleted',
		response: { success: true },
	});
});

test('routes Update and Custom actions from the documented action field', async () => {
	const corsair = createCorsair({ plugins: [flotiq()] });
	for (const [action, event] of [
		[
			'Update',
			{
				...create,
				action: 'Update',
				ref: '/api/v1/content/product/product-399121/version/2',
				payload: { ...create.payload, price: 625 },
			},
		],
		[
			'Custom',
			{
				...create,
				action: 'Custom',
				payload: { ...create.payload, name: 'Premium pack preview' },
			},
		],
	] as const) {
		const expected = action === 'Update' ? 'objects.updated' : 'objects.custom';
		await expect(
			processWebhook(corsair, {}, event, undefined, {
				plugin: 'flotiq',
				hubVerified: true,
			}),
		).resolves.toMatchObject({ action: expected, response: { success: true } });
	}
});
