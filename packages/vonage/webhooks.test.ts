import { createHash, createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { vonage } from './index';
import { events } from './webhooks';

const secret = randomBytes(32).toString('hex');
const plugin = vonage({ webhookSecret: secret });
const contract = plugin.webhookContract!;
const client = createCorsair({ plugins: [plugin] });
it.each(Object.entries(events))(
	'verifies %s and dispatches %s without customer content',
	async (event, action) => {
		const timestamp = String(Math.floor(Date.now() / 1000));
		const message =
			'messageId=sensitive' +
			(event === 'delivery'
				? '&status=delivered&timestamp=' + timestamp
				: '&timestamp=' + timestamp + '&type=text');
		const rawBody =
			message +
			'&sig=' +
			createHmac('sha256', secret)
				.update('&' + message)
				.digest('hex');
		const headers = { 'content-type': 'application/x-www-form-urlencoded' };
		const req = {
			headers,
			rawBody,
			url: 'https://example.org/hook',
			query: {},
		};
		expect(await contract.verify(req, secret)).toBe(true);
		expect(
			await contract.verify({ ...req, rawBody: rawBody + ' ' }, secret),
		).toBe(false);
		expect(await contract.verify(req, secret + 'x')).toBe(false);
		expect(contract.eventName(req)).toBe(action);
		const result = await processWebhook(
			client,
			headers,
			Object.fromEntries(new URLSearchParams(rawBody)),
		);
		expect(result).toMatchObject({ action, response: { success: true } });
		expect(JSON.stringify(result.response)).not.toContain('sensitive');
	},
);
