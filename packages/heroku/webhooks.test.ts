import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { heroku } from './index';
import { events } from './webhooks';

const secret = randomBytes(32).toString('hex');
const plugin = heroku({ webhookSecret: secret });
const client = createCorsair({ plugins: [plugin] });
const contract = plugin.webhookContract!;
it.each(Object.entries(events))(
	'accepts signed %s and rejects tampering',
	async (event, action) => {
		const rawBody = JSON.stringify({
			resource: event,
			action: 'create',
			webhook_metadata: { event: { id: 'event-1' } },
			data: { password: 'hidden' },
		});
		const headers = {
			'heroku-webhook-hmac-sha256': createHmac('sha256', secret)
				.update(rawBody)
				.digest('base64'),
		};
		const req = {
			rawBody,
			headers,
			query: {},
			url: 'https://example.org/callback',
		};
		expect(await contract.verify(req, secret)).toBe(true);
		expect(contract.eventName(req)).toBe(action);
		const result = await processWebhook(client, headers, rawBody);
		expect(result).toMatchObject({
			plugin: 'heroku',
			action,
			response: { success: true },
		});
		expect(JSON.stringify(result.response)).not.toContain('hidden');
		expect(
			await contract.verify({ ...req, rawBody: rawBody + ' ' }, secret),
		).toBe(false);
		expect(await contract.verify(req, secret + 'x')).toBe(false);
		expect(await contract.verify({ ...req, headers: {} }, secret)).toBe(false);
	},
);
