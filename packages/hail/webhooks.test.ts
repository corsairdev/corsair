import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { hail } from './index';
import { hailWebhookSchemas, verifyHailSignature } from './webhooks';

const event = {
	id: '9f2c0000-0000-4000-8000-000000000001',
	type: 'email.received',
	api_version: '2026-06-06',
	created_at: '2026-06-14T12:00:00+00:00',
	organization_id: 'org-uuid',
	data: {
		id: 'em-uuid',
		direction: 'inbound',
		from_address: 'sender@example.com',
		to_addresses: ['agent@yourorg.hail.so'],
		subject: 'Re: invoice',
		message_id: '<abc@example.com>',
		in_reply_to: '<def@yourorg.hail.so>',
		spam_verdict: 'PASS',
		virus_verdict: 'PASS',
		spf_verdict: 'PASS',
		dkim_verdict: 'PASS',
		dmarc_verdict: 'PASS',
		raw_url: 'https://api.hail.so/v1/emails/em-uuid/raw',
		attachments: [
			{
				id: 'att-uuid',
				filename: 'invoice.pdf',
				content_type: 'application/pdf',
				size_bytes: 12345,
				url: 'https://storage.example.com/file?X-Amz-Signature=dummy',
			},
		],
	},
};

function sign(
	body: string,
	secret: string,
	subscription: string,
	timestamp = Math.floor(Date.now() / 1000),
) {
	return {
		'X-Hail-Subscription': subscription,
		'X-Hail-Signature': `t=${timestamp},v1=${createHmac('sha256', secret).update(`${timestamp}.${body}`).digest('hex')}`,
	};
}

it('verifies Hail’s published signature vector against the exact bytes', () => {
	const raw = '{"id":"evt_123","type":"email.received","data":{"id":"em_1"}}';
	const signature =
		't=1700000000,v1=72f7940d13ca8528cf655a04e82dabfe90a531e239241fda9bdff72980d33a4a';
	expect(verifyHailSignature(raw, signature, 'whsec_example')).toBe(true);
	expect(verifyHailSignature(`${raw} `, signature, 'whsec_example')).toBe(
		false,
	);
	expect(
		hailWebhookSchemas['events.receive'].payload.safeParse(event).success,
	).toBe(true);
});

it('routes signed events using the stored organization and checks each subscription secret', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'hail', 'harbor');
		const delivered = jest.fn();
		const corsair = createCorsair({
			plugins: [
				hail({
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
		const harbor = corsair.withTenant('harbor').hail.keys;
		const ridge = corsair.withTenant('ridge').hail.keys;
		await harbor.issue_new_dek();
		await ridge.issue_new_dek();
		await harbor.set_webhook_organization_id('org-uuid');
		await ridge.set_webhook_organization_id('ridge-uuid');
		await harbor.set_webhook_signature(
			JSON.stringify({
				'sub-one': 'mock-harbor-primary',
				'sub-two': 'mock-harbor-secondary',
			}),
		);
		await ridge.set_webhook_signature('mock-ridge-primary');
		await ridge.set_webhook_subscription_id('sub-three');
		const raw = JSON.stringify(event, null, 2);
		const second = JSON.stringify({ ...event, organization_id: 'ridge-uuid' });
		await expect(
			processWebhook(corsair, sign(raw, 'mock-harbor-primary', 'sub-one'), raw),
		).resolves.toMatchObject({ response: { success: true } });
		await expect(
			processWebhook(
				corsair,
				sign(raw, 'mock-harbor-secondary', 'sub-two'),
				raw,
			),
		).resolves.toMatchObject({ response: { success: true } });
		await expect(
			processWebhook(
				corsair,
				sign(second, 'mock-ridge-primary', 'sub-three'),
				second,
			),
		).resolves.toMatchObject({ response: { success: true } });
		await expect(
			processWebhook(
				corsair,
				sign(second, 'mock-harbor-primary', 'sub-three'),
				second,
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		await expect(
			processWebhook(corsair, sign(raw, 'mock-harbor-primary', 'sub-two'), raw),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		const old = sign(
			raw,
			'mock-harbor-primary',
			'sub-one',
			Math.floor(Date.now() / 1000) - 600,
		);
		await expect(processWebhook(corsair, old, raw)).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		await expect(
			processWebhook(
				corsair,
				{ 'X-Hail-Subscription': 'sub-one' },
				event,
				undefined,
				{ plugin: 'hail', hubVerified: true },
			),
		).resolves.toMatchObject({ response: { success: true } });
		expect(delivered).toHaveBeenCalledTimes(4);
		const data = delivered.mock.calls[3]?.[0];
		expect(data).toMatchObject({
			id: event.id,
			data: { id: 'em-uuid', spam_verdict: 'PASS' },
		});
		expect(JSON.stringify(data)).not.toMatch(
			/sender@|Re: invoice|X-Amz-Signature/,
		);
	} finally {
		db.cleanup();
	}
});

it('uses local webhook options independently when stored values are empty', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'hail', 'default');
		const corsair = createCorsair({
			plugins: [
				hail({
					webhookOrganizationId: event.organization_id,
					webhookSubscriptionId: 'sub-local',
					webhookSecret: 'mock-local-signing',
				}),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await corsair.hail.keys.issue_new_dek();
		await corsair.hail.keys.set_webhook_signature('mock-stored-signing');
		const raw = JSON.stringify(event);
		await expect(
			processWebhook(
				corsair,
				sign(raw, 'mock-stored-signing', 'sub-local'),
				raw,
			),
		).resolves.toMatchObject({ response: { success: true } });
		await expect(
			processWebhook(
				corsair,
				sign(raw, 'mock-local-signing', 'sub-local'),
				raw,
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	} finally {
		db.cleanup();
	}
});
