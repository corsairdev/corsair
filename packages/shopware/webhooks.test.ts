import { createHmac } from 'node:crypto';
import type { ShopwareContext } from './index';
import { webhooks } from './webhooks';

const event = {
	data: { event: 'order.written' },
	source: { eventId: 'a'.repeat(32) },
	timestamp: 1800000000,
};
const shop = 'https://shop.example.org';
const raw = JSON.stringify({
	...event,
	data: { ...event.data, payload: [{ private: 'customer' }] },
	source: { ...event.source, url: shop },
});
const sig = createHmac('sha256', 'fixture').update(raw).digest('hex');
const run = (rawBody: string, owner = shop, signature = sig) =>
	webhooks.events.receive.handler(
		{ key: owner + '\nfixture' } as ShopwareContext,
		{ headers: { 'shopware-shop-signature': signature }, rawBody, payload: {} },
	);
it('strips payloads and binds signed events to the configured origin', async () => {
	await expect(run(raw)).resolves.toEqual({ success: true, data: event });
	await expect(run(raw + ' ')).resolves.toMatchObject({ success: false });
	await expect(run(raw, 'https://other.example.org')).resolves.toMatchObject({
		success: false,
	});
	await expect(run(raw, shop, 'bad')).resolves.toMatchObject({
		success: false,
	});
});
