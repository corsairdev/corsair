import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { coros } from './index';
import { verifyCorosSignature } from './webhooks';

const signing = 'ABC1234567890abc';
const query = {
	timestamp: '1797044512',
	nonce: 'mockNonceabc',
	signature: '1092092cc49ce28ba5baacb73b71ca3fdeb71043',
};
const sports = {
	sportDataList: [
		{
			openId: 'runner-1',
			labelId: 'activity-1',
			mode: 8,
			fitUrl: 'https://sample.example.com/secret.fit?sig=masked',
		},
		{ openId: 'runner-2', labelId: 'activity-2', mode: 8 },
	],
};
const measurements = {
	batchDailyList: [
		{ openId: 'runner-3', dailyList: [{ happenDay: 20261212, ppgHrv: 50 }] },
	],
};

it('verifies the documented sorted signing parameters and rejects repeated values', () => {
	expect(verifyCorosSignature(query, signing)).toBe(true);
	expect(
		verifyCorosSignature(
			{ ...query, nonce: ['mockNonceabc', 'other'] },
			signing,
		),
	).toBe(false);
	expect(verifyCorosSignature(query, 'OTHER123456789abc')).toBe(false);
});

it('keeps application batches in their configured tenants and strips raw data', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'coros', 'town');
		const received = jest.fn();
		const corsair = createCorsair({
			plugins: [
				coros({
					webhookHooks: {
						workouts: {
							received: {
								after: async (_ctx, result) => {
									received(result.data);
								},
							},
						},
						daily: {
							received: {
								after: async (_ctx, result) => {
									received(result.data);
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
		const one = corsair.withTenant('town').coros.keys;
		const two = corsair.withTenant('county').coros.keys;
		await one.issue_new_dek();
		await two.issue_new_dek();
		await one.set_workout_webhook_client_id('town-sports');
		await one.set_workout_webhook_secret('town-webhook-secret');
		await one.set_webhook_signing_token(signing);
		await two.set_daily_webhook_client_id('county-daily');
		await two.set_daily_webhook_secret('county-webhook-secret');
		await two.set_webhook_signing_token(signing);
		await expect(
			processWebhook(
				corsair,
				{
					client: 'town-sports',
					secret: 'town-webhook-secret',
				},
				sports,
				query,
			),
		).resolves.toMatchObject({
			response: {
				success: true,
				result: '0000',
				message: 'OK',
			},
		});
		await expect(
			processWebhook(
				corsair,
				{
					client: 'county-daily',
					secret: 'county-webhook-secret',
				},
				measurements,
				query,
			),
		).resolves.toMatchObject({ response: { success: true } });
		await expect(
			processWebhook(
				corsair,
				{
					client: 'county-daily',
					secret: 'town-webhook-secret',
				},
				measurements,
				query,
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		expect(received.mock.calls).toEqual([
			[
				{
					sportDataList: [
						{ openId: 'runner-1', labelId: 'activity-1', mode: 8 },
						{ openId: 'runner-2', labelId: 'activity-2', mode: 8 },
					],
				},
			],
			[
				{
					batchDailyList: [
						{ openId: 'runner-3', dailyList: [{ happenDay: 20261212 }] },
					],
				},
			],
		]);
	} finally {
		db.cleanup();
	}
});
