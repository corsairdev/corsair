import { createHmac } from 'node:crypto';
import type { StatsigContext } from './index';
import { matchStatsigWebhook, statsigWebhooks } from './webhooks';

const ctx = { key: 'statsig-webhook-fixture' } as StatsigContext;
const rawBody =
	'{"data":[{"timestamp":1709658507446,"eventName":"statsig::config_change","metadata":{"type":"Experiment","name":"heading_test","action":"updated"}}]}';

it('verifies the documented v0 timestamp/body signing format', async () => {
	const timestamp = '1671672194836';
	const signed = createHmac('sha256', ctx.key)
		.update(`v0:${timestamp}:${rawBody}`)
		.digest('hex');
	const headers = {
		'x-statsig-request-timestamp': timestamp,
		'x-statsig-signature': `v0=${signed}`,
	};
	expect(matchStatsigWebhook({ headers, body: rawBody })).toBe(true);
	await expect(
		statsigWebhooks.events.received.handler(ctx, {
			headers,
			rawBody,
			payload: JSON.parse(rawBody),
		}),
	).resolves.toMatchObject({ success: true, data: JSON.parse(rawBody) });
	await expect(
		statsigWebhooks.events.received.handler(ctx, {
			headers,
			rawBody: rawBody + ' ',
			payload: JSON.parse(rawBody),
		}),
	).resolves.toMatchObject({ statusCode: 401 });
});

it('checks the pre-commit key and keeps the validation request', async () => {
	const payload = {
		review_id: 'review_01HXYZ',
		creation_validation_attempt_id: 'attempt_01HXYZ',
	};
	const headers = { 'x-statsig-webhook-key': ctx.key };
	await expect(
		statsigWebhooks.changes.validate.handler(ctx, { payload, headers }),
	).resolves.toEqual({ success: true, data: payload });
	await expect(
		statsigWebhooks.changes.validate.handler(ctx, { payload, headers: {} }),
	).resolves.toMatchObject({ statusCode: 401 });
});
