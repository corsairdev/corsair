import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { detrack } from './index';

const payload = {
	id: 'parcel-1',
	type: 'Delivery',
	do_number: 'DELIVERY-102',
	date: '2026-12-14',
	status: 'completed',
};
const headers = {
	'X-Corsair-Detrack-Account': 'harbor-account',
	'X-Corsair-Detrack-Token': 'mock-harbor-token',
};

it('routes delivery by account and verifies the token independently for each tenant', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'detrack', 'harbor');
		const delivered = jest.fn();
		const corsair = createCorsair({
			plugins: [
				detrack({
					webhookHooks: {
						jobs: {
							updated: {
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
		const harbor = corsair.withTenant('harbor').detrack.keys;
		const ridge = corsair.withTenant('ridge').detrack.keys;
		await harbor.issue_new_dek();
		await ridge.issue_new_dek();
		await harbor.set_webhook_account_id('harbor-account');
		await ridge.set_webhook_account_id('ridge-account');
		await harbor.set_webhook_signature('mock-harbor-token');
		await ridge.set_webhook_signature('mock-ridge-token');
		await expect(
			processWebhook(
				corsair,
				headers,
				JSON.stringify({
					...payload,
					address: '12 Sample Street',
					verification_code: 862451,
				}),
			),
		).resolves.toMatchObject({ response: { success: true } });
		await expect(
			processWebhook(
				corsair,
				{
					...headers,
					'X-Corsair-Detrack-Account': 'ridge-account',
				},
				payload,
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		await expect(
			processWebhook(
				corsair,
				{
					'X-Corsair-Detrack-Account': 'harbor-account',
				},
				payload,
				undefined,
				{ plugin: 'detrack', hubVerified: true },
			),
		).resolves.toMatchObject({ response: { success: true } });
		expect(delivered).toHaveBeenCalledTimes(2);
		expect(delivered).toHaveBeenCalledWith(payload);
	} finally {
		db.cleanup();
	}
});
