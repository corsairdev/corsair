import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { helicone } from './index';
import { webhookContract, webhookSchemas, webhooks } from './webhooks';

it('requires an intact signed raw delivery and suppresses customer content', async () => {
	const rawBody = JSON.stringify({
		request_id: 'request1',
		request_body: 'private',
	});
	expect(
		webhookSchemas['events.received'].payload.safeParse(JSON.parse(rawBody))
			.success,
	).toBe(true);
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
	const after = jest.fn();
	const client = createCorsair({
		plugins: [
			helicone({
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
			eventType: 'request',
			resourceId: 'request1',
			deliveryId: 'request1',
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
			eventType: 'request',
			resourceId: 'request1',
			deliveryId: 'request1',
		},
	});
});
it('retains usable secondary IDs even when another identifier is malformed', async () => {
	const result = await webhooks.events.received.handler({} as never, {
		hubVerified: true,
		headers: { 'svix-id': 'delivery' },
		payload: {
			request_id: 'a',
			session_id: 'room',
			user_id: 'private@example.org',
			prompt_id: {},
		},
	});
	expect(result).toMatchObject({ success: true, data: { sessionId: 'room' } });
	expect(JSON.stringify(result)).not.toContain('private@example.org');
});
