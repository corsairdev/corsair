import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { lightspeedretail } from '../index';
import {
	matchLightspeedRetailTenantWebhook,
	matchLightspeedRetailWebhook,
} from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so the retry has to
// route without them.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	'x-signature': `signature=${'a'.repeat(64)}, algorithm=HMAC-SHA256`,
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

it.each([
	['product.update', 'product.update'],
	['inventory.update', 'inventory.update'],
	['consignment.send', 'consignment.send'],
	['consignment.receive', 'consignment.receive'],
	['sale.update', 'sale.update'],
	['customer.update', 'customer.update'],
	['register_closure.create', 'registerClosure.create'],
])(
	'routes a Hub retry of %s that carries no signature headers',
	async (type, action) => {
		const result = await processWebhook(
			createCorsair({
				plugins: [lightspeedretail({ retailerId: 'retailer-1' })],
			}),
			retryHeaders,
			JSON.stringify({
				type,
				retailer_id: 'retailer-1',
				payload: JSON.stringify({ id: 'record-1' }),
			}),
			undefined,
			{ plugin: 'lightspeedretail', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'lightspeedretail',
			action,
			response: { success: true },
		});
	},
);

it('reads the retailer from a Hub retry so a linked tenant still resolves', () => {
	const request = {
		headers: retryHeaders,
		body: JSON.stringify({
			type: 'sale.update',
			retailer_id: 'retailer-2',
			payload: JSON.stringify({ id: 'record-1' }),
		}),
	};
	expect(matchLightspeedRetailTenantWebhook(request)).toEqual({
		linkType: 'retailer_id',
		externalId: 'retailer-2',
	});
	// Direct deliveries, which core screens without a plugin hint, still need the signature.
	expect(matchLightspeedRetailWebhook(request)).toBe(false);
});
