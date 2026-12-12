import { createHmac } from 'node:crypto';
import type { ClickFunnelsContext } from './index';
import { clickfunnels } from './index';

const plugin = clickfunnels();
const secret = 'unit-signing-secret';
const payload = {
	event_id: 'event-123',
	event_type: 'contact.identified',
	subject_id: 13,
	subject_type: 'Contact',
	created_at: '2025-01-02T00:00:00Z',
	data: {
		id: 13,
		workspace_id: 42,
		email_address: 'sample@example.com',
		first_name: 'Sample',
	},
};
function request(at = Math.floor(Date.now() / 1000)) {
	const rawBody = JSON.stringify(payload);
	const signature = createHmac('sha256', secret)
		.update(`${at}.${rawBody}`)
		.digest('hex');
	const headers = {
		'X-Webhook-ClickFunnels-Timestamp': String(at),
		'X-Webhook-ClickFunnels-Signature': signature,
	};
	return { rawBody, headers, payload };
}
const ctx = (workspaceId: string) =>
	({ key: JSON.stringify({ workspaceId, secret }) }) as ClickFunnelsContext;

it('matches the published signed event shape, isolates tenants, and omits customer details', async () => {
	const event = request();
	const raw = { headers: event.headers, body: event.rawBody };
	expect(plugin.pluginWebhookMatcher?.(raw)).toBe(true);
	expect(plugin.pluginTenantWebhookMatcher?.(raw)).toEqual({
		linkType: 'workspace_id',
		externalId: '42',
	});
	const handler = plugin.webhooks!.events.received.handler;
	await expect(handler(ctx('42'), event)).resolves.toEqual({
		success: true,
		data: {
			event_id: 'event-123',
			event_type: 'contact.identified',
			subject_id: 13,
			subject_type: 'Contact',
			created_at: '2025-01-02T00:00:00Z',
			workspace_id: '42',
		},
	});
	await expect(handler(ctx('43'), event)).resolves.toMatchObject({
		statusCode: 401,
	});
	await expect(
		handler(ctx('42'), { ...event, rawBody: event.rawBody + ' ' }),
	).resolves.toMatchObject({ statusCode: 401 });
	await expect(
		handler(ctx('42'), request(Math.floor(Date.now() / 1000) - 601)),
	).resolves.toMatchObject({ statusCode: 401 });
	await expect(
		handler(
			{ ...ctx('42'), key: '' },
			{ payload, headers: {}, hubVerified: true },
		),
	).resolves.toMatchObject({ success: true });
});

it.each([
	'subscription.invoice.paid',
	'subscription.line_items.changed',
	'renewal-invoice-payment-declined',
])('accepts the documented event identifier %s', async (event_type) => {
	const event = { ...payload, event_type };
	expect(
		plugin.webhooks!.events.received.match({ headers: {}, body: event }),
	).toBe(true);
	await expect(
		plugin.webhooks!.events.received.handler(ctx('42'), {
			payload: event,
			headers: {},
			hubVerified: true,
		}),
	).resolves.toMatchObject({ success: true, data: { event_type } });
});
