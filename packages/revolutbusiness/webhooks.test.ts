import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { revolutbusiness } from './index';

const raw =
	'{"data":{"id":"645a7696-22f3-aa47-9c74-cbae0449cc46","new_state":"completed","old_state":"pending","request_id":"app_charges-9f5d5eb3-1e06-46c5-b1c0-3914763e0bcb"},"event":"TransactionStateChanged","timestamp":"2023-05-09T16:36:38.028960Z"}';

function sign(secret: string, timestamp = String(Date.now())) {
	const signature = createHmac('sha256', secret)
		.update(`v1.${timestamp}.${raw}`)
		.digest('hex');
	return {
		'Revolut-Request-Timestamp': timestamp,
		'Revolut-Signature': `v1=${signature}`,
	};
}

it('verifies both tenant callbacks using their subscription secrets and rejects a replay', async () => {
	const database = createTestDatabase();
	try {
		await createIntegrationAndAccount(
			database.db,
			'revolutbusiness',
			'ledger-a',
		);
		const now = new Date();
		await database.db
			.insertInto('corsair_accounts')
			.values({
				id: 'revolutbusiness-account-b',
				tenant_id: 'ledger-b',
				integration_id: 'revolutbusiness-integration',
				created_at: now,
				updated_at: now,
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [revolutbusiness()],
			database: database.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
		});
		for (const tenant of ['ledger-a', 'ledger-b']) {
			const { keys } = corsair.withTenant(tenant).revolutbusiness;
			await keys.issue_new_dek();
			await keys.set_webhook_route(tenant);
			await keys.set_webhook_signature(
				JSON.stringify({
					bank: [`mock-${tenant}`],
					other: [`mock-other-${tenant}`],
				}),
			);
		}
		const delivery = (
			route: string,
			secret: string,
			timestamp?: string,
			subscription = 'bank',
		) =>
			processWebhook(corsair, sign(secret, timestamp), raw, {
				revolutRoute: route,
				revolutSubscription: subscription,
			});
		await expect(delivery('ledger-a', 'mock-ledger-a')).resolves.toMatchObject({
			action: 'transactions.stateChanged',
			response: { success: true },
		});
		await expect(delivery('ledger-b', 'mock-ledger-b')).resolves.toMatchObject({
			response: { success: true },
		});
		await expect(delivery('ledger-b', 'mock-ledger-a')).resolves.toMatchObject({
			response: { statusCode: 401 },
		});
		await expect(
			delivery('ledger-b', 'mock-ledger-b', undefined, 'other'),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		await expect(
			delivery('ledger-a', 'mock-ledger-a', '1683650202360'),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
	} finally {
		database.cleanup();
	}
});

it('matches a Hub-verified retry without its stripped signature headers', async () => {
	const corsair = createCorsair({ plugins: [revolutbusiness()] });
	await expect(
		processWebhook(corsair, {}, raw, undefined, {
			plugin: 'revolutbusiness',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'transactions.stateChanged',
		response: { success: true },
	});
});
