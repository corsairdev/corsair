import { createSign, generateKeyPairSync } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { adobecommerce } from './index';
import { events } from './webhooks';

const { publicKey, privateKey } = generateKeyPairSync('rsa', {
	modulusLength: 2048,
});
const secret = publicKey.export({ type: 'spki', format: 'pem' }).toString();
const plugin = adobecommerce({ webhookSecret: secret });
const contract = plugin.webhookContract!;
const client = createCorsair({ plugins: [plugin] });
it.each(Object.entries(events))(
	'verifies %s and dispatches %s without customer content',
	async (event, action) => {
		const rawBody = JSON.stringify({ type: event, data: 'sensitive' });
		const headers = {
			'x-adobe-commerce-webhook-signature': createSign('SHA256')
				.update(Buffer.from(rawBody).toString('base64'))
				.sign(privateKey, 'base64'),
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
		expect(await contract.verify(req, 'bad pem')).toBe(false);
		expect(contract.eventName(req)).toBe(action);
		const result = await processWebhook(client, headers, rawBody);
		expect(result).toMatchObject({ action, response: { success: true } });
		expect(JSON.stringify(result.response)).not.toContain('sensitive');
	},
);
