import type { WebhookContractRequest } from 'corsair/core';
import { keapWebhookContract } from './index';

const SECRET = 'hook-secret-1';
const request = (
	over: Partial<WebhookContractRequest> = {},
): WebhookContractRequest => ({
	headers: {},
	rawBody: JSON.stringify({
		event_key: 'contact.add',
		object_type: 'contact',
		object_keys: [{ id: 1 }],
	}),
	query: { secret: SECRET },
	url: 'https://hub.example/wh/keap/sub',
	...over,
});

describe('keapWebhookContract', () => {
	it('verifies a delivery whose URL carries the secret', async () => {
		expect(await keapWebhookContract.verify(request(), SECRET)).toBe(true);
	});

	it('refuses a missing or wrong secret', async () => {
		expect(
			await keapWebhookContract.verify(request({ query: {} }), SECRET),
		).toBe(false);
		expect(
			await keapWebhookContract.verify(
				request({ query: { secret: 'nope' } }),
				SECRET,
			),
		).toBe(false);
	});

	it('echoes X-Hook-Secret only for a handshake that carries the secret', () => {
		const handshake = request({
			headers: { 'x-hook-secret': 'abc' },
			rawBody: '',
		});
		expect(keapWebhookContract.handshake?.(handshake, SECRET)).toEqual({
			status: 200,
			headers: { 'X-Hook-Secret': 'abc' },
		});
		expect(
			keapWebhookContract.handshake?.({ ...handshake, query: {} }, SECRET),
		).toMatchObject({ status: 401 });
	});

	it('does not take an event for a handshake', () => {
		expect(keapWebhookContract.handshake?.(request(), SECRET)).toBeNull();
	});

	it('names events by the plugin tree path', () => {
		expect(keapWebhookContract.eventName(request())).toBe('contact.add');
		const payment = request({
			rawBody: JSON.stringify({
				event_key: 'invoice.payment.add',
				object_keys: [],
			}),
		});
		expect(keapWebhookContract.eventName(payment)).toBe('invoicePayment.add');
		const stage = request({
			rawBody: JSON.stringify({
				event_key: 'opportunity.stage_move',
				object_keys: [],
			}),
		});
		expect(keapWebhookContract.eventName(stage)).toBe('opportunity.stageMove');
		expect(
			keapWebhookContract.eventName(request({ rawBody: '{"x":1}' })),
		).toBeNull();
	});
});
