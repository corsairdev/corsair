import { createHash, createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { vonage } from './index';
import { events } from './webhooks';

const secret = randomBytes(32).toString('hex');
const before = jest.fn((ctx, args) => ({ ctx, args }));
const after = jest.fn();
const plugin = vonage({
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
		const timestamp = String(Math.floor(Date.now() / 1000));
		const message =
			'messageId=msg_1&msisdn=12025550101' +
			(event === 'delivery'
				? '&status=delivered&text=sensitive&timestamp=' + timestamp
				: '&text=sensitive&timestamp=' + timestamp + '&type=text');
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
		before.mockClear();
		after.mockClear();
		const result = await processWebhook(
			client,
			headers,
			Object.fromEntries(new URLSearchParams(rawBody)),
		);
		expect(result).toMatchObject({ action, response: { success: true } });
		expect(after).toHaveBeenCalledTimes(1);
		expect(before.mock.calls[0]?.[1].rawBody).toBeUndefined();
		const delivered = after.mock.calls[0]?.[1].data;
		expect(delivered).toEqual(before.mock.calls[0]?.[1].payload);
		expect(delivered).toMatchObject({ messageId: 'msg_1' });
		expect(JSON.stringify(delivered)).not.toContain('sensitive');
		expect(JSON.stringify(delivered)).not.toContain('12025550101');
	},
);
