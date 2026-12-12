import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { tempo, tempoSubscriptionChallenge } from './index';
import { tempoWebhookSchemas } from './webhooks';
import events from './webhooks/examples.json';

const timestamp = '2023-05-08T15:03:35.786Z';
const sign = (raw: string, secret: string, id: string) => ({
	'Tempo-Timestamp': timestamp,
	'Tempo-Signature': createHmac('sha256', secret)
		.update(raw + timestamp)
		.digest('hex'),
	'Tempo-Tenant-ID': id,
});

it('answers the subscription GET challenge as plain text', async () => {
	const response = tempoSubscriptionChallenge('SomeLongValue');
	expect(response.status).toBe(200);
	expect(response.headers.get('content-type')).toBe('text/plain');
	expect(await response.text()).toBe('SomeLongValue');
});

it('parses every documented event example', () => {
	const parsed = Object.values(events).map((value) =>
		tempoWebhookSchemas['events.receive'].payload.safeParse(value),
	);
	expect(parsed.length).toBeGreaterThan(0);
	expect(parsed.filter((value) => !value.success)).toEqual([]);
});

it('routes events through the stored tenant and rejects another subscription secret', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'tempo', 'harbor');
		const delivered = jest.fn();
		const corsair = createCorsair({
			plugins: [
				tempo({
					webhookHooks: {
						events: {
							receive: {
								after: async (_ctx, result) => {
									delivered(result.data);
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
		for (const [tenant, id] of [
			['harbor', 'tenant-1'],
			['other', 'tenant-2'],
		] as const) {
			const keys = corsair.withTenant(tenant).tempo.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_tenant_id(id);
			await keys.set_webhook_signature(
				JSON.stringify([`mock-primary-${tenant}`, `mock-secondary-${tenant}`]),
			);
		}
		const event = {
			...events['team.created'],
			payload: {
				...events['team.created'].payload,
				name: 'Team contact: member@example.com',
			},
		};
		const raw = JSON.stringify(event, null, 2);
		await expect(
			processWebhook(
				corsair,
				sign(raw, 'mock-secondary-harbor', 'tenant-1'),
				raw,
			),
		).resolves.toMatchObject({
			action: 'events.receive',
			response: { success: true },
		});
		expect(delivered).toHaveBeenLastCalledWith(
			expect.objectContaining({
				payload: expect.objectContaining({ name: 'Team contact: [REDACTED]' }),
			}),
		);
		await expect(
			processWebhook(
				corsair,
				sign(raw, 'mock-secondary-harbor', 'tenant-2'),
				raw,
			),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 403 },
		});
		await expect(
			processWebhook(corsair, sign(raw, 'mock-primary-other', 'tenant-2'), raw),
		).resolves.toMatchObject({
			action: 'events.receive',
			response: { success: true },
		});
		await expect(
			processWebhook(
				corsair,
				{ 'Tempo-Tenant-ID': 'tenant-2', 'Tempo-Timestamp': timestamp },
				event,
				undefined,
				{
					plugin: 'tempo',
					hubVerified: true,
				},
			),
		).resolves.toMatchObject({
			action: 'events.receive',
			response: { success: true },
		});
	} finally {
		db.cleanup();
	}
});
