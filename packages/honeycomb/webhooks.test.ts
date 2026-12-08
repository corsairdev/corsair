import type { HoneycombContext } from './index';
import { honeycombWebhooks, matchHoneycombWebhook } from './webhooks';

const headers = {
	'x-honeycomb-webhook-delivery-id': 'delivery-fixture',
	'x-honeycomb-webhook-token': 'recipient-secret-fixture',
};
const payload = {
	alert: { status: 'TRIGGERED', type: 'on_change' },
	dataset: 'backend',
};

it('checks the documented token header and returns the complete alert JSON', async () => {
	const ctx = { key: 'recipient-secret-fixture' } as HoneycombContext;
	expect(matchHoneycombWebhook({ headers, body: payload })).toBe(true);
	await expect(
		honeycombWebhooks.alerts.received.handler(ctx, { payload, headers }),
	).resolves.toEqual({ success: true, data: payload });
	await expect(
		honeycombWebhooks.alerts.received.handler(
			{ ...ctx, key: 'tenant-b-secret' },
			{ payload, headers },
		),
	).resolves.toMatchObject({ statusCode: 401 });
	const verified = await honeycombWebhooks.alerts.received.handler(
		{} as HoneycombContext,
		{
			headers: {},
			payload: payload,
			hubVerified: true,
		},
	);
	expect(verified).toMatchObject({ success: true, data: payload });
	expect(verified.statusCode ?? 200).toBe(200);
});
