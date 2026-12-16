import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { espocrm } from './index';

const routeA = 'b6342459-0a24-41d2-a2c4-3b92e842e21e';
const routeB = '30e632a9-411c-439c-90af-833886017ce1';
const hook = '666c101234567890a';
const event = 'Account.update';
const raw =
	'[{"id":"someId1","name":"some name 1"},{"id":"someId2","name":"some name 2"}]';

function headers(secret: string) {
	const digest = createHmac('sha256', secret).update(raw).digest('hex');
	return {
		'content-type': 'application/json',
		signature: Buffer.from(hook + ':' + digest).toString('base64'),
	};
}

it('routes batches by the configured tenant URL and checks the secret for the webhook ID', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'espocrm', 'harbor');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'espocrm-account-northside',
				created_at: now,
				updated_at: now,
				tenant_id: 'northside',
				integration_id: 'espocrm-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const seen: string[] = [];
		const corsair = createCorsair({
			plugins: [
				espocrm({
					webhookHooks: {
						records: {
							changed: {
								after: async (ctx: { tenantId?: string }) => {
									seen.push(ctx.tenantId ?? 'default');
								},
							},
						},
					},
				}),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		await corsair.keys.espocrm.issue_new_dek();
		for (const [tenant, route, secret] of [
			['harbor', routeA, 'harbor signing'],
			['northside', routeB, 'northside signing'],
		] as const) {
			const keys = corsair.withTenant(tenant).espocrm.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_route(route);
			await keys.set_webhook_secrets(
				JSON.stringify({ [hook]: { event, secret } }),
			);
			await expect(
				processWebhook(corsair, headers(secret), raw, {
					espoRoute: route,
					espoEvent: event,
				}),
			).resolves.toMatchObject({
				plugin: 'espocrm',
				response: { success: true },
			});
		}
		await expect(
			processWebhook(corsair, headers('harbor signing'), raw, {
				espoRoute: routeB,
				espoEvent: event,
			}),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		await expect(
			processWebhook(corsair, headers('harbor signing'), raw, {
				espoRoute: routeA,
				espoEvent: 'Account.delete',
			}),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		expect(seen).toEqual(['harbor', 'northside']);

		const tenant = corsair.withTenant('harbor').espocrm;
		await tenant.keys.set_api_key('unit-harbor');
		await tenant.keys.set_base_url('https://harbor.crm.test/espo');
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('{"list":[],"total":0}', {
				headers: { 'Content-Type': 'application/json' },
			}),
		);
		await tenant.api.accounts.list({});
		expect(String(fetchMock.mock.calls[0]?.[0])).toBe(
			'https://harbor.crm.test/espo/api/v1/Account',
		);
	} finally {
		db.cleanup();
	}
});

it('accepts a verified retry when the signature header has been stripped', async () => {
	const corsair = createCorsair({ plugins: [espocrm()] });
	await expect(
		processWebhook(
			corsair,
			{ 'content-type': 'application/json' },
			raw,
			{
				espoRoute: routeA,
				espoEvent: event,
			},
			{ plugin: 'espocrm', hubVerified: true },
		),
	).resolves.toMatchObject({ plugin: 'espocrm', response: { success: true } });
});
