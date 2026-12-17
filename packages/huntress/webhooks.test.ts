import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { huntress } from './index';
import { webhookContract } from './webhooks';

const key = randomBytes(32);
const webhookSecret = 'whsec_' + key.toString('base64');
const plugin = huntress({ webhookSecret });
const handler = createCorsair({ plugins: [plugin] }).huntress.webhooks
	.notifications.received.handler;
const now = 1797516000;
beforeEach(() => {
	jest.spyOn(Date, 'now').mockReturnValue(now * 1000);
});
afterEach(() => {
	jest.restoreAllMocks();
});
function delivery(timestamp = now, rawBody = '{ "details": "private" }') {
	const id = 'msg_fixture';
	const signature = createHmac('sha256', key)
		.update([id, timestamp, rawBody].join('.'))
		.digest('base64');
	return {
		headers: {
			'Svix-Id': id,
			'svix-timestamp': String(timestamp),
			'svix-signature': 'v1,old v1,' + signature,
		},
		rawBody,
		payload: { spoofed: true },
		url: '',
		query: {},
	};
}
it.each([-300, 0, 300])(
	'verifies a rotated Svix signature at offset %i and returns only delivery metadata',
	async (offset) => {
		const request = delivery(now + offset);
		expect(
			plugin.pluginWebhookMatcher?.({ ...request, body: request.rawBody }),
		).toBe(true);
		expect(webhookContract.verify(request, webhookSecret)).toBe(true);
		expect(webhookContract.eventName(request)).toBe('notifications.received');
		await expect(handler(request)).resolves.toEqual({
			success: true,
			statusCode: 200,
			data: { deliveryId: 'msg_fixture', timestamp: now + offset },
		});
	},
);
it.each([-301, 301])(
	'rejects correctly signed timestamps outside tolerance at %i',
	async (offset) => {
		await expect(handler(delivery(now + offset))).resolves.toMatchObject({
			success: false,
			statusCode: 401,
		});
	},
);
it('rejects changed bytes, missing raw body, invalid secrets and malformed headers', async () => {
	const r = delivery();
	for (const rawBody of [undefined, '{"details":"private"}'])
		await expect(handler({ ...r, rawBody })).resolves.toMatchObject({
			statusCode: 401,
		});
	for (const overrides of [
		{ 'Svix-Id': 'other' },
		{ 'svix-id': 'duplicate' },
		{ 'svix-timestamp': '123x' },
		{ 'svix-signature': 'v1,invalid' },
		{ 'svix-signature': undefined },
	]) {
		await expect(
			handler({ ...r, headers: { ...r.headers, ...overrides } }),
		).resolves.toMatchObject({ statusCode: 401 });
	}
	for (const secret of [
		'',
		'whsec_!!!',
		'whsec_' + randomBytes(32).toString('base64'),
	])
		expect(webhookContract.verify(r, secret)).toBe(false);
});
it('rejects a signed non-object without reflecting its content', async () => {
	await expect(handler(delivery(now, '["private"]'))).resolves.toEqual({
		success: false,
		statusCode: 400,
		error: 'Invalid Huntress notification',
	});
});
it('prefers the stored signing secret and isolates explicitly selected accounts', async () => {
	const build = plugin.keyBuilder!;
	const context = (hasExplicitAccount: boolean, secret: string | null) =>
		({
			tenantId: 'default',
			hasExplicitAccount,
			keys: { get_webhook_signature: async () => secret },
		}) as unknown as Parameters<typeof build>[0];
	await expect(build(context(false, 'stored'), 'webhook')).resolves.toBe(
		'stored',
	);
	await expect(build(context(true, null), 'webhook')).resolves.toBe('');
});

it('routes a signed webhook-* delivery and exposes only receipt metadata', async () => {
	const request = delivery();
	const signed = {
		...request,
		headers: {
			'Webhook-Id': request.headers['Svix-Id'],
			'webhook-timestamp': request.headers['svix-timestamp'],
			'webhook-signature': request.headers['svix-signature'],
		},
	};
	expect(
		plugin.pluginWebhookMatcher?.({ ...signed, body: signed.rawBody }),
	).toBe(true);
	expect(webhookContract.eventName(signed)).toBe('notifications.received');
	expect(webhookContract.verify(signed, webhookSecret)).toBe(true);
	await expect(handler(signed)).resolves.toEqual({
		success: true,
		statusCode: 200,
		data: { deliveryId: 'msg_fixture', timestamp: now },
	});
	await expect(handler({ ...signed, rawBody: '{}' })).resolves.toMatchObject({
		statusCode: 401,
	});
});
it('rejects mixed and ambiguous signing headers', async () => {
	const request = delivery();
	const { 'svix-signature': signature, ...rest } = request.headers;
	for (const headers of [
		{ ...rest, 'webhook-signature': signature },
		{ ...request.headers, 'webhook-id': 'msg_fixture' },
	]) {
		const mixed = { ...request, headers };
		expect(
			plugin.pluginWebhookMatcher?.({ ...mixed, body: mixed.rawBody }),
		).toBe(false);
		expect(webhookContract.eventName(mixed)).toBeNull();
		expect(webhookContract.verify(mixed, webhookSecret)).toBe(false);
		await expect(handler(mixed)).resolves.toMatchObject({ statusCode: 401 });
	}
});
it('selects Huntress on its dedicated route without bypassing verification', async () => {
	const app = createCorsair({ plugins: [plugin] });
	const { headers, rawBody } = delivery();
	const route = { plugin: 'huntress' };
	await expect(
		processWebhook(app, headers, rawBody, undefined, route),
	).resolves.toMatchObject({ plugin: 'huntress', response: { success: true } });
	await expect(
		processWebhook(app, headers, '{}', undefined, route),
	).resolves.toMatchObject({
		plugin: 'huntress',
		response: { success: false, statusCode: 401 },
	});
	await expect(
		processWebhook(app, headers, rawBody, undefined, { plugin: 'resend' }),
	).resolves.toMatchObject({ plugin: null });
});
