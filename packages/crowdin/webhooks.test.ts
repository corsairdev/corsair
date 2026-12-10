import type { CrowdinContext } from './index';
import { crowdinWebhooks, matchCrowdinWebhook } from './webhooks';

const ctx = { key: 'same-tenant-webhook-fixture' } as CrowdinContext;
const headers = { authorization: 'Bearer same-tenant-webhook-fixture' };
const event = {
	event: 'string.added',
	project: { id: 42 },
	string: { id: 21, text: 'Continue to payment' },
};

const comment = {
	event: 'stringComment.created',
	project: { id: 42 },
	stringComment: { id: 1, text: 'Please review the checkout label.' },
};

it.each([event, comment, { events: [event, comment] }])(
	'preserves the full Crowdin event or batch',
	async (payload) => {
		expect(matchCrowdinWebhook({ headers, body: payload })).toBe(true);
		await expect(
			crowdinWebhooks.events.received.handler(ctx, { payload, headers }),
		).resolves.toEqual({ success: true, data: payload });
		const verified = await crowdinWebhooks.events.received.handler(
			{} as CrowdinContext,
			{
				headers: {},
				payload: payload,
				hubVerified: true,
			},
		);
		expect(verified).toMatchObject({ success: true, data: payload });
		expect(verified.statusCode ?? 200).toBe(200);
		await expect(
			crowdinWebhooks.events.received.handler(
				{ ...ctx, key: 'other-tenant-fixture' },
				{ payload, headers },
			),
		).resolves.toMatchObject({ statusCode: 401 });
	},
);
