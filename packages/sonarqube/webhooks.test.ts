import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { sonarqube } from './index';
import { events, webhookSchemas } from './webhooks';

const secret = randomBytes(32).toString('hex');
const plugin = sonarqube({ webhookSecret: secret });
const client = createCorsair({ plugins: [plugin] });
const contract = plugin.webhookContract!;
const deliveries = {
	analysis: {
		taskId: 'AU-Tpxb--iU5OvuD2FLy',
		status: 'SUCCESS',
		qualityGate: { status: 'OK' },
	},
} as const;
function delivery(event: keyof typeof deliveries) {
	const rawBody = JSON.stringify({
		...deliveries[event],
		privateField: 'private@example.org',
	});
	const headers = {
		'x-sonar-webhook-hmac-sha256':
			'' + createHmac('sha256', secret).update(rawBody).digest('hex'),
	};
	return { rawBody, headers, query: {}, url: 'https://example.org/callback' };
}
it.each(Object.entries(events))(
	'accepts a signed %s and routes it to %s',
	async (event, action) => {
		const req = delivery(event as keyof typeof deliveries);
		expect(await contract.verify(req, secret)).toBe(true);
		expect(contract.eventName(req)).toBe(action);
		const incoming = webhookSchemas[action]!.payload.parse(
			JSON.parse(req.rawBody),
		);
		expect(incoming).not.toHaveProperty('kind');
		const result = await processWebhook(client, req.headers, req.rawBody);
		expect(result).toMatchObject({
			plugin: 'sonarqube',
			action,
			response: { success: true },
		});
		expect(JSON.stringify(result.response)).not.toContain(
			'private@example.org',
		);
	},
);
it('rejects forgeries, malformed JSON, duplicate and missing signature headers', async () => {
	const req = delivery('analysis');
	expect(
		await contract.verify({ ...req, rawBody: req.rawBody + ' ' }, secret),
	).toBe(false);
	expect(await contract.verify(req, secret + 'x')).toBe(false);
	expect(await contract.verify(req, '')).toBe(false);
	expect(await contract.verify({ ...req, headers: {} }, secret)).toBe(false);
	expect(
		await contract.verify(
			{
				...req,
				headers: { ...req.headers, 'X-SONAR-WEBHOOK-HMAC-SHA256': 'other' },
			},
			secret,
		),
	).toBe(false);
	expect(contract.eventName({ ...req, rawBody: '{}' })).toBeNull();
	expect(await contract.verify({ ...req, rawBody: '{' }, secret)).toBe(false);
});
it('invokes the configured event callback through core', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			sonarqube({
				webhookSecret: secret,
				webhookHooks: { analysis: { completed: { after } } },
			}),
		],
	});
	const req = delivery('analysis');
	await processWebhook(app, req.headers, req.rawBody);
	expect(after).toHaveBeenCalledTimes(1);
});
it('rejects forged deliveries before a caller can skip the handler', async () => {
	const before = jest.fn((ctx, args) => ({
		ctx,
		args,
		continue: false as const,
	}));
	const hooked = createCorsair({
		plugins: [
			sonarqube({
				webhookSecret: secret,
				webhookHooks: { analysis: { completed: { before } } },
			}),
		],
	});
	const req = delivery('analysis');
	await processWebhook(hooked, req.headers, req.rawBody + ' ');
	expect(before).not.toHaveBeenCalled();
	await processWebhook(hooked, req.headers, req.rawBody);
	expect(before).toHaveBeenCalledTimes(1);
});
