import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { etsy } from '../index';
import type { EtsyWebhookEvent } from './index';
import { ETSY_WEBHOOK_EVENTS } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so a retry has to
// route and succeed without the signature, and with no key resolved.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	'webhook-id': 'msg_2zNZ8aRk',
	'webhook-timestamp': '1765209600',
	'webhook-signature': `v1,${Buffer.from('a'.repeat(32)).toString('base64')}`,
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

const API = 'https://api.etsy.com/v3/application/shops/12345678';
const extras: Record<EtsyWebhookEvent, Record<string, unknown>> = {
	'order.paid': { resource_url: `${API}/receipts/2879404151` },
	'order.canceled': { resource_url: `${API}/receipts/2879404152` },
	'order.shipped': { resource_url: `${API}/receipts/2879404153` },
	'order.delivered': { resource_url: `${API}/receipts/2879404154` },
	'listing.created': {
		resource_url: `${API}/listings/192837465?includes=Images,Personalization`,
		listing_id: '192837465',
	},
	'listing.updated': {
		resource_url: `${API}/listings/192837466?includes=Images,Personalization`,
		listing_id: '192837466',
	},
	'listing.deleted': {
		resource_url: `${API}/listings/192837467?includes=Images,Personalization`,
		listing_id: '192837467',
	},
	'inventory.created': {
		resource_url: `${API}/listings/192837465/products/9876543210`,
		listing_id: '192837465',
		product_id: '9876543210',
	},
	'inventory.updated': {
		resource_url: `${API}/listings/192837465/products/9876543211`,
		listing_id: '192837465',
		product_id: '9876543211',
	},
	'inventory.deleted': {
		resource_url: `${API}/listings/192837465/products/9876543212`,
		listing_id: '192837465',
		product_id: '9876543212',
	},
	'inventory.out_of_stock': {
		resource_url: `${API}/listings/192837465/products/9876543213`,
		listing_id: '192837465',
		product_id: '9876543213',
	},
};

it('keeps no signature header on a Hub retry', () => {
	expect(Object.keys(retryHeaders)).toEqual([
		'content-type',
		'webhook-id',
		'webhook-timestamp',
	]);
});

// An oauth_2 account whose first call linked shop 12345678 for Etsy user
// 88001234: the webhook checks the delivery names that shop.
async function linkedCorsair(shopId = '12345678') {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'etsy', 'default');
	const corsair = createCorsair({
		plugins: [etsy()],
		database: testDb.db,
		kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
	});
	await corsair.etsy.keys.issue_new_dek();
	await corsair.etsy.keys.set_access_token('88001234.tokentail');
	await corsair.etsy.keys.set_shop_id(shopId);
	await corsair.etsy.keys.set_shop_link(`88001234:${shopId}`);
	return { corsair, testDb };
}

it.each(Object.keys(extras) as EtsyWebhookEvent[])(
	'routes a Hub retry of %s that carries no signature header',
	async (event) => {
		const { corsair, testDb } = await linkedCorsair();
		try {
			const payload = {
				event_type: event,
				shop_id: '12345678',
				...extras[event],
			};
			const result = await processWebhook(
				corsair,
				retryHeaders,
				JSON.stringify(payload),
				undefined,
				{ plugin: 'etsy', hubVerified: true },
			);
			expect(result).toMatchObject({
				plugin: 'etsy',
				action: ETSY_WEBHOOK_EVENTS[event],
				response: { success: true },
			});
		} finally {
			testDb.cleanup();
		}
	},
);

it("refuses a Hub retry for a shop the account isn't linked to", async () => {
	const { corsair, testDb } = await linkedCorsair('87654321');
	try {
		const payload = {
			event_type: 'order.paid',
			shop_id: '12345678',
			...extras['order.paid'],
		};
		const result = await processWebhook(
			corsair,
			retryHeaders,
			JSON.stringify(payload),
			undefined,
			{ plugin: 'etsy', hubVerified: true },
		);
		expect(result.response).toMatchObject({ success: false, statusCode: 403 });
	} finally {
		testDb.cleanup();
	}
});
