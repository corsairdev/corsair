import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { printify } from './index';

function sign(body: string, key: string) {
	return {
		'X-Pfy-Signature':
			'sha256=' + createHmac('sha256', key).update(body).digest('hex'),
	};
}
it('routes verified raw events to the owning shop only', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'printify', 'west');
		const time = new Date();
		await db
			.insertInto('corsair_accounts')
			.values({
				id: 'printify-account-east',
				created_at: time,
				updated_at: time,
				tenant_id: 'east',
				integration_id: 'printify-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const after = jest.fn();
		const app = createCorsair({
			plugins: [printify({ webhookHooks: { events: { receive: { after } } } })],
			database: db,
			kek: Buffer.alloc(32, 8).toString('base64'),
			multiTenancy: true,
		});
		await app.keys.printify.issue_new_dek();
		for (const tenant of ['east', 'west']) {
			const keys = app.withTenant(tenant).printify.keys;
			await keys.issue_new_dek();
			const shop = tenant === 'east' ? 832 : 831;
			await keys.set_webhook_shop_id(String(shop));

			const body = JSON.stringify(
				{
					id: 'evt',
					type: 'order:created',
					created_at: '2017-04-18 13:24:28+00:00',
					resource: { id: 'order', type: 'order', data: { shop_id: shop } },
				},
				null,
				2,
			);
			const scope = { tenantId: tenant };
			const accountId =
				tenant === 'east' ? 'printify-account-east' : 'printify-account';
			const trusted = {
				plugin: 'printify',
				accountId,
				accountRequired: true,
				hubVerified: true,
			};
			const payload = JSON.parse(body);
			const enriched = {
				...payload,
				resource: {
					...payload.resource,
					customer_email: 'private@example.invalid',
				},
			};
			after.mockClear();
			await expect(
				processWebhook(app, {}, enriched, scope, trusted),
			).resolves.toMatchObject({
				plugin: 'printify',
				action: 'events.receive',
				response: { success: true },
			});
			expect(after).toHaveBeenCalledTimes(1);
			expect(after.mock.calls[0][0]).toMatchObject({
				tenantId: tenant,
				hasExplicitAccount: true,
			});
			expect(after.mock.calls[0][1].data).toEqual(payload);
			after.mockClear();
			await expect(
				processWebhook(app, {}, { ...payload, resource: null }, scope, trusted),
			).resolves.toMatchObject({ plugin: null });
			await expect(
				processWebhook(
					app,
					{},
					payload,
					{ tenantId: tenant === 'east' ? 'west' : 'east' },
					trusted,
				),
			).resolves.toMatchObject({ response: { statusCode: 503 } });
			await expect(
				processWebhook(app, sign(body, 'mock-' + tenant), body, scope),
			).resolves.toMatchObject({ response: { statusCode: 401 } });
			await expect(
				processWebhook(
					app,
					{ hubVerified: 'true' },
					{ ...payload, hubVerified: true },
					scope,
					{ plugin: 'printify' },
				),
			).resolves.toMatchObject({ response: { statusCode: 401 } });
			await expect(
				processWebhook(app, {}, payload, scope),
			).resolves.toMatchObject({ plugin: null });
			await expect(
				processWebhook(
					app,
					{},
					{
						...payload,
						resource: { ...payload.resource, data: { shop_id: 999 } },
					},
					scope,
					trusted,
				),
			).resolves.toMatchObject({ response: { statusCode: 401 } });
			expect(after).not.toHaveBeenCalled();
			await keys.set_webhook_signing_secret('mock-' + tenant);
			await expect(
				processWebhook(app, sign(body, 'mock-' + tenant), body),
			).resolves.toMatchObject({ response: { success: true } });
			expect(after).toHaveBeenCalledTimes(1);
			const publish = JSON.stringify({
				...payload,
				type: 'product:publish:started',
				resource: {
					id: 'product',
					type: 'product',
					data: {
						shop_id: shop,
						action: 'create',
						publish_details: {
							title: true,
							images: false,
							variants: true,
							description: false,
							tags: true,
							key_features: false,
							shipping_template: true,
							private: 'omit',
						},
						unknown: 'private',
					},
				},
			});
			await expect(
				processWebhook(app, sign(publish, 'mock-' + tenant), publish),
			).resolves.toMatchObject({ response: { success: true } });
			expect(after.mock.calls[1][1].data.resource.data).toEqual({
				action: 'create',
				publish_details: {
					title: true,
					images: false,
					variants: true,
					description: false,
					tags: true,
					key_features: false,
					shipping_template: true,
				},
				shop_id: shop,
			});
			after.mockClear();
			for (const headers of [
				{
					'X-Pfy-Signature':
						sign(body, 'mock-' + tenant)['X-Pfy-Signature'] + ',duplicate',
				},
				sign(body, tenant === 'east' ? 'mock-west' : 'mock-east'),
				sign(body + ' ', 'mock-' + tenant),
				{ 'X-Pfy-Signature': 'invalid' },
			]) {
				await expect(processWebhook(app, headers, body)).resolves.toMatchObject(
					{ response: { statusCode: 401 } },
				);
			}
			expect(after).not.toHaveBeenCalled();
		}
	} finally {
		cleanup();
	}
});
