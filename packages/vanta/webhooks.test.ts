import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { vanta } from './index';
import { webhookContract, webhooks } from './webhooks';

it('requires an intact signed raw delivery and suppresses customer content', async () => {
	const rawBody = JSON.stringify({
		questionnaire: { id: 'q1', title: 'private' },
	});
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
	const after = jest.fn();
	const client = createCorsair({
		plugins: [
			vanta({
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
			eventType: 'questionnaire',
			resourceId: 'q1',
			questionnaireId: 'q1',
			deliveryId: 'msg_test',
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
			eventType: 'questionnaire',
			resourceId: 'q1',
			questionnaireId: 'q1',
			deliveryId: 'msg_test',
		},
	});
});

import { match } from './webhooks';

it('does not claim unrelated Svix deliveries', () => {
	expect(
		match({
			headers: { 'svix-signature': 'v1,other' },
			body: { type: 'episode.processed' },
		} as never),
	).toBe(false);
});

it('does not capture Clerk or invalid vendor-shaped messages', () => {
	for (const body of [
		{ type: 'user.created', data: { id: 'x' } },
		{ vendor: { name: 'x' } },
	])
		expect(
			match({
				headers: { 'svix-signature': 'v1,other', 'svix-id': 'msg_1' },
				body,
			} as never),
		).toBe(false);
});
it('returns the comment id separately without its text', async () => {
	const result = await webhooks.events.received.handler({} as never, {
		hubVerified: true,
		headers: { 'svix-id': 'delivery' },
		payload: {
			evidence: { id: 'item' },
			comment: { id: 'change', body: 'private' },
		},
	});
	expect(result.data).toEqual({
		eventType: 'evidence',
		resourceId: 'item',
		deliveryId: 'delivery',
		relatedType: 'comment',
		relatedId: 'change',
		commentId: 'change',
		evidenceId: 'item',
	});
});
it('retains usable secondary IDs even when another identifier is malformed', async () => {
	const result = await webhooks.events.received.handler({} as never, {
		hubVerified: true,
		headers: { 'svix-id': 'delivery' },
		payload: { evidence: { id: 7 }, comment: { id: 1 }, export: { id: {} } },
	});
	expect(result).toMatchObject({
		success: true,
		data: { commentId: '1', evidenceId: '7' },
	});
});
