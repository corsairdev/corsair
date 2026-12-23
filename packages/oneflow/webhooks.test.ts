import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { oneflow } from './index';
import { events } from './webhooks';

// Public test bytes and an independent known-answer fixture for Oneflow's wire format.
const secret = Buffer.alloc(32, 7).toString('base64');
const plugin = oneflow({ webhookSecret: secret });
const client = createCorsair({ plugins: [plugin] });
const contract = plugin.webhookContract!;
function delivery(event: string) {
	const callback_id = event + '-test-42';
	const signature = '0299900a5bc058057f7d8bc7ff69bd5ad23458af';
	const rawBody = JSON.stringify({
		callback_id,
		signature,
		contract: { email: 'private@example.org' },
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
			plugin: 'oneflow',
			action,
			response: { success: true },
		});
	},
);
it('rejects a wrong or missing secret and an unreadable envelope', async () => {
	const req = delivery(Object.keys(events)[0]!);
	expect(await contract.verify(req, secret + 'x')).toBe(false);
	expect(
		await contract.verify(
			{
				...req,
				rawBody: req.rawBody.replace('callback-test-42', 'callback-test-43'),
			},
			secret,
		),
	).toBe(false);
	expect(await contract.verify(req, '')).toBe(false);
	expect(await contract.verify({ ...req, rawBody: '{' }, secret)).toBe(false);
});

it('exposes only verified event fields to the after hook', async () => {
	const observed = jest.fn();
	const receiver = createCorsair({
		plugins: [
			oneflow({
				webhookSecret: secret,
				webhookHooks: {
					contracts: {
						callback: {
							after: (_ctx, response) => {
								observed(response.data);
							},
						},
					},
				},
			}),
		],
	});
	const req = delivery('callback');
	const payload = JSON.parse(req.rawBody);
	await processWebhook(receiver, req.headers, req.rawBody);
	expect(observed).toHaveBeenCalledTimes(1);
	expect(observed).toHaveBeenCalledWith({
		type: 'callback',
		callback_id: payload.callback_id,
	});
});

it('verifies the callback before either user hook can run', async () => {
	const before = jest.fn();
	const after = jest.fn();
	const receiver = createCorsair({
		plugins: [
			oneflow({
				webhookSecret: secret,
				webhookHooks: {
					contracts: {
						callback: {
							before: (ctx, args) => {
								before(args.payload);
								return { ctx, args, continue: true };
							},
							after: (_ctx, result) => {
								after(result.data);
							},
						},
					},
				},
			}),
		],
	});
	const req = delivery('callback');
	const changed = req.rawBody.replace('callback-test-42', 'callback-test-43');
	await processWebhook(receiver, req.headers, changed);
	expect(before).not.toHaveBeenCalled();
	expect(after).not.toHaveBeenCalled();
	await processWebhook(receiver, req.headers, req.rawBody);
	for (const hook of [before, after]) {
		expect(hook).toHaveBeenCalledTimes(1);
		expect(hook).toHaveBeenCalledWith({
			type: 'callback',
			callback_id: 'callback-test-42',
		});
	}
});
