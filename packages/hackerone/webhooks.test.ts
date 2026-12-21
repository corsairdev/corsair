import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { hackerone } from './index';
import { webhookContract, webhooks } from './webhooks';

it('requires an intact signed raw delivery and suppresses customer content', async () => {
	const rawBody = JSON.stringify({
		data: {
			activity: {
				type: 'activity-bug-filed',
				id: '1337',
				attributes: { message: 'private' },
			},
			report: { type: 'report', id: '548' },
		},
	});
	const key = randomBytes(32);
	const secret = key.toString('hex');
	const headers = {
		'x-h1-signature':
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
	const after = jest.fn();
	const client = createCorsair({
		plugins: [
			hackerone({
				webhookSecret: secret,
				webhookHooks: { events: { received: { after } } },
			}),
		],
	});
	const result = await processWebhook(client, headers, rawBody);
	expect(result.response).toMatchObject({ success: true });
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		success: true,
		data: {
			eventType: 'activity-bug-filed',
			deliveryId: '1337',
			resourceId: '548',
		},
	});
	expect(JSON.stringify(result.response)).not.toContain('private');
	expect(after).toHaveBeenCalledTimes(1);
	await processWebhook(client, headers, rawBody + ' ');
	expect(after).toHaveBeenCalledTimes(1);
	const ctx = { key: secret };
	expect(await webhooks.events.received.handler(ctx as never, req)).toEqual({
		success: true,
		data: {
			eventType: 'activity-bug-filed',
			deliveryId: '1337',
			resourceId: '548',
		},
	});
});
