import type { CrowdinContext } from './index';
import { crowdinWebhooks, matchCrowdinWebhook } from './webhooks';

const ctx = { key: 'same-tenant-webhook-fixture' } as CrowdinContext;
const headers = { authorization: 'Bearer same-tenant-webhook-fixture' };
const event = {
	event: 'string.added',
	project: { id: 42 },
	string: { id: 21, text: 'Continue to payment' },
};

it.each([event, { events: [event] }])(
	'preserves the full Crowdin event or batch',
	async (payload) => {
		expect(matchCrowdinWebhook({ headers, body: payload })).toBe(true);
		await expect(
			crowdinWebhooks.events.received.handler(ctx, { payload, headers }),
		).resolves.toEqual({ success: true, data: payload });
		await expect(
			crowdinWebhooks.events.received.handler(
				{ ...ctx, key: 'other-tenant-fixture' },
				{ payload, headers },
			),
		).resolves.toMatchObject({ statusCode: 401 });
	},
);
