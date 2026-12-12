import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { meetgeek, meetgeekWebhookSchemas } from './index';

const success = {
	message: 'File analyzed successfully',
	meeting_id: '9433976b-cfa3-4373-9afb-eb0b7a5915df',
};
const failure = { message: 'File analyzed failed' };
function headers(raw: string, secret: string) {
	return {
		'X-MG-Signature': createHmac('sha256', secret).update(raw).digest('hex'),
	};
}

it.each([
	['analysis.succeeded', success],
	['analysis.failed', failure],
] as const)(
	'accepts an already Hub-verified %s retry without its signature header',
	async (event, payload) => {
		const app = createCorsair({ plugins: [meetgeek()] });
		expect(meetgeekWebhookSchemas[event].response.parse(payload)).toEqual(
			payload,
		);
		await expect(
			processWebhook(app, {}, JSON.stringify(payload), undefined, {
				plugin: 'meetgeek',
				hubVerified: true,
			}),
		).resolves.toMatchObject({ response: { success: true } });
	},
);

it('checks signatures against the exact raw body and uses the two independently stored tenant secrets', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'meetgeek', 'west');
		const now = new Date();
		await db
			.insertInto('corsair_accounts')
			.values({
				id: 'meetgeek-account-east',
				integration_id: 'meetgeek-integration',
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
				meetgeek({
					webhookHooks: {
						analysis: { succeeded: { after }, failed: { after } },
					},
				}),
			],
			database: db,
			multiTenancy: true,
			kek: Buffer.alloc(32, 6).toString('base64'),
		});
		await app.keys.meetgeek.issue_new_dek();
		for (const tenant of ['west', 'east']) {
			const keys = app.withTenant(tenant).meetgeek.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_secret(`token-${tenant}`);
			await keys.set_webhook_routing_id(`route-${tenant}`);
		}
		for (const [tenant, other, payload] of [
			['west', 'east', success],
			['east', 'west', failure],
		] as const) {
			const raw = JSON.stringify(payload, null, 2);
			const query = { routing_id: `route-${tenant}` };
			await expect(
				processWebhook(app, headers(raw, `token-${tenant}`), raw, query),
			).resolves.toMatchObject({ response: { success: true } });
			await expect(
				processWebhook(app, headers(raw, `token-${other}`), raw, query),
			).resolves.toMatchObject({ response: { statusCode: 401 } });
			await expect(
				processWebhook(
					app,
					headers(JSON.stringify(payload), `token-${tenant}`),
					raw,
					query,
				),
			).resolves.toMatchObject({ response: { statusCode: 401 } });
			expect(after).toHaveBeenLastCalledWith(
				expect.objectContaining({ tenantId: tenant }),
				expect.objectContaining({ data: payload }),
				undefined,
			);
		}
		expect(after).toHaveBeenCalledTimes(2);
	} finally {
		cleanup();
	}
});
