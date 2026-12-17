import { createHmac } from 'node:crypto';
import { plivoWebhookSchemas, webhookContract } from './webhooks';

it('authenticates URL, sorted form parameters and nonce without disclosing contacts', () => {
	const secret = Buffer.alloc(24, 6).toString('hex');
	const url = 'https://example.org/voice?mode=notify';
	const nonce = '1234';
	const CallUUID = '55a0341b-9450-4afd-8236-9a4cc42a8370';
	const rawBody =
		'From=%2B12025550100&CallUUID=' + CallUUID + '&CallStatus=completed';
	const signature = createHmac('sha256', secret)
		.update(
			url +
				'CallStatuscompletedCallUUID' +
				CallUUID +
				'From+12025550100' +
				nonce,
		)
		.digest('base64');
	const request = {
		rawBody,
		headers: {
			'X-Plivo-Signature-V3': signature,
			'X-Plivo-Signature-V3-Nonce': nonce,
		},
		url,
		query: {},
	};
	expect(webhookContract.verify(request, secret)).toBe(true);
	expect(webhookContract.eventName(request)).toBe('calls.status');
	expect(
		plivoWebhookSchemas['calls.status'].payload.parse(
			Object.fromEntries(new URLSearchParams(rawBody)),
		),
	).toEqual({ CallUUID, CallStatus: 'completed' });
	expect(
		webhookContract.verify({ ...request, rawBody: rawBody + 'x' }, secret),
	).toBe(false);
	expect(webhookContract.verify({ ...request, url: url + 'x' }, secret)).toBe(
		false,
	);
	expect(webhookContract.verify(request, 'wrong')).toBe(false);
	expect(
		webhookContract.verify(
			{
				...request,
				headers: { ...request.headers, 'X-Plivo-Signature-V3-Nonce': '2' },
			},
			secret,
		),
	).toBe(false);
});

it('checks the V2 base URI and nonce and never trusts message body fields', () => {
	const base = 'https://example.org/messages/';
	const secret = 'mock-token';
	const nonce = '0123456789';
	const request = {
		url: base + '?source=incoming',
		query: {},
		headers: {
			'X-Plivo-Signature-V2': createHmac('sha256', secret)
				.update(base + nonce)
				.digest('base64'),
			'X-Plivo-Signature-V2-Nonce': nonce,
		},
		rawBody: 'MessageUUID=sample&From=private&Text=secret',
	};
	expect(webhookContract.eventName(request)).toBe('messages.notification');
	expect(webhookContract.verify(request, secret)).toBe(true);
	expect(
		webhookContract.verify({ ...request, url: base + 'other' }, secret),
	).toBe(false);
	expect(webhookContract.verify(request, 'wrong')).toBe(false);
	expect(
		webhookContract.verify(
			{
				...request,
				headers: { ...request.headers, 'X-Plivo-Signature-V2-Nonce': 'other' },
			},
			secret,
		),
	).toBe(false);
	expect(
		webhookContract.verify(
			{
				...request,
				rawBody:
					request.rawBody +
					'&CallStatus=completed&CallUUID=55a0341b-9450-4afd-8236-9a4cc42a8370',
			},
			secret,
		),
	).toBe(false);
	for (const rawBody of [
		request.rawBody,
		'MessageUUID=different&Text=forged',
	]) {
		expect(webhookContract.verify({ ...request, rawBody }, secret)).toBe(true);
		expect(
			plivoWebhookSchemas['messages.notification'].payload.parse(
				Object.fromEntries(new URLSearchParams(rawBody)),
			),
		).toEqual({ received: true });
	}
});
