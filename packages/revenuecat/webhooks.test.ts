import { readFileSync } from 'node:fs';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { revenuecat } from './index';
import { webhookContract } from './webhooks';

// Unmodified event-types-and-fields example. The digest was made separately with the Python HMAC recipe from the signing guide.
const rawBody = readFileSync(__dirname + '/delivery.txt', 'utf8');
const headers = {
	'X-RevenueCat-Webhook-Signature':
		't=1800000000,v1=53369822286518c9d363fc4eb1c8508d8454ca152e9a1c43d08a111a98d4e242',
};
const request = {
	rawBody,
	headers,
	query: {},
	url: 'https://example.org/events',
};
it('verifies the exact bytes and timestamp and delivers only identifiers to hooks', async () => {
	jest.spyOn(Date, 'now').mockReturnValue(1800000000000);
	expect(webhookContract.verify(request, 'fixture')).toBe(true);
	expect(
		webhookContract.verify({ ...request, rawBody: rawBody + ' ' }, 'fixture'),
	).toBe(false);
	expect(webhookContract.verify(request, 'wrong')).toBe(false);
	expect(webhookContract.verify({ ...request, headers: {} }, 'fixture')).toBe(
		false,
	);
	expect(webhookContract.eventName(request)).toBe('events.initialPurchase');
	const after = jest.fn();
	const seen = jest.fn();
	const client = createCorsair({
		plugins: [
			revenuecat({
				webhookSecret: 'fixture',
				webhookHooks: {
					events: {
						initialPurchase: {
							after,
							before: (ctx, args) => {
								seen();
								return {
									ctx,
									args: {
										...args,
										payload: {
											...args.payload,
											event: { ...args.payload.event, app_user_id: 'edited' },
										},
									},
									continue: true,
								};
							},
						},
					},
				},
			}),
		],
	});
	await processWebhook(client, headers, rawBody + ' ');
	expect(seen).not.toHaveBeenCalled();
	const delivered = await processWebhook(client, headers, rawBody);
	expect(delivered).toMatchObject({
		action: 'events.initialPurchase',
		response: { success: true },
	});
	const event = await revenuecat().webhooks!.events.initialPurchase.handler(
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		{ key: 'fixture' } as never,
		{ headers, rawBody, payload: JSON.parse(rawBody) },
	);
	expect(event.data).toMatchObject({ id: 'UniqueIdentifierOfEvent' });
	expect(event.data).not.toHaveProperty('subscriber_attributes');
	expect(after).toHaveBeenCalledTimes(1);
	expect(after.mock.calls[0][1].data.app_user_id).toBe('edited');
	jest.spyOn(Date, 'now').mockReturnValue(1800000301000);
	expect(webhookContract.verify(request, 'fixture')).toBe(false);
});
