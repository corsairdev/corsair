import { createHash, createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { signalwire } from './index';
import { events } from './webhooks';

const secret = randomBytes(32).toString('hex');
const plugin = signalwire({ webhookSecret: secret });
const contract = plugin.webhookContract!;
const client = createCorsair({ plugins: [plugin] });
it.each(Object.entries(events))(
	'verifies %s and dispatches %s without customer content',
	async (event, action) => {
		const rawBody = JSON.stringify({
			type: event,
			event_id: 'evt_1',
			message_id: 'msg_1',
			data: 'sensitive',
		});
		const headers = {
			'x-signalwire-sha256-signature': createHmac('sha256', secret)
				.update('https://example.org/hook' + rawBody)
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
		const result = await processWebhook(
			client,
			headers,
			rawBody,
			{},
			{ plugin: 'signalwire', hubVerified: true },
		);
		expect(result).toMatchObject({ action, response: { success: true } });
		expect(JSON.stringify(result.response)).not.toContain('sensitive');
	},
);
