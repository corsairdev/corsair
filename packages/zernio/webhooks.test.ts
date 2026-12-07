import { createHmac } from 'node:crypto';
import { createCorsair, processWebhook } from 'corsair';
import type { ZernioContext } from './index';
import { zernio } from './index';
import { matchZernioWebhook, zernioWebhooks } from './webhooks';

const event = {
	id: 'delivery-1',
	event: 'post.published' as const,
	timestamp: '2026-12-07T01:00:00Z',
	post: { id: 'post-42', status: 'published' },
};
const rawBody = JSON.stringify(event, null, 2);
const signature = createHmac('sha256', 'test-secret')
	.update(rawBody)
	.digest('hex');
const headers = {
	'X-Zernio-Event': event.event,
	'X-Zernio-Signature': signature,
};
const request = { headers, rawBody, payload: event };
const ctx = { key: 'test-secret' } as ZernioContext;
const deliver = zernioWebhooks.posts.published.handler;
it('verifies the original bytes and returns the delivery ID on retries', async () => {
	expect(matchZernioWebhook({ headers, body: rawBody })).toBe(true);
	expect(await deliver(ctx, request)).toEqual({ success: true, data: event });
	expect(await deliver(ctx, request)).toEqual({ success: true, data: event });
});
it('rejects missing signatures and modified JSON', async () => {
	expect(
		await deliver(ctx, { ...request, rawBody: JSON.stringify(event) }),
	).toMatchObject({ success: false, statusCode: 401 });
	expect(
		await deliver(ctx, {
			...request,
			headers: { 'X-Zernio-Event': event.event },
		}),
	).toMatchObject({ success: false, statusCode: 401 });
});
it('checks the event name in the signed body, including on hub-verified deliveries', async () => {
	expect(
		await deliver(ctx, {
			...request,
			rawBody: JSON.stringify({ ...event, event: 'post.failed' }),
			hubVerified: true,
		}),
	).toMatchObject({ success: false, statusCode: 400 });
});

it('routes signed deliveries through the public webhook entry point', async () => {
	const sdk = createCorsair({
		plugins: [zernio({ webhookSecret: 'test-secret' })],
	});
	const result = await processWebhook(sdk, headers, rawBody);
	expect(result).toMatchObject({
		plugin: 'zernio',
		action: 'posts.published',
		response: { success: true },
	});
	const modified = await processWebhook(sdk, headers, JSON.stringify(event));
	expect(modified.response).toMatchObject({ success: false, statusCode: 401 });
});
