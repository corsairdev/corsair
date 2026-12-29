import { createHash } from 'node:crypto';
import type { CardlyContext } from './index';
import { cardly } from './index';
import { verifyCardly } from './webhooks/events';

const routingId = '11111111-1111-4111-8111-111111111111';
const otherId = '22222222-2222-4222-8222-222222222222';
const secret = 'unit-cardly-subscription-secret';
const plugin = cardly();
const payload = {
	id: 'delivery-1',
	event: 'contact.order.sent',
	metadata: { corsairRoutingId: routingId, privateNote: 'customer note' },
	data: {
		order: {
			id: 'order-1',
			status: 'sent',
			recipient: { address: '1 Example Road' },
		},
		contact: {
			id: 'contact-1',
			firstName: 'Sample',
			email: 'sample@example.com',
		},
	},
};
function signed(body = payload, at = Math.floor(Date.now() / 1000)) {
	const rawBody = JSON.stringify(body);
	const signature = createHash('md5')
		.update(`${secret}.${at}.${rawBody}`)
		.digest('hex');
	const headers = {
		'Cardly-Timestamp': String(at),
		'Cardly-Signatures': JSON.stringify([signature, '0'.repeat(32)]),
	};
	return { rawBody, headers, payload: body };
}
const ctx = {
	key: JSON.stringify({ routingId, secrets: ['old-secret', secret] }),
} as CardlyContext;

it('verifies the signing-guide digest over the exact bytes', () => {
	expect(
		verifyCardly(
			{
				headers: {
					'Cardly-Timestamp': '1234567890',
					'Cardly-Signatures': '["6ef4f0658ff7bb880fc3ae0cf7db3b2a"]',
				},
				rawBody: '{"test":true}',
				payload: { test: true },
			},
			['secretabc'],
			1234567890000,
		),
	).toBe(true);
});

it('routes using signed metadata and returns only event identifiers and status', async () => {
	const request = signed();
	expect(
		plugin.pluginWebhookMatcher?.({
			headers: request.headers,
			body: request.rawBody,
		}),
	).toBe(true);
	expect(
		plugin.pluginTenantWebhookMatcher?.({
			headers: request.headers,
			body: request.rawBody,
		}),
	).toEqual({ linkType: 'routing_id', externalId: routingId });
	await expect(
		plugin.webhooks!.orders.sent.handler(ctx, request),
	).resolves.toEqual({
		success: true,
		data: {
			id: 'delivery-1',
			type: 'contact.order.sent',
			data: {
				order: { id: 'order-1', status: 'sent' },
				contact: { id: 'contact-1' },
			},
		},
	});
});

it('rejects altered raw bodies, expired timestamps, and routing IDs for another tenant', async () => {
	const requests = [
		{ ...signed(), rawBody: signed().rawBody + ' ' },
		signed(payload, Math.floor(Date.now() / 1000) - 301),
		signed({
			...payload,
			metadata: { ...payload.metadata, corsairRoutingId: otherId },
		}),
		{ ...signed(), headers: {} },
	];
	for (const request of requests)
		await expect(
			plugin.webhooks!.orders.sent.handler(ctx, request),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
});

it('accepts a Hub-verified delivery with its Cardly topic and metadata', async () => {
	await expect(
		plugin.webhooks!.orders.sent.handler(
			{ ...ctx, key: '' },
			{
				payload,
				headers: {},
				hubVerified: true,
			},
		),
	).resolves.toMatchObject({ success: true });
});

it('loads a signing secret under a Cardly-issued subscription ID', async () => {
	const keyBuilder = plugin.keyBuilder!;
	const key = await keyBuilder(
		{
			keys: {
				get_routing_id: async () => routingId,
				get_webhook_secrets: async () =>
					JSON.stringify({ 'd2e2f6e6-9802-bae0-bae0-fa980241db73': secret }),
			},
		} as Parameters<typeof keyBuilder>[0],
		'webhook',
	);
	await expect(
		plugin.webhooks!.orders.sent.handler({ ...ctx, key }, signed()),
	).resolves.toMatchObject({ success: true });
});
