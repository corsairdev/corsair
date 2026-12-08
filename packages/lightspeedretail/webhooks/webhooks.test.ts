import { createHmac } from 'node:crypto';
import type { LightspeedRetailContext } from '../index';
import {
	lightspeedretailWebhooks,
	matchLightspeedRetailTenantWebhook,
} from './index';

const key = 'fixture-app-secret';
const ctx = {
	key,
	tenantId: 'default',
	options: { retailerId: '00000000-0001-0001-0001-000000000001' },
} as LightspeedRetailContext;
const { product, inventory, consignment, sale, customer, registerClosure } =
	lightspeedretailWebhooks;

it.each([
	['product.update', product.update],
	['inventory.update', inventory.update],
	['consignment.send', consignment.send],
	['consignment.receive', consignment.receive],
	['sale.update', sale.update],
	['customer.update', customer.update],
	['register_closure.create', registerClosure.create],
] as const)(
	'verifies the unmodified form body for %s',
	async (topic, handler) => {
		const retailer_id = '00000000-0001-0001-0001-000000000001';
		const payload = {
			id: 'd5ea9f64-40c3-8e43-b314-a5aaf7e80e73',
			count: 5,
			version: 1173,
		};
		const rawBody = new URLSearchParams({
			type: topic,
			retailer_id,
			domain_prefix: 'weggieincl',
			payload: JSON.stringify(payload),
		}).toString();
		const digest = createHmac('sha256', key).update(rawBody).digest('base64');
		const headers = {
			'X-Signature': `signature=${digest},algorithm=HMAC-SHA256`,
		};
		expect(
			matchLightspeedRetailTenantWebhook({ headers, body: rawBody }),
		).toEqual({ linkType: 'retailer_id', externalId: retailer_id });
		expect(handler.match({ headers, body: rawBody })).toBe(true);
		const data = {
			type: topic,
			retailer_id,
			domain_prefix: 'weggieincl',
			payload,
		};
		const other = {
			...ctx,
			options: { retailerId: '00000000-0001-0001-0001-000000000002' },
		};
		await expect(
			handler.handler(other, { headers, payload: data, rawBody }),
		).resolves.toMatchObject({ success: false, statusCode: 403 });
		await expect(
			handler.handler(ctx, { headers, payload: data, rawBody }),
		).resolves.toEqual({ success: true, data });
		const deliveredFromHub = await handler.handler(
			{ ...ctx, key: undefined } as unknown as LightspeedRetailContext,
			{
				hubVerified: true,
				headers: {},
				payload: data,
			},
		);
		expect(deliveredFromHub).toMatchObject({ success: true, data });
		expect(deliveredFromHub?.statusCode ?? 200).toBe(200);
		await expect(
			handler.handler(ctx, {
				headers,
				payload: data,
				rawBody: rawBody + '&ignored=yes',
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	},
);
