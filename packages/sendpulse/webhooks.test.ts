import { createHmac } from 'node:crypto';
import {
	matchWebhook,
	sendpulseWebhookSchemas,
	webhookContract,
} from './webhooks';

it('authenticates exact bytes and discards private content', () => {
	const secret = Buffer.alloc(24, 6).toString('hex');
	const payload = {
		event_type: 'test',
		data: { email: 'private', message: 'private' },
	};
	const rawBody = JSON.stringify(payload, null, 2);
	const signature =
		'sha256=' + createHmac('sha256', secret).update(rawBody).digest('hex');
	const request = {
		rawBody,
		headers: { 'X-Signature': signature },
		url: 'https://example.org',
		query: {},
	};
	expect(matchWebhook({ ...request, body: payload })).toBe(true);
	expect(
		matchWebhook({
			...request,
			body: payload,
			headers: { 'X-Signature': 'other-provider' },
		}),
	).toBe(false);
	expect(webhookContract.verify(request, secret)).toBe(true);
	expect(webhookContract.eventName(request)).toBe('events.received');
	expect(
		sendpulseWebhookSchemas['events.received'].payload.parse(payload),
	).toEqual({ received: true });
	expect(
		webhookContract.verify(
			{ ...request, rawBody: JSON.stringify(payload) },
			secret,
		),
	).toBe(false);
	expect(webhookContract.verify(request, 'wrong')).toBe(false);
	expect(
		webhookContract.verify(
			{ ...request, headers: { 'X-Signature': [signature, signature] } },
			secret,
		),
	).toBe(false);
});
