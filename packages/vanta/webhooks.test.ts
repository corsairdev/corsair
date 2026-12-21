import { createHmac, randomBytes } from 'node:crypto';
import { webhookContract, webhooks } from './webhooks';

it('requires an intact signed raw delivery and suppresses customer content', async () => {
	const rawBody = JSON.stringify({ questionnaire: { id: 'example' } });
	const key = randomBytes(32);
	const secret = 'whsec_' + key.toString('base64');
	const make = (ts: number) => ({
		'svix-id': 'msg_test',
		'svix-timestamp': String(ts),
		'svix-signature':
			'v1,' +
			createHmac('sha256', key)
				.update('msg_test.' + ts + '.' + rawBody)
				.digest('base64'),
	});
	const headers = make(Math.floor(Date.now() / 1000));
	expect(
		await webhookContract.verify(
			{
				query: {},
				url: 'https://example.org',
				rawBody,
				headers: make(1000000000),
			},
			secret,
		),
	).toBe(false);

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
