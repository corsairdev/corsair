import { createHmac } from 'node:crypto';
import type { ZohoBillingContext } from '../index';
import {
	billingSignatureInput,
	matchZohoBillingTenantWebhook,
	verifyZohoBillingWebhook,
	zohobillingWebhooks,
} from './index';

it('matches the published Zoho Billing message construction', () => {
	const rawBody = '{"created_date":"2019-03-06","event_id":"5675"}';
	expect(
		billingSignatureInput(rawBody, { subscription_id: '90343', name: 'basic' }),
	).toBe(
		'namebasicsubscription_id90343{"created_date":"2019-03-06","event_id":"5675"}',
	);
});

it('verifies the raw JSON and tenant ID together and returns the full payload', async () => {
	const ctx = { key: 'mockBillingSecret' } as ZohoBillingContext;
	const payload = {
		created_date: '2019-03-06',
		event_id: '5675',
		data: { type: 'subscription' },
	};
	const rawBody = JSON.stringify(payload);
	const delivery = {
		headers: {
			'x-zoho-webhook-signature': createHmac('sha256', ctx.key)
				.update('namebasicorganization_id10234695' + rawBody)
				.digest('hex'),
		},
		rawBody,
		query: { organization_id: '10234695', name: 'basic' },
		payload,
	};
	expect(
		matchZohoBillingTenantWebhook({
			headers: delivery.headers,
			query: delivery.query,
			body: payload,
		}),
	).toEqual({ linkType: 'organization_id', externalId: '10234695' });
	expect(verifyZohoBillingWebhook(delivery, ctx.key)).toBe(true);
	expect(
		verifyZohoBillingWebhook(
			{
				...delivery,
				query: { ...delivery.query, organization_id: '10234696' },
			},
			ctx.key,
		),
	).toBe(false);
	expect(
		verifyZohoBillingWebhook({ ...delivery, rawBody: `${rawBody} ` }, ctx.key),
	).toBe(false);
	await expect(
		zohobillingWebhooks.workflows.triggered.handler(ctx, delivery),
	).resolves.toEqual({ success: true, data: payload });
	await expect(
		zohobillingWebhooks.workflows.triggered.handler({} as typeof ctx, {
			...delivery,
			headers: {},
			hubVerified: true,
		}),
	).resolves.toEqual({ success: true, data: payload });
});
