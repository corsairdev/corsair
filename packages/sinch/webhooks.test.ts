import { createHash, createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { sinch } from './index';
import { events, webhookSchemas } from './webhooks';

const secret = randomBytes(32).toString('hex');
const before = jest.fn((ctx, args) => ({ ctx, args }));
const after = jest.fn();
const plugin = sinch({
	webhookSecret: secret,
	webhookHooks: {
		events: Object.fromEntries(
			Object.values(events).map((v) => [v.split('.')[1]!, { before, after }]),
		),
	},
});
const contract = plugin.webhookContract!;
const client = createCorsair({ plugins: [plugin] });
it.each(Object.entries(events))(
	'verifies %s and dispatches %s without customer content',
	async (event, action) => {
		const nonce = randomBytes(12).toString('hex');
		const rawBody = JSON.stringify({
			app_id: 'app_01',
			[event]: {
				data: 'sensitive',
				message: {
					id: 'msg_1',
					conversation_id: 'conv_1',
					contact_id: 'contact_1',
				},
			},
		});
		const time = String(Math.floor(Date.now() / 1000));
		const headers = {
			'x-sinch-webhook-signature': createHmac('sha256', secret)
				.update([rawBody, nonce, time].join('.'))
				.digest('base64'),
			'x-sinch-webhook-signature-nonce': nonce,
			'x-sinch-webhook-signature-timestamp': time,
			'x-sinch-webhook-signature-algorithm': 'HmacSHA256',
		};
		expect(
			webhookSchemas[action]!.payload.safeParse(JSON.parse(rawBody)).success,
		).toBe(true);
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
		before.mockClear();
		after.mockClear();
		const result = await processWebhook(client, headers, rawBody);
		expect(result).toMatchObject({ action, response: { success: true } });
		expect(after).toHaveBeenCalledTimes(1);
		expect(before.mock.calls[0]?.[1].rawBody).toBeUndefined();
		const delivered = after.mock.calls[0]?.[1].data;
		expect(delivered).toEqual(before.mock.calls[0]?.[1].payload);
		expect(delivered).toMatchObject({ appId: 'app_01' });
		if (event === 'message_observed_notification')
			expect(delivered).toMatchObject({
				messageId: 'msg_1',
				contactId: 'contact_1',
				conversationId: 'conv_1',
			});
		expect(JSON.stringify(delivered)).not.toContain('sensitive');
	},
);
