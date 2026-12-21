import { createHash, createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { sinch } from './index';
import { events } from './webhooks';

const secret = randomBytes(32).toString('hex');
const plugin = sinch({ webhookSecret: secret });
const contract = plugin.webhookContract!;
const client = createCorsair({ plugins: [plugin] });
it.each(Object.entries(events))(
	'verifies %s and dispatches %s without customer content',
	async (event, action) => {
		const nonce = randomBytes(12).toString('hex');
		const rawBody = JSON.stringify({ [event]: { data: 'sensitive' } });
		const time = String(Math.floor(Date.now() / 1000));
		const headers = {
			'x-sinch-webhook-signature': createHmac('sha256', secret)
				.update([rawBody, nonce, time].join('.'))
				.digest('base64'),
			'x-sinch-webhook-signature-nonce': nonce,
			'x-sinch-webhook-signature-timestamp': time,
			'x-sinch-webhook-signature-algorithm': 'HmacSHA256',
		};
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
		const result = await processWebhook(client, headers, rawBody);
		expect(result).toMatchObject({ action, response: { success: true } });
		expect(JSON.stringify(result.response)).not.toContain('sensitive');
	},
);
