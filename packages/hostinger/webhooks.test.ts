import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { hostinger } from './index';
import { events } from './webhooks';

const secret = 'whsec_' + randomBytes(32).toString('base64');
const plugin = hostinger({ webhookSecret: secret });
const client = createCorsair({ plugins: [plugin] });
const contract = plugin.webhookContract!;
it.each(Object.entries(events))(
	'accepts signed %s and rejects tampering',
	async (event, action) => {
		const rawBody = JSON.stringify({
			type: event,
			id: 'event-1',
			data: { password: 'hidden' },
		});
		const ts = String(Math.floor(Date.now() / 1000));
		const headers = {
			'webhook-id': 'event-1',
			'webhook-timestamp': ts,
			'webhook-signature':
				'v1,' +
				createHmac('sha256', Buffer.from(secret.slice(6), 'base64'))
					.update('event-1.' + ts + '.' + rawBody)
					.digest('base64'),
		};
		const req = {
			rawBody,
			headers,
			query: {},
			url: 'https://example.org/callback',
		};
		expect(await contract.verify(req, secret)).toBe(true);
		const stale = String(Math.floor(Date.now() / 1000) - 600);
		const oldHeaders = {
			'webhook-id': 'event-1',
			'webhook-timestamp': stale,
			'webhook-signature':
				'v1,' +
				createHmac('sha256', Buffer.from(secret.slice(6), 'base64'))
					.update('event-1.' + stale + '.' + rawBody)
					.digest('base64'),
		};
		expect(await contract.verify({ ...req, headers: oldHeaders }, secret)).toBe(
			false,
		);
		expect(contract.eventName(req)).toBe(action);
		const result = await processWebhook(client, headers, rawBody);
		expect(result).toMatchObject({
			plugin: 'hostinger',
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
