import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { webhookContract, webhookSchemas, webhooks } from './webhooks';

it('requires an intact signed raw delivery and suppresses customer content', async () => {
	const rawBody = JSON.stringify({
		data: {
			id: 'evt1',
			type: 'event',
			attributes: { key: 'submission.created', data: { body: 'private' } },
			relationships: { resource: { data: { id: 's1', type: 'submission' } } },
		},
	});
	expect(
		webhookSchemas['events.received'].payload.safeParse(JSON.parse(rawBody))
			.success,
	).toBe(true);
	const key = randomBytes(32);
	const secret = key.toString('hex');
	const headers = {
		'x-bugcrowd-digest':
			'timestamp=1700000000;sha256=' +
			createHmac('sha256', secret)
				.update(rawBody + '1700000000')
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
			bugcrowd({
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
			eventType: 'submission.created',
			deliveryId: 'evt1',
			resourceId: 's1',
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
			eventType: 'submission.created',
			deliveryId: 'evt1',
			resourceId: 's1',
		},
	});
});

import { bugcrowd } from './index';

it('passes approved webhook callbacks through the factory', () => {
	const after = jest.fn();
	const plugin = bugcrowd({
		webhookHooks: { events: { received: { after } } },
	});
	expect(plugin.webhookHooks?.events?.received?.after).toBe(after);
});

it('retains usable secondary IDs even when another identifier is malformed', async () => {
	const result = await webhooks.events.received.handler({} as never, {
		hubVerified: true,
		headers: { 'svix-id': 'delivery' },
		payload: {
			data: {
				id: 'event',
				type: 'event',
				attributes: { key: 'submission.updated' },
				relationships: {
					resource: { data: { id: 's1' } },
					program: { data: { id: 3 } },
					actor: { data: { id: {} } },
				},
			},
		},
	});
	expect(result).toMatchObject({
		success: true,
		data: { programId: '3', resourceId: 's1' },
	});
});
