import { createHmac } from 'node:crypto';
import type { BigCommerceContext } from '../index';
import examples from './examples.json';
import {
	bigcommerceWebhookSchemas,
	bigcommerceWebhooks,
	matchBigCommerceWebhook,
} from './index';
import { scopes } from './scopes';

const secret = 'fixture-client-secret';
const now = Math.floor(Date.now() / 1000);
const id = 'fixture-delivery';

function signed(rawBody: string, timestamp = now) {
	const signature = createHmac('sha256', secret)
		.update(`${id}.${timestamp}.${rawBody}`)
		.digest('base64');
	return {
		'Webhook-Id': id,
		'Webhook-Timestamp': String(timestamp),
		'Webhook-Signature': `v1,${signature}`,
	};
}

const ctx = { key: secret } as BigCommerceContext;

describe('BigCommerce HTTPS webhooks', () => {
	it.each(Object.keys(scopes) as (keyof typeof scopes)[])(
		'authenticates and parses %s',
		async (name) => {
			const payload = {
				scope: scopes[name].replace('{channel_id}', '42'),
				store_id: '123',
				data: examples[name],
				hash: 'fixture-hash',
				created_at: now,
				producer: 'stores/test123',
			};
			const rawBody = JSON.stringify(payload, null, 1);
			const headers = signed(rawBody);
			const handler = bigcommerceWebhooks.events[name];
			expect(matchBigCommerceWebhook({ headers, body: rawBody })).toBe(true);
			expect(handler.match({ headers, body: payload })).toBe(true);
			expect(
				bigcommerceWebhookSchemas[`events.${name}`]?.payload.safeParse(payload)
					.success,
			).toBe(true);
			await expect(
				handler.handler(ctx, { headers, payload, rawBody }),
			).resolves.toEqual({ success: true, data: payload });
			await expect(
				handler.handler(ctx, { headers, payload, rawBody: rawBody + ' ' }),
			).resolves.toMatchObject({ success: false, statusCode: 401 });
			await expect(
				handler.handler(ctx, {
					headers: signed(rawBody, now - 301),
					payload,
					rawBody,
				}),
			).resolves.toMatchObject({ success: false, statusCode: 401 });
		},
	);
});
