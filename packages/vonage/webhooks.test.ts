import { createHash, createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { vonage } from './index';
import { events, webhookSchemas } from './webhooks';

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
	'verifies %s and dispatches %s with verified event fields',
	async (event, action) => {
		const signed = () => {
			const timestamp = String(Math.floor(Date.now() / 1000));
			const message =
				'messageId=msg_1&msisdn=12025550101' +
				(event === 'delivery'
					? '&status=delivered&text=sensitive&timestamp=' + timestamp
					: '&text=sensitive&timestamp=' +
						timestamp +
						'&to=15550000000&type=text');
			const rawBody =
				message +
				'&sig=' +
				createHmac('sha256', secret)
					.update('&' + message)
					.digest('hex');
			const headers = { 'content-type': 'application/x-www-form-urlencoded' };
			return { rawBody, headers };
		};
		const json = () => {
			const rawBody = JSON.stringify(
				event === 'message'
					? { message_uuid: 'msg_1', text: 'hello', from: 'sender' }
					: event === 'verification'
						? { request_id: 'req_1', status: 'completed' }
						: { uuid: 'call_1', status: 'answered' },
			);
			const parts = [
				{ alg: 'HS256' },
				{
					iss: 'Vonage',
					iat: Math.floor(Date.now() / 1000),
					payload_hash: createHash('sha256').update(rawBody).digest('hex'),
				},
			]
				.map((v) => Buffer.from(JSON.stringify(v)).toString('base64url'))
				.join('.');
			return {
				rawBody,
				headers: {
					'content-type': 'application/json',
					authorization:
						'Bearer ' +
						parts +
						'.' +
						createHmac('sha256', secret).update(parts).digest('base64url'),
				},
			};
		};
		const { rawBody, headers } =
			event === 'delivery' || event === 'inbound' ? signed() : json();
		expect(
			webhookSchemas[action]!.payload.safeParse(
				rawBody.startsWith('{')
					? JSON.parse(rawBody)
					: Object.fromEntries(new URLSearchParams(rawBody)),
			).success,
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
		const result = await processWebhook(
			client,
			headers,
			rawBody.startsWith('{')
				? rawBody
				: Object.fromEntries(new URLSearchParams(rawBody)),
			{},
			{ plugin: 'vonage' },
		);
		expect(result).toMatchObject({ action, response: { success: true } });
		expect(after).toHaveBeenCalledTimes(1);
		expect(before.mock.calls[0]?.[1].rawBody).toBeUndefined();
		const delivered = after.mock.calls[0]?.[1].data;
		expect(delivered).toEqual(before.mock.calls[0]?.[1].payload);
		if (event === 'message')
			expect(delivered).toMatchObject({
				messageId: 'msg_1',
				sender: 'sender',
				text: 'hello',
			});
		if (event === 'inbound')
			expect(delivered).toMatchObject({
				messageId: 'msg_1',
				sender: '12025550101',
				to: '15550000000',
				text: 'sensitive',
			});
		if (event === 'voice') expect(delivered.callId).toBe('call_1');
		if (event === 'verification') expect(delivered.requestId).toBe('req_1');
	},
);
