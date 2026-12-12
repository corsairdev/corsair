import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { envoy, envoyWebhookSchemas } from './index';

const payload = {
	event: 'entry_sign_in',
	meta: {
		company: { id: 'organization-1' },
		location: { id: 'location-1', attributes: { address: 'Private location' } },
	},
	payload: {
		id: 'visitor-1',
		type: 'entries',
		attributes: {
			'full-name': 'Jamie Example',
			email: 'person@example.test',
			qrCode: 'private-qr',
		},
	},
};
const sign = (raw: string, key: string) =>
	createHmac('sha256', key).update(raw).digest('base64');

it.each(Object.entries(envoyWebhookSchemas))(
	'parses the published topic for %s',
	async (_, { response }) => {
		const app = createCorsair({ plugins: [envoy()] });
		const wire = { ...payload, event: response.shape.event.value };
		expect(response.parse(wire)).toEqual({
			event: wire.event,
			meta: {
				company: { id: 'organization-1' },
				location: { id: 'location-1' },
			},
			payload: { id: 'visitor-1', type: 'entries' },
		});
		await expect(
			processWebhook(app, {}, JSON.stringify(wire), undefined, {
				plugin: 'envoy',
				hubVerified: true,
			}),
		).resolves.toMatchObject({ response: { success: true } });
	},
);

it('verifies the exact raw body with each stored tenant app secret and strips visitor data', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'envoy', 'west');
		const now = new Date();
		await db
			.insertInto('corsair_accounts')
			.values({
				id: 'envoy-account-east',
				integration_id: 'envoy-integration',
				tenant_id: 'east',
				created_at: now,
				updated_at: now,
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const after = jest.fn();
		const app = createCorsair({
			plugins: [
				envoy({ webhookHooks: { events: { entrySignIn: { after } } } }),
			],
			database: db,
			multiTenancy: true,
			kek: Buffer.alloc(32, 6).toString('base64'),
		});
		await app.keys.envoy.issue_new_dek();
		for (const tenant of ['west', 'east']) {
			const keys = app.withTenant(tenant).envoy.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_secret(`unit-secret-${tenant}`);
			await keys.set_webhook_routing_id(`route-${tenant}`);
		}
		const raw = JSON.stringify(payload, null, 2);
		for (const [tenant, other] of [
			['west', 'east'],
			['east', 'west'],
		] as const) {
			const query = { routing_id: `route-${tenant}` };
			const signed = (body: string, signedBy: string) =>
				processWebhook(
					app,
					{ 'X-Envoy-Signature': sign(body, `unit-secret-${signedBy}`) },
					raw,
					query,
				);
			await expect(signed(raw, tenant)).resolves.toMatchObject({
				response: { success: true },
			});
			await expect(signed(raw, other)).resolves.toMatchObject({
				response: { statusCode: 401 },
			});
			await expect(
				signed(JSON.stringify(payload), tenant),
			).resolves.toMatchObject({ response: { statusCode: 401 } });
			expect(after).toHaveBeenLastCalledWith(
				expect.objectContaining({ tenantId: tenant }),
				expect.objectContaining({
					data: {
						event: 'entry_sign_in',
						meta: {
							company: { id: 'organization-1' },
							location: { id: 'location-1' },
						},
						payload: { id: 'visitor-1', type: 'entries' },
					},
				}),
				undefined,
			);
		}
		expect(after).toHaveBeenCalledTimes(2);
	} finally {
		cleanup();
	}
});
