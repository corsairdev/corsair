import { createHmac } from 'node:crypto';
import type { JudgeMeContext } from '../index';
import { judgemeWebhooks, matchJudgeMeTenantWebhook } from './index';

it('routes a signed shop notification and preserves the review envelope', async () => {
	const key = 'fixture-private-token';
	const ctx = { key } as JudgeMeContext;
	const payload = {
		review: {
			id: 434,
			rating: 5,
			title: 'Amazing product!',
			body: 'This product exceeded my expectations...',
			product_external_id: '12345',
			verified: 'yes',
			pictures: [],
		},
	};
	const rawBody = JSON.stringify(payload);
	const query = { shop_domain: 'fixture.myshopify.com' };
	const headers = {
		'JudgeMe-HMAC-SHA256': createHmac('sha256', key)
			.update(rawBody)
			.digest('hex'),
	};
	expect(matchJudgeMeTenantWebhook({ body: rawBody, headers })).toBeNull();
	expect(matchJudgeMeTenantWebhook({ body: rawBody, headers, query })).toEqual({
		linkType: 'shop_domain',
		externalId: 'fixture.myshopify.com',
	});
	await expect(
		judgemeWebhooks.events.receive.handler(ctx, {
			headers,
			rawBody,
			payload,
			query,
		}),
	).resolves.toEqual({ success: true, data: payload });
	await expect(
		judgemeWebhooks.events.receive.handler(ctx, {
			headers,
			rawBody: rawBody + ' ',
			payload,
			query,
		}),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});
