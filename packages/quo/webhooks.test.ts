import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { quo } from './index';
import { events } from './webhooks';

const secret = 'whsec_' + randomBytes(32).toString('base64');
const plugin = quo({ webhookSecret: secret });
const client = createCorsair({ plugins: [plugin] });
const contract = plugin.webhookContract!;
function delivery(event: string) {
	const rawBody = JSON.stringify({
		id: 'nightly-backup',
		type: event,
		createdAt: new Date().toISOString(),
		ping_message: 'private@example.org',
	});
	const timestamp = String(Math.floor(Date.now() / 1000));
	const messageId = 'msg_unique1';
	const mac = createHmac('sha256', Buffer.from(secret.slice(6), 'base64'))
		.update(messageId + '.' + timestamp + '.' + rawBody)
		.digest('base64');
	const headers = {
		'webhook-signature': 'v1,' + mac,
		'webhook-id': messageId,
		'webhook-timestamp': timestamp,
	};
	return { rawBody, headers, query: {}, url: 'https://example.org/callback' };
}
it.each(Object.entries(events))(
	'accepts a signed %s and routes it to %s',
	async (event, action) => {
		const req = delivery(event);
		expect(await contract.verify(req, secret)).toBe(true);
		expect(contract.eventName(req)).toBe(action);
		const result = await processWebhook(client, req.headers, req.rawBody);
		expect(result).toMatchObject({
			plugin: 'quo',
			action,
			response: { success: true },
		});
	},
);
it('binds the signature to the exact body, message id and timestamp', async () => {
	const req = delivery('call.completed');
	expect(
		await contract.verify({ ...req, rawBody: req.rawBody + ' ' }, secret),
	).toBe(false);
	expect(
		await contract.verify(
			{
				...req,
				headers: { ...req.headers, 'webhook-timestamp': '1000000000' },
			},
			secret,
		),
	).toBe(false);
	expect(
		await contract.verify(
			{ ...req, headers: { ...req.headers, 'Webhook-Id': 'duplicate' } },
			secret,
		),
	).toBe(false);
});
it('rejects a wrong or missing secret and an unreadable envelope', async () => {
	const req = delivery(Object.keys(events)[0]!);
	expect(await contract.verify(req, secret + 'x')).toBe(false);
	expect(await contract.verify(req, '')).toBe(false);
	expect(await contract.verify({ ...req, rawBody: '{' }, secret)).toBe(false);
});

it('exposes only verified event fields to the after hook', async () => {
	const observed = jest.fn();
	const receiver = createCorsair({
		plugins: [
			quo({
				webhookSecret: secret,
				webhookHooks: {
					call: {
						completed: {
							after: (_ctx, response) => {
								observed(response.data);
							},
						},
					},
				},
			}),
		],
	});
	const req = delivery('call.completed');
	const payload = JSON.parse(req.rawBody);
	await processWebhook(receiver, req.headers, req.rawBody);
	expect(observed).toHaveBeenCalledTimes(1);
	expect(observed).toHaveBeenCalledWith({
		id: 'nightly-backup',
		type: 'call.completed',
		createdAt: payload.createdAt,
	});
});
