import { createHmac } from 'node:crypto';
import type { LumaContext } from './index';
import { luma } from './index';

const plugin = luma();
const route = '11111111-1111-4111-8111-111111111111';
const other = '22222222-2222-4222-8222-222222222222';
const secret = 'whsec_unit-subscription';
const ctx = { key: JSON.stringify({ route, secret }) } as LumaContext;
const payload = {
	type: 'guest.registered',
	actor: { type: 'api_key', api_key_id: 'apik-example' },
	data: {
		id: 'gst-example',
		approval_status: 'approved',
		user_email: 'sample@example.com',
		check_in_qr_code: 'unit-private-check-in',
		event: { id: 'evt-example', calendar_id: 'cal-example' },
	},
};
function request(time = Math.floor(Date.now() / 1000)) {
	const rawBody = JSON.stringify(payload);
	const signature = createHmac('sha256', secret)
		.update(`${time}.${rawBody}`)
		.digest('hex');
	const headers = {
		'Webhook-Timestamp': String(time),
		'Webhook-Signature': `t=${time},v1=${signature}`,
		'Webhook-Id': 'example-delivery',
	};
	return { headers, rawBody, payload, query: { luma_route: route } };
}

it('routes by callback UUID and returns the signed event summary without guest details', async () => {
	const event = request();
	const raw = {
		headers: event.headers,
		body: event.rawBody,
		query: event.query,
	};
	expect(plugin.pluginWebhookMatcher?.(raw)).toBe(true);
	expect(plugin.pluginTenantWebhookMatcher?.(raw)).toEqual({
		linkType: 'webhook_route',
		externalId: route,
	});
	expect(plugin.pluginWebhookMatcher?.({ ...raw, query: {} })).toBe(false);
	await expect(
		plugin.webhooks!.guests.registered.handler(ctx, event),
	).resolves.toEqual({
		success: true,
		data: {
			type: 'guest.registered',
			actor: { type: 'api_key' },
			data: {
				id: 'gst-example',
				approval_status: 'approved',
				event: { id: 'evt-example', calendar_id: 'cal-example' },
			},
		},
	});
});

it('refuses route mismatch, expired signatures and altered bodies', async () => {
	const req = request();
	const handler = plugin.webhooks!.guests.registered.handler;
	for (const invalid of [
		{ ...req, query: { luma_route: other } },
		{ ...req, rawBody: req.rawBody + ' ' },
		request(Math.floor(Date.now() / 1000) - 301),
		{ ...req, headers: { ...req.headers, 'Webhook-Timestamp': '0' } },
	])
		await expect(handler(ctx, invalid)).resolves.toMatchObject({
			success: false,
			statusCode: 401,
		});
});

it('accepts a signed Hub delivery with a verified provider event', async () => {
	await expect(
		plugin.webhooks!.guests.registered.handler(
			{ ...ctx, key: '' },
			{ payload, headers: {}, hubVerified: true },
		),
	).resolves.toMatchObject({ success: true });
});
