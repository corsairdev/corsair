import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { agiloft, agiloftWebhookChallenge } from './index';

const headers = (secret: string) => ({
	Authorization: `Bearer ${secret}`,
	'Verification-Code': 'sample-challenge',
});
const query = (tenantId: string) => ({ agiloft: 'events', tenantId });
const payload = {
	id: 101,
	table: 'contract',
	event_type: 'Update',
	email: 'owner@example.com',
	nested: {
		password: 'mock-private',
		contact_full_name0: 'Fixture Contact',
		status: 'active',
		alert: 'Contact owner@example.com',
	},
};

it('returns the documented verification header', () => {
	const result = agiloftWebhookChallenge('sample-challenge');
	expect(result.status).toBe(200);
	expect(result.headers.get('verification-code')).toBe('sample-challenge');
	expect(agiloftWebhookChallenge('').status).toBe(400);
});

it('uses the named tenant secret and echoes verification only on authenticated delivery', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'agiloft', 'default');
		const observed = jest.fn();
		const corsair = createCorsair({
			plugins: [
				agiloft({
					webhookSecret: 'mock-default-option',
					webhookHooks: {
						records: {
							receive: {
								after: async (ctx, result) => {
									observed(ctx.tenantId, result.data);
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
		await expect(
			processWebhook(
				corsair,
				headers('mock-default-option'),
				payload,
				query('default'),
			),
		).resolves.toMatchObject({
			action: 'records.receive',
			response: { success: true },
			responseHeaders: { 'Verification-Code': 'sample-challenge' },
		});
		await expect(
			processWebhook(
				corsair,
				headers('mock-default-option'),
				payload,
				query('other'),
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 403 } });
		for (const tenant of ['default', 'other']) {
			const keys = corsair.withTenant(tenant).agiloft.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_signature(`mock-${tenant}-saved`);
			await expect(
				processWebhook(
					corsair,
					headers(`mock-${tenant}-saved`),
					payload,
					query(tenant),
				),
			).resolves.toMatchObject({ response: { success: true } });
			expect(observed).toHaveBeenLastCalledWith(tenant, {
				id: 101,
				table: 'contract',
				event_type: 'Update',
				nested: { status: 'active', alert: 'Contact [REDACTED]' },
			});
		}
		await expect(
			processWebhook(
				corsair,
				headers('mock-default-option'),
				payload,
				query('default'),
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 403 } });
		await expect(
			processWebhook(
				corsair,
				headers('mock-default-saved'),
				payload,
				query('other'),
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 403 } });
		expect(observed).toHaveBeenCalledTimes(3);
	} finally {
		db.cleanup();
	}
});
