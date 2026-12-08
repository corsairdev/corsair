import type { InfluxdbContext } from './index';
import { influxdbWebhooksNested, matchInfluxdbTenantWebhook } from './webhooks';

// Fields added by monitor.notify and the generated InfluxDB HTTP rule.
const payload = {
	_version: 1 as const,
	_notification_rule_id: '37407e232b3911d8',
	_notification_rule_name: 'Temperature exceeds limit',
	_notification_endpoint_id: '09cfb87051cbe000',
	_notification_endpoint_name: 'Operations alert receiver',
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
		linkType: 'webhook_endpoint_id',
		externalId: '09cfb87051cbe000',
	});
	expect(
		matchInfluxdbTenantWebhook({
			headers: {},
			body: { ...payload, _version: 2 },
		}),
	).toBeNull();
});

it('accepts the documented bearer header and preserves the complete record', async () => {
	await expect(handler(context('09cfb87051cbe000'), event)).resolves.toEqual({
		success: true,
		statusCode: 200,
		data: payload,
	});
});

it('rejects wrong tokens and cross-tenant IDs', async () => {
	await expect(
		handler(context('09cfb87051cbe000'), {
			...event,
			headers: { Authorization: 'Bearer incorrect' },
		}),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
	await expect(
		handler(context('09956cbb6d378000'), event),
	).resolves.toMatchObject({ success: false, statusCode: 403 });
});

it('accepts Hub-authenticated alerts without an API or webhook key', async () => {
	const ctx = { options: {}, tenantId: 'warehouse' } as InfluxdbContext;
	await expect(
		handler(ctx, { ...event, headers: {}, hubVerified: true }),
	).resolves.toEqual({
		success: true,
		statusCode: 200,
		data: payload,
	});
});
