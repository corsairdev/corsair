import { createHmac } from 'node:crypto';
import type { DailyContext } from './index';
import { dailyWebhooksNested, matchDailyTenant } from './webhooks';
import { dailyEvents } from './webhooks/event-types';

const key = Buffer.alloc(32, 31);
const ctx = { key: key.toString('base64'), options: {} } as DailyContext;
const domain = '96df0296-b344-4abb-8b78-82df35cc58f4';
function delivery(payload: Record<string, unknown>) {
	const rawBody = JSON.stringify(payload),
		timestamp = '1708526033';
	return {
		payload,
		body: payload,
		rawBody,
		headers: {
			'x-webhook-timestamp': timestamp,
			'x-webhook-signature': createHmac('sha256', key)
				.update(`${timestamp}.${rawBody}`)
				.digest('base64'),
		},
	};
}
it.each(Object.entries(dailyEvents) as [keyof typeof dailyEvents, string][])(
	'verifies %s and preserves the signed payload',
	async (name, type) => {
		const payload = {
			version: '1.0.0',
			type,
			id: 'met-sta-f2aa1ade-ff80-464c-b46e-50ffa577d48d-1708526032',
			payload: {
				room: 'TrPmUX1DzjSwDaAFDfNj',
				meeting_id: 'f2aa1ade-ff80-464c-b46e-50ffa577d48d',
				start_ts: 1708526032.672,
				domain_id: domain,
			},
			event_ts: 1708526033.049,
		};
		const request = delivery(payload);
		const webhook = dailyWebhooksNested.events[name];
		expect(webhook.match(request)).toBe(true);
		expect(matchDailyTenant(request)).toEqual({
			linkType: 'domain_id',
			externalId: domain,
		});
		await expect(webhook.handler(ctx, request)).resolves.toEqual({
			success: true,
			statusCode: 200,
			data: payload,
		});
		await expect(
			webhook.handler({ options: {} } as DailyContext, {
				...request,
				headers: {},
				rawBody: undefined,
				hubVerified: true,
			}),
		).resolves.toMatchObject({ success: true, statusCode: 200 });
		await expect(
			webhook.handler(ctx, { ...request, rawBody: '{}' }),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	},
);
it('acknowledges exactly the signed setup test with HTTP 200', async () => {
	const request = delivery({ test: 'test' });
	const probe = dailyWebhooksNested.registration.probe;
	expect(probe.match(request)).toBe(true);
	await expect(probe.handler(ctx, request)).resolves.toEqual({
		success: true,
		statusCode: 200,
	});
	await expect(
		probe.handler(ctx, { ...request, headers: {} }),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});

it('accepts the Hub-verified registration probe without a local key', async () => {
	const inbound = delivery({ test: 'test' });
	const request = {
		...inbound,
		headers: {},
		rawBody: undefined,
		hubVerified: true,
	};
	await expect(
		dailyWebhooksNested.registration.probe.handler(
			{ options: {} } as DailyContext,
			request,
		),
	).resolves.toEqual({ success: true, statusCode: 200 });
});
