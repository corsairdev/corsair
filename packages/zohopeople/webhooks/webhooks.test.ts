import type { ZohoPeopleContext } from '../index';
import { matchZohoPeopleTenantWebhook, zohopeopleWebhooks } from './index';

it('reads a Zoho People form event only under its tenant secret', async () => {
	const headers = {
		'x-corsair-people-webhook-id': 'workflow-a',
		'x-corsair-people-secret': 'mock-people-secret',
		'content-type': 'application/json',
	};
	const payload = {
		Employee_ID: '100002000000040456',
		Leave_Type: 'Annual Leave',
		other: { value: true },
	};
	const request = { headers, rawBody: JSON.stringify(payload), payload };
	const ctx = { key: 'mock-people-secret' } as ZohoPeopleContext;
	const webhook = zohopeopleWebhooks.forms.changed;
	expect(webhook.match({ headers, body: payload })).toBe(true);
	expect(matchZohoPeopleTenantWebhook({ headers, body: payload })).toEqual({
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
