import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { signrequest } from './index';
import { events } from './webhooks';

const secret = randomBytes(32).toString('base64');
const plugin = signrequest({ webhookSecret: secret });
const client = createCorsair({ plugins: [plugin] });
const contract = plugin.webhookContract!;
function delivery(event: string) {
	const stamp = String(Math.floor(Date.now() / 1000));
	const event_hash = createHmac('sha256', secret)
		.update(stamp + event)
		.digest('hex');
	const rawBody = JSON.stringify({
		event_time: stamp,
		event_type: event,
		event_hash,
		email: 'private@example.org',
	});
	return {
		rawBody,
		headers: {},
		query: {},
		url: 'https://example.org/callback',
	};
}
it.each(Object.entries(events))(
	'accepts a signed %s and routes it to %s',
	async (event, action) => {
		const req = delivery(event);
		expect(await contract.verify(req, secret)).toBe(true);
		expect(contract.eventName(req)).toBe(action);
		const result = await processWebhook(client, req.headers, req.rawBody);
		expect(result).toMatchObject({
			plugin: 'signrequest',
			action,
			response: { success: true },
		});
	},
);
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
			signrequest({
				webhookSecret: secret,
				webhookHooks: {
					events: {
						signed: {
							after: (_ctx, response) => {
								observed(response.data);
							},
						},
					},
				},
			}),
		],
	});
	const req = delivery('signed');
	const payload = JSON.parse(req.rawBody);
	await processWebhook(receiver, req.headers, req.rawBody);
	expect(observed).toHaveBeenCalledTimes(1);
	expect(observed).toHaveBeenCalledWith({
		type: 'signed',
		event_time: payload.event_time,
	});
});
