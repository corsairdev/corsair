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

it('keeps the authentication decision when the awaited event hook crosses the timestamp limit', async () => {
	const now = Date.now();
	const clock = jest.spyOn(Date, 'now').mockReturnValue(now);
	try {
		const timestamp = String(now - 299_000);
		const signature = createHmac('sha256', ctx.key)
			.update(`v0:${timestamp}:${rawBody}`)
			.digest('hex');
		const request = {
			headers: {
				'x-statsig-request-timestamp': timestamp,
				'x-statsig-signature': `v0=${signature}`,
			},
			rawBody,
			payload: JSON.parse(rawBody),
		};
		const hooks = protectStatsigEventHooks({
			events: {
				received: {
					async before(context, args) {
						await Promise.resolve();
						clock.mockReturnValue(now + 2_000);
						return { ctx: context, args, continue: true };
					},
				},
			},
		});
		const result = await hooks?.events?.received?.before?.(ctx, request);
		if (!result?.continue)
			throw new Error('Expected the event hook to continue');
		await expect(
			statsigWebhooks.events.received.handler(result.ctx, result.args),
		).resolves.toEqual({ success: true, data: request.payload });
		await expect(
			statsigWebhooks.events.received.handler(ctx, request),
		).resolves.toMatchObject({ statusCode: 401 });
		clock.mockReturnValue(now);
		const replacement = protectStatsigEventHooks({
			events: {
				received: {
					before(context, args) {
						return {
							ctx: context,
							args: { ...args, rawBody: rawBody + ' ' },
							continue: true,
						};
					},
				},
			},
		});
		const changed = await replacement?.events?.received?.before?.(ctx, request);
		if (!changed?.continue)
			throw new Error('Expected the replacement event hook to continue');
		await expect(
			statsigWebhooks.events.received.handler(changed.ctx, changed.args),
		).resolves.toMatchObject({ statusCode: 401 });
	} finally {
		clock.mockRestore();
	}
});

it.each([
	{ hook: statsigWebhooks.events.received, payload: JSON.parse(rawBody) },
	{
		hook: statsigWebhooks.changes.validate,
		payload: { review_id: 'review_01HXYZ' },
	},
])(
	'accepts a Hub-verified Statsig delivery without a signing key',
	async ({ hook, payload }) => {
		const result = await hook.handler({} as StatsigContext, {
			headers: {},
			payload,
			hubVerified: true,
		});
		expect(result).toMatchObject({ success: true, data: payload });
		expect(result.statusCode ?? 200).toBe(200);
	},
);
