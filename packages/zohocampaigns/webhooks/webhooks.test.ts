import type { ZohoCampaignsContext } from '../index';
import {
	matchZohoCampaignsTenantWebhook,
	zohocampaignsWebhooks,
} from './index';

const ctx = { key: 'mock-campaigns-webhook-secret' } as ZohoCampaignsContext;

it.each(Object.entries(zohocampaignsWebhooks.contacts))(
	'verifies and preserves %s webhook payloads',
	async (kind, webhook) => {
		const headers = {
			'x-corsair-campaigns-webhook-id': 'campaigns-tenant-hook-1',
			'x-corsair-campaigns-event': kind,
			'x-corsair-campaigns-secret': 'mock-campaigns-webhook-secret',
			'content-type': 'application/json',
		};
		const body = {
			contactId: '374001000000004001',
			listKey: 'list-1',
			selectedField: { value: 'hello' },
		};
		const delivery = { headers, payload: body, rawBody: JSON.stringify(body) };
		expect(webhook.match({ headers, body })).toBe(true);
		expect(matchZohoCampaignsTenantWebhook({ headers, body })).toEqual({
			linkType: 'webhook_id',
			externalId: 'campaigns-tenant-hook-1',
		});
		await expect(webhook.handler(ctx, delivery)).resolves.toEqual({
			success: true,
			data: body,
		});
		await expect(
			webhook.handler({ ...ctx, key: 'another-tenant-secret' }, delivery),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
		await expect(
			webhook.handler(ctx, { ...delivery, rawBody: '[' }),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
	},
);

it('retains repeated configured webhook fields in a form delivery', async () => {
	const headers = {
		'x-corsair-campaigns-webhook-id': 'campaigns-tenant-hook-2',
		'x-corsair-campaigns-event': 'subscribed',
		'x-corsair-campaigns-secret': 'mock-campaigns-webhook-secret',
		'content-type': 'application/x-www-form-urlencoded',
	};
	const rawBody = 'contactId=374001000000004001&listKey=list-1&listKey=list-2';
	await expect(
		zohocampaignsWebhooks.contacts.subscribed.handler(ctx, {
			headers,
			rawBody,
			payload: {},
		}),
	).resolves.toEqual({
		success: true,
		data: { contactId: '374001000000004001', listKey: ['list-1', 'list-2'] },
	});
});

it('accepts a Hub-verified form payload passed through the dispatcher', async () => {
	const headers = {
		'x-corsair-campaigns-webhook-id': 'workflow-a',
		'x-corsair-campaigns-event': 'subscribed',
		'content-type': 'Application/X-WWW-Form-Urlencoded',
	};
	const payload = {
		contactId: '374001000000004001',
		listKey: ['list-1', 'list-2'],
	};
	await expect(
		zohocampaignsWebhooks.contacts.subscribed.handler(
			{} as ZohoCampaignsContext,
			{ headers, rawBody: JSON.stringify(payload), payload, hubVerified: true },
		),
	).resolves.toEqual({ success: true, data: payload });
});
