import { createHash, createHmac } from 'node:crypto';
import { sevenioWebhookSchemas, webhookContract } from './webhooks';

it('verifies POST signatures, timestamp and target URL and strips content', () => {
	const key = Buffer.alloc(25, 3).toString('hex');
	const nonce = 'a'.repeat(32);
	const url = 'https://example.com/hooks';
	const receipt = {
		webhook_event: 'sms_mo',
		webhook_timestamp: '2026-12-17T00:00:00Z',
	};
	const payload = { ...receipt, data: { text: 'private', sender: 'private' } };
	const rawBody = JSON.stringify(payload);
	function request(age: number) {
		const ts = String(Math.floor(Date.now() / 1000) - age);
		const md5 = createHash('md5').update(rawBody).digest('hex');
		const signature = createHmac('sha256', key)
			.update(ts + '\n' + nonce + '\nPOST\n' + url + '\n' + md5)
			.digest('hex');
		return {
			headers: {
				'X-Timestamp': ts,
				'X-Nonce': nonce,
				'X-Signature': signature,
			},
			url,
			rawBody,
			query: {},
		};
	}
	expect(webhookContract.verify(request(0), key)).toBe(true);
	expect(webhookContract.verify(request(90), key)).toBe(false);
	expect(webhookContract.verify({ ...request(0), url: url + 'x' }, key)).toBe(
		false,
	);
	expect(
		webhookContract.verify({ ...request(0), rawBody: rawBody + ' ' }, key),
	).toBe(false);
	expect(webhookContract.eventName(request(0))).toBe('events.received');
	expect(
		sevenioWebhookSchemas['events.received'].payload.parse(payload),
	).toEqual(receipt);
});
