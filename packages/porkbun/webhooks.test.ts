import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { porkbun } from './index';
import { events } from './webhooks';

const secret = randomBytes(32).toString('hex');
const plugin = porkbun({ webhookSecret: secret });

const contract = plugin.webhookContract!;
it.each(Object.entries(events))(
	'accepts signed %s and rejects tampering',
	async (event, action) => {
		const rawBody = JSON.stringify({
			event,
			id: '018f9c2a-7b3e-7c41-9b8a-2f1e6d4c5a90',
			data: {
				id: 42,
				domain: 'example.org',
				zoneId: null,
				recordId: 'rec-42',
				orderId: {},
				content: 'hidden',
				password: 'hidden',
			},
		});
		const ts = String(Math.floor(Date.now() / 1000));
		const headers = {
			'x-porkbun-webhook-timestamp': ts,
			'x-porkbun-signature':
				'sha256=' +
				createHmac('sha256', secret)
					.update(ts + '.' + rawBody)
					.digest('hex'),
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
			'x-porkbun-webhook-timestamp': stale,
			'x-porkbun-signature':
				'sha256=' +
				createHmac('sha256', secret)
					.update(stale + '.' + rawBody)
					.digest('hex'),
		};
		expect(await contract.verify({ ...req, headers: oldHeaders }, secret)).toBe(
			false,
		);
		expect(contract.eventName(req)).toBe(action);
		const before = jest.fn(),
			after = jest.fn();
		const [group, name] = action.split('.');
		const receiver = porkbun({
			webhookSecret: secret,
			webhookHooks: { [group!]: { [name!]: { before, after } } },
		});
		const result = await processWebhook(
			createCorsair({ plugins: [receiver] }),
			headers,
			rawBody,
		);
		expect(before).toHaveBeenCalledTimes(1);
		expect(before.mock.calls[0]?.[1]?.payload.data).toEqual({
			id: 42,
			domain: 'example.org',
			zoneId: null,
			recordId: 'rec-42',
		});
		expect(after).toHaveBeenCalledTimes(1);
		expect(JSON.stringify(before.mock.calls[0]?.[1]?.payload)).not.toContain(
			'hidden',
		);
		expect(result).toMatchObject({
			plugin: 'porkbun',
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
