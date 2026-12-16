import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { hubstaff } from './index';
import { HUBSTAFF_EVENTS } from './webhooks/event-types';

const sample = {
	id: '69d37f9f-483e-4be1-92c3-b2377203a8c0',
	event: 'timer.start',
	created_at: '2024-06-20T14:10:55.196912',
	payload: {
		organization_id: 13,
		project_id: 841201,
		project_name: 'DevSecOps',
		task_id: null,
		user_id: 651956,
	},
};
const sign = (body: string, secret: string) => ({
	'X-Product-Id': 'hubstaff',
	'X-Hook-Signature': createHmac('sha256', secret).update(body).digest('hex'),
});

describe('Hubstaff webhook protocol', () => {
	it.each(HUBSTAFF_EVENTS)(
		'routes %s with signature headers stripped after Hub verification',
		async (event) => {
			const corsair = createCorsair({ plugins: [hubstaff()] });
			await expect(
				processWebhook(corsair, {}, { ...sample, event }, undefined, {
					plugin: 'hubstaff',
					hubVerified: true,
				}),
			).resolves.toMatchObject({
				action: 'events.received',
				response: { success: true },
			});
		},
	);

	it('uses the tenant and subscription secret for verification and echoes the challenge header', async () => {
		const db = createTestDatabase();
		try {
			await createIntegrationAndAccount(db.db, 'hubstaff', 'harbor');
			const now = new Date();
			await db.db
				.insertInto('corsair_accounts')
				.values({
					id: 'hubstaff-account-northside',
					created_at: now,
					updated_at: now,
					tenant_id: 'northside',
					integration_id: 'hubstaff-integration',
					config: {},
					dek: undefined,
				} as never)
				.execute();
			const seen: string[] = [];
			const corsair = createCorsair({
				plugins: [
					hubstaff({
						webhookHooks: {
							events: {
								received: {
									after: async (ctx) => {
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
			await corsair.keys.hubstaff.issue_new_dek();
			for (const [tenant, org, secret] of [
				['harbor', 13, 'harbor HMAC key'],
				['northside', 14, 'northside HMAC key'],
			] as const) {
				const keys = corsair.withTenant(tenant).hubstaff.keys;
				await keys.issue_new_dek();
				await keys.set_organization_id(String(org));
				await keys.set_webhook_signature(
					JSON.stringify({ '19': secret, '20': 'other callback secret' }),
				);
				const raw = JSON.stringify({
					...sample,
					payload: { ...sample.payload, organization_id: org },
				});
				await expect(
					processWebhook(corsair, sign(raw, secret), raw, { webhookId: '19' }),
				).resolves.toMatchObject({ response: { success: true } });
				await expect(
					processWebhook(corsair, sign(raw, 'other callback secret'), raw, {
						webhookId: '19',
					}),
				).resolves.toMatchObject({
					response: { success: false, statusCode: 401 },
				});
			}
			const raw = JSON.stringify(sample);
			await expect(
				processWebhook(corsair, sign(raw, 'northside HMAC key'), raw),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
			await expect(
				processWebhook(
					corsair,
					{ 'X-Hook-Secret': 'mock verification challenge' },
					'',
					{ tenantId: 'harbor' },
				),
			).resolves.toMatchObject({
				action: 'webhooks.verify',
				response: { success: true },
				responseHeaders: { 'X-Hook-Secret': 'mock verification challenge' },
			});
			expect(seen).toEqual(['harbor', 'northside']);
		} finally {
			db.cleanup();
		}
	});
});

it('removes employee names before passing verified event data to a hook', async () => {
	const after = jest.fn();
	const corsair = createCorsair({
		plugins: [hubstaff({ webhookHooks: { events: { received: { after } } } })],
	});
	await processWebhook(
		corsair,
		{},
		{ ...sample, payload: { ...sample.payload, user_name: 'Example User' } },
		undefined,
		{ plugin: 'hubstaff', hubVerified: true },
	);
	expect(after).toHaveBeenCalledTimes(1);
	expect(JSON.stringify(after.mock.calls[0]?.[1])).not.toContain(
		'Example User',
	);
});
