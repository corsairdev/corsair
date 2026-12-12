import { createHmac } from 'node:crypto';
import type { WebhookContractRequest } from 'corsair/core';
import examples from './examples.json';
import { polarWebhookContract } from './index';

const KEY = Buffer.from('polar-test-key-0123456789abcdef!');
const SECRET = `whsec_${KEY.toString('base64')}`;
const body = JSON.stringify((examples as Record<string, object>)['order.paid']);

function signed(
	over: Partial<WebhookContractRequest> = {},
	now = Math.floor(Date.now() / 1000),
): WebhookContractRequest {
	const id = 'msg_1';
	const digest = createHmac('sha256', KEY)
		.update(`${id}.${now}.${body}`)
		.digest('base64');
	return {
		headers: {
			'webhook-id': id,
			'webhook-timestamp': String(now),
			'webhook-signature': `v1,${digest}`,
		},
		rawBody: body,
		query: {},
		url: 'https://hub.example/wh/polar/sub',
		...over,
	};
}

describe('polarWebhookContract', () => {
	it('verifies a Standard Webhooks signature made with the secret', async () => {
		expect(await polarWebhookContract.verify(signed(), SECRET)).toBe(true);
	});

	it('refuses another secret, a changed body and a stale timestamp', async () => {
		expect(
			await polarWebhookContract.verify(
				signed(),
				`whsec_${Buffer.from('x'.repeat(32)).toString('base64')}`,
			),
		).toBe(false);
		expect(
			await polarWebhookContract.verify(
				{ ...signed(), rawBody: `${body} ` },
				SECRET,
			),
		).toBe(false);
		const old = Math.floor(Date.now() / 1000) - 3600;
		expect(await polarWebhookContract.verify(signed({}, old), SECRET)).toBe(
			false,
		);
	});

	it('names the event by the plugin tree path', () => {
		expect(polarWebhookContract.eventName(signed())).toBe('order.paid');
		const seat = JSON.stringify({
			type: 'customer_seat.assigned',
			timestamp: 't',
			api_version: 'v',
			data: {},
		});
		expect(polarWebhookContract.eventName(signed({ rawBody: seat }))).toBe(
			'customerSeat.assigned',
		);
		expect(
			polarWebhookContract.eventName(signed({ rawBody: '{}' })),
		).toBeNull();
	});

	it('has no handshake', () => {
		expect(polarWebhookContract.handshake).toBeUndefined();
	});
});
