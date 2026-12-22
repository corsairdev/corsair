import { createHmac } from 'node:crypto';
import { ringoverWebhookSchemas, webhookContract } from './webhooks';

const signingKey = Buffer.alloc(32, 5).toString('hex'),
	contactKey = Buffer.alloc(32, 8).toString('hex');
const keys = JSON.stringify({ signingKey, contactKey });
const url = 'https://example.com/hook';
const payload = {
	resource: 'sms',
	event: 'received',
	timestamp: 1700000000,
	data: { message: 'private' },
};
const rawBody = JSON.stringify(payload);
it('checks the V3 timestamp, target and raw bytes', () => {
	const stamp = String(Math.floor(Date.now() / 1000));
	const signature = createHmac('sha256', signingKey)
		.update('POST' + url + rawBody + stamp)
		.digest('base64');
	const req = {
		headers: {
			'X-Ringover-Webhook-Signature-V3': signature,
			'X-Ringover-Request-Signature-V3-Timestamp': stamp,
		},
		url,
		rawBody,
		query: {},
	};
	expect(webhookContract.verify(req, keys)).toBe(true);
	expect(webhookContract.verify({ ...req, rawBody: rawBody + ' ' }, keys)).toBe(
		false,
	);
	expect(webhookContract.verify({ ...req, url: url + 'x' }, keys)).toBe(false);
	expect(webhookContract.eventName(req)).toBe('events.received');
	expect(
		ringoverWebhookSchemas['events.received'].payload.parse(payload),
	).not.toHaveProperty('data');
});
it.each(['received', 'contact'])(
	'binds HS512 claims to the URL, body and event key for %s',
	(event) => {
		const body = {
			...payload,
			event,
			resource: event === 'contact' ? 'call' : 'sms',
		};
		const text =
			Buffer.from(JSON.stringify({ alg: 'HS512' })).toString('base64url') +
			'.' +
			Buffer.from(JSON.stringify({ url, payload: body })).toString('base64url');
		const token =
			text +
			'.' +
			createHmac('sha512', event === 'contact' ? contactKey : signingKey)
				.update(text)
				.digest('base64url');
		const req = {
			url,
			rawBody: JSON.stringify(body),
			headers: { 'X-Ringover-Webhook-Signature': token },
			query: {},
		};
		expect(webhookContract.verify(req, keys)).toBe(true);
		expect(webhookContract.verify({ ...req, url: url + 'x' }, keys)).toBe(
			false,
		);
		expect(
			webhookContract.verify(
				{ ...req, rawBody: JSON.stringify({ ...body, data: {} }) },
				keys,
			),
		).toBe(false);
		expect(
			webhookContract.verify(
				req,
				JSON.stringify({ signingKey: contactKey, contactKey: signingKey }),
			),
		).toBe(false);
	},
);
