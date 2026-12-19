import { createHash, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import type { WebhookContractRequest } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import { rubygems } from './index';
import { webhooks } from './webhooks';

const secret = randomBytes(32).toString('hex');
const sha = (value: string) => createHash('sha256').update(value).digest('hex');
const gem = { name: 'rake', version: '13.3.0' };
function request(key: string): WebhookContractRequest {
	return {
		headers: { authorization: sha(gem.name + gem.version + key) },
		rawBody: JSON.stringify({ ...gem, info: 'not signed', authors: 'private' }),
		query: {},
		url: 'https://example.com/hooks',
	};
}
const plugin = rubygems({ webhookSecret: secret });
const webhookContract = plugin.webhookContract!;
it.each([false, true])(
	'accepts a signed notification with hashed signing key = %s',
	async (hashed) => {
		const req = request(hashed ? sha(secret) : secret);
		expect(await webhookContract.verify(req, secret)).toBe(true);
		expect(webhookContract.eventName(req)).toBe('gems.pushed');
		expect(
			await processWebhook(
				createCorsair({ plugins: [plugin] }),
				req.headers,
				req.rawBody,
			),
		).toMatchObject({
			plugin: 'rubygems',
			action: 'gems.pushed',
			response: { success: true },
		});
		const result = await webhooks.gems.pushed.handler(
			{ key: secret } as never,
			{ ...req, payload: gem },
		);
		expect(result).toEqual({ success: true, data: gem });
	},
);

it('rejects altered signed fields, empty secrets, malformed JSON, and duplicate signatures', async () => {
	const req = request(secret);
	for (const rawBody of [
		'{',
		'{}',
		JSON.stringify({ ...gem, version: '14.0' }),
		JSON.stringify({ ...gem, name: 'other' }),
	]) {
		expect(await webhookContract.verify({ ...req, rawBody }, secret)).toBe(
			false,
		);
	}
	expect(webhookContract.eventName({ ...req, rawBody: '{}' })).toBeNull();
	expect(await webhookContract.verify(req, '')).toBe(false);
	expect(await webhookContract.verify(req, secret + 'x')).toBe(false);
	expect(await webhookContract.verify({ ...req, headers: {} }, secret)).toBe(
		false,
	);
	expect(
		await webhookContract.verify(
			{
				...req,
				headers: { ...req.headers, Authorization: req.headers.authorization },
			},
			secret,
		),
	).toBe(false);
});

it('blocks forged deliveries before hooks and exposes only name and version to hooks', async () => {
	const req = request(secret);
	const before = jest
		.fn()
		.mockImplementation((ctx, args) => ({ ctx, args, continue: true }));
	const after = jest.fn();
	const client = createCorsair({
		plugins: [
			rubygems({
				webhookSecret: secret,
				webhookHooks: { gems: { pushed: { before, after } } },
			}),
		],
	});
	expect(
		await processWebhook(
			client,
			{
				...request(secret + 'x').headers,
				'x-corsair-signature': 'forged',
				hubVerified: 'true',
			},
			req.rawBody,
		),
	).toMatchObject({ response: { success: false, statusCode: 401 } });
	expect(before).not.toHaveBeenCalled();
	expect(after).not.toHaveBeenCalled();
	expect(await processWebhook(client, req.headers, req.rawBody)).toMatchObject({
		response: { success: true },
	});
	expect(before.mock.calls[0]?.[1].payload).toEqual(gem);
	expect(after.mock.calls[0]?.[1].data).toEqual(gem);
});
it('routes a trusted Hub replay when the original authorization header has been removed', async () => {
	const req = request(secret);
	const client = createCorsair({ plugins: [rubygems()] });
	expect(
		await processWebhook(client, {}, req.rawBody, undefined, {
			plugin: 'rubygems',
			hubVerified: true,
		}),
	).toMatchObject({
		plugin: 'rubygems',
		action: 'gems.pushed',
		response: { success: true },
	});
});
