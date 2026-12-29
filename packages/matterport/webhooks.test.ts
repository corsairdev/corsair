import type { MatterportContext } from './index';
import {
	matchMatterportTenant,
	matchMatterportWebhook,
	matterportWebhooks,
} from './webhooks';

const key = Buffer.from('callback-user:whole secret').toString('base64');
const headers = { Authorization: `Basic ${key}` };
const ctx = {
	key,
	tenantId: 'default',
	hasExplicitAccount: false,
	options: { webhookId: 'mock-hook' },
} as unknown as MatterportContext;
const event = {
	webhookId: 'mock-hook',
	modelId: 'mock-model',
	version: 7,
	timestamp: '2027-01-06T12:30:00Z',
	type: 'processed',
	body: { status: 'succeeded', error: 'private detail' },
};

describe('Matterport callbacks', () => {
	it('authenticates the whole credential and returns allowlisted event data', async () => {
		expect(matchMatterportTenant({ headers, body: event })).toEqual({
			linkType: 'webhook_id',
			externalId: 'mock-hook',
		});
		expect(matchMatterportWebhook({ headers, body: event })).toBe(true);
		await expect(
			matterportWebhooks.models.processed.handler(ctx, {
				headers,
				payload: event,
			}),
		).resolves.toEqual({
			success: true,
			statusCode: 200,
			data: { ...event, body: { status: 'succeeded' } },
		});
	});
	it('does not borrow the default registration for a selected account', async () => {
		const selected = { ...ctx, hasExplicitAccount: true };
		await expect(
			matterportWebhooks.models.processed.handler(selected, {
				headers,
				payload: event,
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	});
	it('rejects a wrong registration, token, or duplicate Authorization header', async () => {
		for (const req of [
			{ headers, payload: { ...event, webhookId: 'other-hook' } },
			{
				headers: {
					Authorization:
						'Basic ' + Buffer.from('callback-user:whole').toString('base64'),
				},
				payload: event,
			},
			{
				headers: { ...headers, authorization: headers.Authorization },
				payload: event,
			},
		]) {
			await expect(
				matterportWebhooks.models.processed.handler(ctx, req),
			).resolves.toMatchObject({ success: false, statusCode: 401 });
		}
	});
	it('accepts trusted Hub deliveries and still enforces a configured registration', async () => {
		const request = { headers: {}, payload: event, hubVerified: true };
		const missingCredentials = { ...ctx, key: '' };
		const handler = matterportWebhooks.models.processed.handler;
		await expect(handler(missingCredentials, request)).resolves.toMatchObject({
			success: true,
		});
		await expect(
			handler(missingCredentials, {
				...request,
				payload: { ...event, webhookId: 'other-hook' },
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	});
});
