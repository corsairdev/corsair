import { createHmac, randomBytes } from 'node:crypto';
import { webhookContract, webhooks } from './webhooks';

it('requires an intact signed raw delivery and suppresses customer content', async () => {
	const rawBody = JSON.stringify({
		request_id: '550e8400-e29b-41d4-a716-446655440000',
		user_id: 'user-123',
		request_body: 'truncated-request-data',
		response_body: 'truncated-response-data',
	});
	const key = randomBytes(32);
	const secret = key.toString('hex');
	const headers = {
		'helicone-signature': createHmac('sha256', secret)
			.update(rawBody)
			.digest('hex'),
	};

	const req = {
		query: {},
		url: 'https://example.org',
		headers,
		rawBody,
		payload: JSON.parse(rawBody),
	};
	expect(await webhookContract.verify(req, secret)).toBe(true);
	expect(
		await webhookContract.verify({ ...req, rawBody: rawBody + ' ' }, secret),
	).toBe(false);
	expect(await webhookContract.eventName(req)).toBe('events.received');
	const ctx = { key: secret };
	expect(await webhooks.events.received.handler(ctx as never, req)).toEqual({
		success: true,
		data: { kind: 'notification' },
	});
});
