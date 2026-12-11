import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { twentycrm } from './index';

const KEK = Buffer.alloc(32, 24).toString('base64');
const harbor = 'b6342459-0a24-41d2-a2c4-3b92e842e21e';
const north = '30e632a9-411c-439c-90af-833886017ce1';
const webhookId = '601fd6fe-3949-4835-8282-128566a59609';

function payload(workspaceId: string) {
	return JSON.stringify({
		eventName: 'person.created',
		workspaceId,
		webhookId,
		eventId: '0c60d507-903d-4eab-b176-4ff266aa4a43',
		eventDate: '2025-02-10T15:30:50Z',
		objectMetadata: {
			id: 'fb354810-dc08-48ee-8fef-53f29b284757',
			nameSingular: 'person',
		},
		record: {
			id: '73caa996-82dc-4f78-b12e-ffb0ad0bb7f5',
			name: { firstName: 'Alice' },
		},
	});
}

function signed(raw: string, secret: string, timestamp = String(Date.now())) {
	return {
		'content-type': 'application/json',
		'x-twenty-webhook-timestamp': timestamp,
		'x-twenty-webhook-signature': createHmac('sha256', secret)
			.update(timestamp + ':' + raw)
			.digest('hex'),
	};
}

it('routes each workspace with its own stored signing secret and tenant base URL', async () => {
	const testDb = createTestDatabase();
	try {
		await createIntegrationAndAccount(testDb.db, 'twentycrm', 'harbor');
		const now = new Date();
		await testDb.db
			.insertInto('corsair_accounts')
			.values({
				id: 'twentycrm-account-northside',
				created_at: now,
				updated_at: now,
				tenant_id: 'northside',
				integration_id: 'twentycrm-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const seen: string[] = [];
		const corsair = createCorsair({
			plugins: [
				twentycrm({
					baseUrl: 'https://default.crm.test',
					webhookHooks: {
						records: {
							created: {
								after: async (ctx: { tenantId?: string }) => {
									seen.push(ctx.tenantId ?? 'default');
								},
							},
						},
					},
				}),
			],
			database: testDb.db,
			kek: KEK,
			multiTenancy: true,
		});
		await corsair.keys.twentycrm.issue_new_dek();
		for (const [tenant, workspace, secret] of [
			['harbor', harbor, 'harbor webhook'],
			['northside', north, 'northside webhook'],
		] as const) {
			const keys = corsair.withTenant(tenant).twentycrm.keys;
			await keys.issue_new_dek();
			await keys.set_workspace_id(workspace);
			await keys.set_webhook_secrets(JSON.stringify({ [webhookId]: secret }));
			const body = payload(workspace);
			await expect(
				processWebhook(corsair, signed(body, secret), body),
			).resolves.toMatchObject({
				plugin: 'twentycrm',
				response: { success: true },
			});
			expect(seen.at(-1)).toBe(tenant);
		}
		const body = payload(north);
		await expect(
			processWebhook(corsair, signed(body, 'harbor webhook'), body),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		const timestamp = String(Date.now() - 301_000);
		await expect(
			processWebhook(
				corsair,
				signed(body, 'northside webhook', timestamp),
				body,
			),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		expect(seen).toEqual(['harbor', 'northside']);

		const tenant = corsair.withTenant('northside').twentycrm;
		await tenant.keys.set_api_key('unit-northside');
		await tenant.keys.set_base_url('https://north.crm.test');
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response('{"data":{"people":[]}}', {
					headers: { 'Content-Type': 'application/json' },
				}),
			);
		await tenant.api.people.list({ limit: 1 });
		expect(String(fetchMock.mock.calls[0]?.[0])).toBe(
			'https://north.crm.test/rest/people?limit=1',
		);
		expect(
			new Headers(fetchMock.mock.calls[0]?.[1]?.headers).get('authorization'),
		).toBe('Bearer unit-northside');
	} finally {
		testDb.cleanup();
	}
});

it('matches a Hub-verified retry with only the payload and ordinary headers', async () => {
	const corsair = createCorsair({ plugins: [twentycrm()] });
	await expect(
		processWebhook(
			corsair,
			{ 'content-type': 'application/json' },
			payload(harbor),
			undefined,
			{
				plugin: 'twentycrm',
				hubVerified: true,
			},
		),
	).resolves.toMatchObject({
		plugin: 'twentycrm',
		response: { success: true },
	});
});
