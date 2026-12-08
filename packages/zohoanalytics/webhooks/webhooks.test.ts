import type { ZohoAnalyticsContext } from '../index';
import {
	matchZohoAnalyticsTenantWebhook,
	zohoanalyticsWebhooks,
} from './index';

it('reads a Zoho Analytics alert only under its tenant secret', async () => {
	const headers = {
		'x-corsair-analytics-webhook-id': 'workflow-a',
		'x-corsair-analytics-secret': 'mock-analytics-secret',
		'content-type': 'application/json',
	};
	const payload = {
		event: 'newOrders',
		severity: 'info',
		other: { value: true },
	};
	const request = { headers, rawBody: JSON.stringify(payload), payload };
	const ctx = { key: 'mock-analytics-secret' } as ZohoAnalyticsContext;
	const webhook = zohoanalyticsWebhooks.alerts.triggered;
	expect(webhook.match({ headers, body: payload })).toBe(true);
	expect(matchZohoAnalyticsTenantWebhook({ headers, body: payload })).toEqual({
		linkType: 'webhook_id',
		externalId: 'workflow-a',
	});
	await expect(webhook.handler(ctx, request)).resolves.toEqual({
		success: true,
		data: payload,
	});
	await expect(
		webhook.handler({} as typeof ctx, {
			...request,
			headers: {},
			hubVerified: true,
		}),
	).resolves.toEqual({ success: true, data: payload });
	await expect(
		webhook.handler({ ...ctx, key: 'another-tenant-secret' }, request),
	).resolves.toMatchObject({ statusCode: 401 });
	await expect(
		webhook.handler(ctx, { ...request, rawBody: '[' }),
	).resolves.toMatchObject({ statusCode: 400 });
});
