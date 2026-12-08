import { createHmac } from 'node:crypto';
import type { StatsigContext } from './index';
import {
	matchStatsigWebhook,
	protectStatsigEventHooks,
	statsigWebhooks,
} from './webhooks';

const ctx = { key: 'statsig-webhook-fixture' } as StatsigContext;
const rawBody =
	'{"data":[{"timestamp":1709658507446,"eventName":"statsig::config_change","metadata":{"type":"Experiment","name":"heading_test","action":"updated"}}]}';

it('verifies the documented v0 timestamp/body signing format', async () => {
	const timestamp = String(Date.now());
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

it('accepts a signed top-level runtime-event batch', async () => {
	const payload = [
		{ eventName: 'statsig::gate_exposure', timestamp: 1644520566967 },
	];
	const raw = JSON.stringify(payload);
	const timestamp = String(Date.now());
	const signed = createHmac('sha256', ctx.key)
		.update(`v0:${timestamp}:${raw}`)
		.digest('hex');
	const headers = {
		'x-statsig-request-timestamp': timestamp,
		'x-statsig-signature': `v0=${signed}`,
	};
	expect(matchStatsigWebhook({ headers, body: raw })).toBe(true);
	await expect(
		statsigWebhooks.events.received.handler(ctx, {
			headers,
			rawBody: raw,
			payload,
		}),
	).resolves.toEqual({ success: true, data: payload });
});

it('rejects an older Statsig signature before the event hook runs', async () => {
	const timestamp = String(Date.now() - 6 * 60_000);
	const headers = {
		'x-statsig-request-timestamp': timestamp,
		'x-statsig-signature': `v0=${createHmac('sha256', ctx.key).update(`v0:${timestamp}:${rawBody}`).digest('hex')}`,
	};
	const request = { headers, rawBody, payload: JSON.parse(rawBody) };
	const before = jest.fn();
	const hooks = protectStatsigEventHooks({ events: { received: { before } } });
	await hooks?.events?.received?.before?.(ctx, request);
	expect(before).not.toHaveBeenCalled();
	await expect(
		statsigWebhooks.events.received.handler(ctx, request),
	).resolves.toMatchObject({ statusCode: 401 });
});
