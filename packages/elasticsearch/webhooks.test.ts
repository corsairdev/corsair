import type { ElasticsearchContext } from './index';
import { elasticsearchWebhooks, matchElasticsearchWebhook } from './webhooks';

it('authenticates an HTTPS Watcher webhook action using its configured Basic credential', async () => {
	const ctx = { key: 'watcher:fixture-password' } as ElasticsearchContext;
	const headers = { authorization: 'Basic d2F0Y2hlcjpmaXh0dXJlLXBhc3N3b3Jk' };
	const payload = {
		watch_id: 'checkout-errors',
		payload: { hits: { total: { value: 10, relation: 'eq' } } },
	};
	expect(matchElasticsearchWebhook({ headers, body: payload })).toBe(true);
	await expect(
		elasticsearchWebhooks.watches.triggered.handler(ctx, { headers, payload }),
	).resolves.toEqual({ success: true, data: payload });
	await expect(
		elasticsearchWebhooks.watches.triggered.handler(ctx, {
			headers: {},
			payload,
		}),
	).resolves.toMatchObject({ statusCode: 401 });
	const verified = await elasticsearchWebhooks.watches.triggered.handler(
		{} as ElasticsearchContext,
		{
			headers: {},
			payload: payload,
			hubVerified: true,
		},
	);
	expect(verified).toMatchObject({ success: true, data: payload });
	expect(verified.statusCode ?? 200).toBe(200);
});
