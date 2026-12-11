import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { walmart } from './index';

function event(partnerId: string) {
	return JSON.stringify(
		{
			source: {
				eventType: 'REPORT_STATUS',
				eventId: '03d34580-61d4-11ea-9e23-cd38810ff7cd',
				eventTime: '2026-12-11T00:00:00Z',
			},
			payload: { partnerId, requestStatus: 'READY' },
		},
		null,
		2,
	);
}

function sign(
	body: string,
	secret: string,
	encoding: 'hex' | 'base64' = 'hex',
) {
	return {
		'X-Corsair-Walmart-Signature': createHmac('sha256', secret)
			.update(body)
			.digest(encoding),
	};
}

it('uses the webhook secret for the seller identified by the signed body', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'walmart', 'seller-a');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'walmart-account-b',
				tenant_id: 'seller-b',
				integration_id: 'walmart-integration',
				config: {},
				created_at: now,
				updated_at: now,
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [walmart()],
			database: db.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
		});
		for (const [tenant, partnerId, encoding] of [
			['seller-a', '12300014482', 'hex'],
			['seller-b', '10902014482', 'base64'],
		] as const) {
			const { keys } = corsair.withTenant(tenant).walmart;
			await keys.issue_new_dek();
			await keys.set_webhook_partner_id(partnerId);
			await keys.set_webhook_signature(`mock-${tenant}`);
			const raw = event(partnerId);
			await expect(
				processWebhook(corsair, sign(raw, `mock-${tenant}`, encoding), raw),
			).resolves.toMatchObject({
				action: 'reports.statusChanged',
				response: { success: true },
			});
		}
		const raw = event('10902014482');
		await expect(
			processWebhook(corsair, sign(raw, 'mock-seller-a'), raw),
		).resolves.toMatchObject({
			response: { statusCode: 401 },
		});
		await expect(
			processWebhook(
				corsair,
				sign(raw, 'mock-seller-b'),
				raw.replace('READY', 'ERROR'),
			),
		).resolves.toMatchObject({
			response: { statusCode: 401 },
		});
	} finally {
		db.cleanup();
	}
});

it('recognizes a trusted Hub retry from the event body', async () => {
	const corsair = createCorsair({ plugins: [walmart()] });
	await expect(
		processWebhook(corsair, {}, event('12300014482'), undefined, {
			plugin: 'walmart',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'reports.statusChanged',
		response: { success: true },
	});
});
