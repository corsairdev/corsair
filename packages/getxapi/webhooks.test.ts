import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { getxapi } from './index';

const payload = {
	type: 'tweet',
	delivery_id: '3f1c8a2e-4b7d-4c19-9e5a-8d2f6b1c0a34',
	tweet: {
		id: '1815432109876543210',
		text: 'Shipping something today.',
		createdAt: '2026-07-26T09:14:22.000Z',
		isReply: false,
		isQuote: false,
	},
};
const raw = JSON.stringify(payload);
const sign = (
	body: string,
	secret: string,
	time = Math.floor(Date.now() / 1000),
) => ({
	'X-GetXAPI-Signature': `t=${time},v1=${createHmac('sha256', secret)
		.update(time + '.' + body)
		.digest('hex')}`,
	'X-GetXAPI-Delivery-Id': payload.delivery_id,
});

it('routes signed deliveries through account storage and rejects cross-tenant and cross-destination signatures', async () => {
	const db = createTestDatabase();
	const after = jest.fn();
	try {
		await createIntegrationAndAccount(db.db, 'getxapi', 'harbor');
		const corsair = createCorsair({
			plugins: [getxapi({ webhookHooks: { posts: { received: { after } } } })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		for (const tenant of ['harbor', 'ridge']) {
			const keys = corsair.withTenant(tenant).getxapi.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_account_id(tenant);
			await keys.set_webhook_signing_keys(
				JSON.stringify({
					primary: `mock-${tenant}`,
					secondary: `mock-${tenant}-secondary`,
				}),
			);
		}
		const headers = sign(raw, 'mock-harbor');
		await expect(
			processWebhook(corsair, headers, raw, {
				account: 'harbor',
				destination: 'primary',
			}),
		).resolves.toMatchObject({
			action: 'posts.received',
			response: { success: true },
		});
		await expect(
			processWebhook(corsair, headers, raw, {
				account: 'ridge',
				destination: 'primary',
			}),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		await expect(
			processWebhook(corsair, headers, raw, {
				account: 'harbor',
				destination: 'secondary',
			}),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		expect(after).toHaveBeenCalledWith(
			expect.anything(),
			expect.objectContaining({ data: payload }),
			undefined,
		);
	} finally {
		db.cleanup();
	}
});

it('uses standalone route options and blocks expired or modified events before a user hook', async () => {
	const before = jest.fn((ctx, args) => ({ ctx, args, continue: true }));
	const corsair = createCorsair({
		plugins: [
			getxapi({
				webhookAccountId: 'harbor',
				webhookSigningKeys: { primary: 'mock-harbor' },
				webhookHooks: { posts: { received: { before } } },
			}),
		],
	});
	const query = { account: 'harbor', destination: 'primary' };
	await expect(
		processWebhook(corsair, sign(raw, 'mock-harbor'), raw + ' ', query),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
	await expect(
		processWebhook(
			corsair,
			sign(raw, 'mock-harbor', Math.floor(Date.now() / 1000) - 600),
			raw,
			query,
		),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
	expect(before).not.toHaveBeenCalled();
	await expect(
		processWebhook(corsair, sign(raw, 'mock-harbor'), raw, query),
	).resolves.toMatchObject({ response: { success: true } });
	expect(before).toHaveBeenCalledTimes(1);
});

it('recognizes a test delivery and accepts a Hub-verified retry with stripped signing headers', async () => {
	const corsair = createCorsair({ plugins: [getxapi()] });
	const test = {
		type: 'test',
		delivery_id: payload.delivery_id,
		message: 'GetXAPI webhook test',
		timestamp: '2026-07-26T09:14:22.000Z',
	};
	await expect(
		processWebhook(corsair, {}, test, undefined, {
			plugin: 'getxapi',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'monitoring.tested',
		response: { success: true },
	});
});
