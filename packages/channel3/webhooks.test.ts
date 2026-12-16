import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { channel3 } from './index';

const key = Buffer.alloc(32, 7);
const secret = `whsec_${key.toString('base64')}`;
const legacy = {
	type: 'price.changed',
	canonical_product_id: 'mock-product',
	old_price: 20,
	new_price: 18,
	currency: 'USD',
	buy_url: 'https://merchant.example/product',
	timestamp: '2026-11-21T22:15:06.000Z',
};
const common = {
	id: 'mock-event',
	timestamp: legacy.timestamp,
	data: {
		subscription_id: 'mock-subscription',
		subject: {
			product_id: 'mock-product',
			domain: 'merchant.example',
			locale: { language: 'en', country: 'US', currency: 'USD' },
		},
	},
};
const currentPrice = { price: 18, currency: 'USD' };

function signed(
	raw: string,
	signingKey = key,
	timestamp = Math.floor(Date.now() / 1000),
) {
	const id = 'mock-svix-message';
	const signature = createHmac('sha256', signingKey)
		.update(`${id}.${timestamp}.${raw}`)
		.digest('base64');
	return {
		'Svix-Id': id,
		'Svix-Timestamp': String(timestamp),
		'Svix-Signature': `v2,abc v1,${signature}`,
	};
}

it('verifies the raw body and rejects changed contents and stale timestamps', async () => {
	const corsair = createCorsair({
		plugins: [channel3({ webhookSecret: secret })],
	});
	const raw = JSON.stringify({ ...legacy, email: 'mock@example.test' });
	await expect(
		processWebhook(corsair, signed(raw), raw),
	).resolves.toMatchObject({
		action: 'prices.changed',
		response: { success: true },
		body: legacy,
	});
	const result = await processWebhook(corsair, signed(raw), raw);
	expect(result?.body).not.toHaveProperty('email');
	await expect(
		processWebhook(corsair, signed(raw), raw.replace('20', '21')),
	).resolves.toMatchObject({
		response: { statusCode: 401 },
	});
	await expect(
		processWebhook(corsair, signed(raw, key, 1), raw),
	).resolves.toMatchObject({
		response: { statusCode: 401 },
	});
});

it.each([
	[
		'offer.price.changed',
		'offers.priceChanged',
		{ previous: { price: 20, currency: 'USD' }, current: currentPrice },
	],
	[
		'offer.availability.changed',
		'offers.availabilityChanged',
		{ previous: 'OutOfStock', current: 'InStock' },
	],
	...['created', 'deleted'].map(
		(action) =>
			[
				`offer.${action}`,
				`offers.${action}`,
				{
					offer: {
						url: legacy.buy_url,
						domain: 'merchant.example',
						price: currentPrice,
						availability: 'InStock',
					},
				},
			] as const,
	),
] as const)(
	'routes %s through trusted Hub replay',
	async (type, action, data) => {
		const corsair = createCorsair({ plugins: [channel3()] });
		await expect(
			processWebhook(
				corsair,
				{},
				{
					...common,
					type,
					data: { ...common.data, ...data },
				},
				undefined,
				{ plugin: 'channel3', hubVerified: true },
			),
		).resolves.toMatchObject({
			action,
			response: { success: true },
		});
	},
);

it('binds the endpoint secret to the selected tenant, including shared product IDs', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'channel3', 'channel-tenant');
		const corsair = createCorsair({
			plugins: [channel3({ webhookSecret: secret })],
			database: db.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const tenantKey = Buffer.alloc(32, 9);
		const { keys } = corsair.withTenant('channel-tenant').channel3;
		await keys.issue_new_dek();
		await keys.set_webhook_secret(`whsec_${tenantKey.toString('base64')}`);
		const raw = JSON.stringify(legacy);
		await expect(
			processWebhook(corsair, signed(raw, tenantKey), raw, {
				tenantId: 'channel-tenant',
			}),
		).resolves.toMatchObject({
			action: 'prices.changed',
			response: { success: true },
		});
		await expect(
			processWebhook(corsair, signed(raw), raw, { tenantId: 'channel-tenant' }),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
	} finally {
		db.cleanup();
	}
});

it('runs a caller hook only after verifying the Svix signature', async () => {
	const before = jest.fn().mockImplementation((ctx, args) => ({ ctx, args }));
	const corsair = createCorsair({
		plugins: [
			channel3({
				webhookSecret: secret,
				webhookHooks: { prices: { changed: { before } } },
			}),
		],
	});
	const raw = JSON.stringify(legacy);
	await expect(
		processWebhook(corsair, signed(raw, Buffer.alloc(32, 8)), raw),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
	expect(before).not.toHaveBeenCalled();
	await expect(
		processWebhook(corsair, signed(raw), raw),
	).resolves.toMatchObject({ response: { success: true } });
	expect(before).toHaveBeenCalledTimes(1);
});
