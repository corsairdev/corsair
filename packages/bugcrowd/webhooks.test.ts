import { createHmac, randomBytes } from 'node:crypto';
import { webhookContract, webhooks } from './webhooks';

it('requires an intact signed raw delivery and suppresses customer content', async () => {
	const rawBody = JSON.stringify({
		data: { type: 'event', attributes: { key: 'submission.created' } },
	});
	const key = randomBytes(32);
	const secret = key.toString('hex');
	const headers = {
		'x-bugcrowd-digest':
			'sha256=' + createHmac('sha256', secret).update(rawBody).digest('hex'),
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
