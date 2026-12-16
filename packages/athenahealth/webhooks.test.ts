import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { athenahealth } from './index';
import { verifyAthenahealthWebhook } from './webhooks';

const event = {
	resourceType: 'Bundle',
	type: 'history',
	id: 'fixture-delivery',
	entry: [
		{
			resource: {
				resourceType: 'SubscriptionStatus',
				type: 'event-notification',
				subscription: { reference: 'Subscription/fixture-subscription' },
				topic:
					'https://api.preview.platform.athenahealth.com/fhir/r4/SubscriptionTopic/Appointment.schedule',
				notificationEvent: [
					{
						id: 'fixture-event-1',
						eventNumber: '1',
						focus: { reference: 'Appointment/fixture-one' },
					},
					{
						id: 'fixture-event-2',
						eventNumber: '2',
						focus: { reference: 'Appointment/fixture-two' },
					},
				],
			},
		},
		{ resource: { resourceType: 'AuditEvent', id: 'fixture-event-1' } },
		{ resource: { resourceType: 'AuditEvent', id: 'fixture-event-2' } },
	],
};
const route = (tenantId: string) => ({ athenahealth: 'fhir', tenantId });
const sign = (raw: string, secret: string) => ({
	'X-Hub-Signature': `sha256=${createHmac('sha256', secret).update(raw).digest('hex')}`,
});

it('checks the WebSub algorithm and the exact raw bytes', () => {
	const raw = '{"resourceType":"Bundle"}';
	const secret = 'mock-athena-webhook-vector';
	const valid =
		'sha256=8cc6495ec2506a4c41e6ae71d5a3e3f09a19220cd91e58954dc1a14033f3b5d9';
	expect(verifyAthenahealthWebhook(raw, valid, secret)).toBe(true);
	expect(verifyAthenahealthWebhook(raw + '\n', valid, secret)).toBe(false);
	expect(
		verifyAthenahealthWebhook(raw, valid.replace('sha256=', 'sha1='), secret),
	).toBe(false);
	expect(verifyAthenahealthWebhook(raw, valid + ' extra', secret)).toBe(false);
});

it('uses saved secrets, handles batched references and refuses cross-tenant replay', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'athenahealth', 'default');
		const delivered = jest.fn();
		const corsair = createCorsair({
			plugins: [
				athenahealth({
					webhookSecret: 'mock-default-option',
					webhookHooks: {
						subscriptionEvents: {
							receive: {
								after: async (ctx, response) => {
									delivered(ctx.tenantId, response.data);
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
		const raw = JSON.stringify(
			{ ...event, endpoint: 'https://example.com/private' },
			null,
			2,
		);
		await expect(
			processWebhook(
				corsair,
				sign(raw, 'mock-default-option'),
				raw,
				route('default'),
			),
		).resolves.toMatchObject({
			action: 'subscriptionEvents.receive',
			response: { success: true },
		});
		await expect(
			processWebhook(
				corsair,
				sign(raw, 'mock-default-option'),
				raw,
				route('other'),
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 403 } });
		for (const tenant of ['default', 'other']) {
			const keys = corsair.withTenant(tenant).athenahealth.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_signature(` mock-${tenant}-saved `);
			await expect(
				processWebhook(
					corsair,
					sign(raw, `mock-${tenant}-saved`),
					raw,
					route(tenant),
				),
			).resolves.toMatchObject({ response: { success: true } });
			expect(delivered).toHaveBeenLastCalledWith(tenant, event);
		}
		await expect(
			processWebhook(
				corsair,
				sign(raw, 'mock-default-option'),
				raw,
				route('default'),
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 403 } });
		await expect(
			processWebhook(
				corsair,
				sign(raw, 'mock-default-saved'),
				raw,
				route('other'),
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 403 } });
		expect(delivered).toHaveBeenCalledTimes(3);
	} finally {
		db.cleanup();
	}
});
