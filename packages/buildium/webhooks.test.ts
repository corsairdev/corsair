import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { buildium } from './index';
import { webhookContract as contract } from './webhooks';

const secret = randomBytes(24).toString('hex');
it('routes signed events by the original bytes', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			buildium({
				webhookSecret: secret,
				webhookHooks: { rental: { created: { after } } },
			}),
		],
	});
	const rawBody = JSON.stringify({
		EventName: 'Rental.Created',
		EventDateTime: '2022-12-22T16:18:20.876772Z',
		AccountId: 123456,
		PropertyId: 78910,
	});
	const time = String(Math.floor(Date.now() / 1000));
	// The C# example at https://developer.buildium.com/ signs compact JSON and encodes the result as base64.
	const headers = {
		'buildium-webhook-timestamp': time,
		'buildium-webhook-signature': createHmac('sha256', secret)
			.update([time, rawBody].join('.'))
			.digest('base64'),
	};
	const req = {
		headers,
		rawBody,
		query: {},
		url: 'https://example.org/receiver',
	};
	expect(await contract.verify(req, secret)).toBe(true);
	expect(
		await contract.verify(
			{ ...req, rawBody: rawBody.replace('78910', '78911') },
			secret,
		),
	).toBe(false);
	expect(contract.eventName(req)).toBe('rental.created');
	await processWebhook(app, headers, rawBody);
	expect(after.mock.calls[0]?.[1].data).toEqual({
		kind: 'Rental.Created',
		AccountId: 123456,
		PropertyId: 78910,
		EventDateTime: '2022-12-22T16:18:20.876772Z',
	});
});
