import { createHash, createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { courier } from './index';
import { events } from './webhooks';

const secret = randomBytes(32).toString('hex');
const plugin = courier({ webhookSecret: secret });
const contract = plugin.webhookContract!;
const client = createCorsair({ plugins: [plugin] });
it.each(Object.entries(events))(
	'verifies %s and dispatches %s without customer content',
	async (event, action) => {
		const rawBody = JSON.stringify({
			type: event,
			data: { text: 'sensitive' },
		});
		const t = Math.floor(Date.now() / 1000);
		const headers = {
			'courier-signature':
				't=' +
				t +
				',signature=' +
				createHmac('sha256', secret)
					.update(t + '.' + rawBody)
					.digest('hex'),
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
