import { createHmac } from 'node:crypto';
import { nylasWebhookSchemas, webhookContract } from './webhooks';

it('verifies raw JSON, acknowledges challenges and discards email and contact data', () => {
	const key = Buffer.alloc(25, 3).toString('hex');
	const receipt = { type: 'message.created', id: 'evt_1', time: 1700000000 };
	const payload = {
		...receipt,
		data: { object: { body: 'private', sender: 'private' } },
	};
	const rawBody = JSON.stringify(payload);
	const signature = createHmac('sha256', key).update(rawBody).digest('hex');
	const req = {
		headers: { 'X-Nylas-Signature': signature },
		url: 'https://example.com',
		rawBody,
		query: {},
	};
	expect(webhookContract.verify(req, key)).toBe(true);
	expect(webhookContract.verify(req, 'wrong')).toBe(false);
	expect(webhookContract.verify({ ...req, rawBody: rawBody + ' ' }, key)).toBe(
		false,
	);
	expect(webhookContract.eventName(req)).toBe('events.received');
	expect(nylasWebhookSchemas['events.received'].payload.parse(payload)).toEqual(
		receipt,
	);
	expect(
		webhookContract.handshake({
			...req,
			rawBody: '',
			query: { challenge: 'test' },
		}),
	).toMatchObject({ status: 200, body: 'test' });
});
