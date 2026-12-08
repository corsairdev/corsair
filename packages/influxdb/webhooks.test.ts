import type { InfluxdbContext } from './index';
import { influxdbWebhooksNested, matchInfluxdbTenantWebhook } from './webhooks';

// Fields added by monitor.notify and the generated InfluxDB HTTP rule.
const payload = {
	_version: 1 as const,
	_notification_rule_id: '0000000000000001',
	_notification_rule_name: 'example-rule-name',
	_notification_endpoint_id: '0000000000000002',
	_notification_endpoint_name: 'example-endpoint-name',
	_level: 'crit',
	_message: 'Critical alert',
	_measurement: 'notifications',
	room: 'Kitchen',
};
const headers = {
	Authorization: 'Bearer mock-influx-notification-token',
	'Content-Type': 'application/json',
};
const key = 'mock-influx-notification-token';
const event = { headers, payload, rawBody: JSON.stringify(payload) };
const handler = influxdbWebhooksNested.notifications.received.handler;
function context(endpoint: string) {
	return { key, options: { webhookEndpointId: endpoint } } as InfluxdbContext;
}

it('routes the native alert by the notification endpoint ID', () => {
	expect(matchInfluxdbTenantWebhook({ headers, body: payload })).toEqual({
		linkType: 'notification_endpoint_id',
		externalId: '0000000000000002',
	});
	expect(matchInfluxdbTenantWebhook({ headers: {}, body: payload })).toBeNull();
});

it('accepts the documented bearer header and preserves the complete record', async () => {
	await expect(handler(context('0000000000000002'), event)).resolves.toEqual({
		success: true,
		statusCode: 200,
		data: payload,
	});
});

it('rejects wrong tokens and cross-tenant IDs', async () => {
	await expect(
		handler(context('0000000000000002'), {
			...event,
			headers: { Authorization: 'Bearer incorrect' },
		}),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
	await expect(
		handler(context('0000000000000003'), event),
	).resolves.toMatchObject({ success: false, statusCode: 403 });
});
