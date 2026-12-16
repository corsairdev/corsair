import type { EgnyteContext } from './index';
import { egnyteWebhooks, matchEgnyteWebhook } from './webhooks';

const webhookId = 'c9ac0519-284a-4bee-9574-30ae7891e5dc';
const headers = { authorization: 'Bearer fixture-webhook-secret' };
const ctx = { key: 'Bearer fixture-webhook-secret' } as EgnyteContext;
const payload = {
	data: [
		{
			eventId: 'event001',
			domain: 'apidemo',
			timestamp: 1710000000000,
			actionSource: 'api',
			webhookId,
			eventType: 'fs:add_file',
			data: {
				targetPath: '/Shared/test/info.pdf',
				itemType: 'file',
				providerExtension: true,
			},
		},
		{
			eventId: 'event002',
			domain: 'apidemo',
			timestamp: 1710000000001,
			actionSource: 'api',
			webhookId,
			eventType: 'fs:add_folder',
			data: { targetPath: '/Shared/test' },
		},
	],
};

it('authenticates the configured header and delivers the full batched payload', async () => {
	expect(matchEgnyteWebhook({ headers, body: payload })).toEqual({
		linkType: 'webhook_id',
		externalId: webhookId,
	});
	await expect(
		egnyteWebhooks.eventDelivery.handler(ctx, { headers, payload }),
	).resolves.toEqual({ success: true, data: payload });
});

it('rejects a missing or invalid authorization header', async () => {
	for (const requestHeaders of [{}, { authorization: 'Bearer wrong' }]) {
		await expect(
			egnyteWebhooks.eventDelivery.handler(ctx, {
				headers: requestHeaders,
				payload,
			}),
		).resolves.toMatchObject({
			success: false,
			statusCode: 401,
		});
	}
});

it('rejects a batch mixing two registration identities', async () => {
	const mixed = {
		data: [
			payload.data[0]!,
			{
				...payload.data[1]!,
				webhookId: 'a1bc0519-284a-4bee-9574-30ae7891e5ef',
			},
		],
	};
	expect(matchEgnyteWebhook({ headers, body: mixed })).toBeNull();
	await expect(
		egnyteWebhooks.eventDelivery.handler(ctx, { headers, payload: mixed }),
	).resolves.toMatchObject({ success: false, statusCode: 400 });
});

it('accepts a Hub-verified batch without a local secret', async () => {
	await expect(
		egnyteWebhooks.eventDelivery.handler({} as EgnyteContext, {
			payload,
			headers: {},
			hubVerified: true,
		}),
	).resolves.toMatchObject({ success: true, data: payload });
});
