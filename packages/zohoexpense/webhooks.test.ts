import { createHmac } from 'node:crypto';
import type { ZohoExpenseContext } from './index';
import { zohoexpense } from './index';
import { workflowEvent } from './webhooks';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const payload = {
	expense_report: { expense_report_id: '10001', status: 'reimbursed' },
};
const rawBody = JSON.stringify(payload);
const key = 'fixturesecret123';
const ctx = { key } as ZohoExpenseContext;
const sign = (message: string) =>
	createHmac('sha256', key).update(message).digest('base64');
const headers = {
	'content-type': 'application/json',
	'x-corsair-webhook-provider': 'zohoexpense',
	'x-zoho-webhook-signature': sign(
		'departmentFinance Teameventreportorganization_id10234695' + rawBody,
	),
};

it('verifies a JSON workflow using sorted query pairs and the original body', async () => {
	expect(zohoexpense().pluginWebhookMatcher?.({ headers, body: payload })).toBe(
		true,
	);
	await expect(
		workflowEvent.handler(ctx, {
			payload,
			rawBody,
			headers,
			query: {
				event: 'report',
				department: 'Finance Team',
				organization_id: '10234695',
			},
		}),
	).resolves.toEqual({ success: true, data: payload });
	await expect(
		workflowEvent.handler({} as typeof ctx, {
			payload,
			rawBody,
			headers: { 'content-type': 'application/json' },
			hubVerified: true,
		}),
	).resolves.toEqual({ success: true, data: payload });
});

it('verifies decoded form fields and query values together', async () => {
	await expect(
		workflowEvent.handler(ctx, {
			payload: {},
			rawBody: 'expense_id=10001&name=Site+Visit',
			headers: {
				...headers,
				'content-type': 'application/x-www-form-urlencoded',
				'x-zoho-webhook-signature': sign(
					'eventupdatedexpense_id10001nameSite Visit',
				),
			},
			query: { event: 'updated' },
		}),
	).resolves.toEqual({
		success: true,
		data: { expense_id: '10001', name: 'Site Visit' },
	});
});

it('rejects incorrect signatures and tampered query values', async () => {
	await expect(
		workflowEvent.handler(ctx, {
			payload,
			rawBody,
			headers,
			query: {
				event: 'report',
				department: 'Finance Team',
				organization_id: '10234696',
			},
		}),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});

it('rejects a signed value that is not a JSON object', async () => {
	await expect(
		workflowEvent.handler(ctx, {
			payload: {},
			rawBody: '[]',
			headers: { ...headers, 'x-zoho-webhook-signature': sign('[]') },
		}),
	).resolves.toMatchObject({ success: false, statusCode: 400 });
});

it('routes using the Zoho organization ID, separately from signature verification', () => {
	const matcher = zohoexpense().pluginTenantWebhookMatcher;
	expect(
		matcher?.({
			headers,
			body: payload,
			query: { organization_id: '10234695' },
		}),
	).toEqual({ linkType: 'organization_id', externalId: '10234695' });
	expect(
		matcher?.({
			headers,
			body: payload,
			query: { organization_id: ['10234695', '10234696'] },
		}),
	).toBeNull();
});
