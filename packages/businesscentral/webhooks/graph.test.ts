import type { BusinessCentralContext } from '../index';
import {
	businesscentralWebhooks,
	matchBusinessCentralWebhook,
	matchBusinessCentralWebhookTenant,
} from './graph';

// Microsoft Learn: Working with webhooks, Notifications and change types.
const event = {
	subscriptionId: 'webhookItemsId',
	clientState: 'someClientState',
	expirationDateTime: '2018-10-29T07:52:31Z',
	resource:
		'api/v2.0/companies(b18aed47-c385-49d2-b954-dbdf8ad71780)/items(26814998-936a-401c-81c1-0e848a64971d)',
	changeType: 'updated' as const,
	lastModifiedDateTime: '2018-10-26T12:54:20.467Z',
};
const ctx = { key: event.clientState } as BusinessCentralContext;

describe('Business Central webhook delivery', () => {
	it('accepts a Hub-verified notification with no webhook key', async () => {
		const { clientState: _clientState, ...notification } = event;
		await expect(
			businesscentralWebhooks.records.changed.handler(
				{} as BusinessCentralContext,
				{ payload: { value: [notification] }, headers: {}, hubVerified: true },
			),
		).resolves.toMatchObject({
			success: true,
			statusCode: 200,
			data: { value: [notification] },
		});
	});

	it('routes the vendor sample by subscription and preserves its notification fields', async () => {
		const body = { value: [event] };
		expect(matchBusinessCentralWebhook({ headers: {}, body })).toBe(true);
		expect(matchBusinessCentralWebhookTenant({ headers: {}, body })).toEqual({
			linkType: 'subscription_id',
			externalId: 'webhookItemsId',
		});
		const { clientState: _secret, ...publicEvent } = event;
		await expect(
			businesscentralWebhooks.records.changed.handler(ctx, {
				headers: {},
				payload: body,
			}),
		).resolves.toEqual({
			success: true,
			statusCode: 200,
			data: { value: [publicEvent] },
		});
	});

	it('rejects the wrong client state and rejects deliveries spanning subscriptions', async () => {
		const changed = businesscentralWebhooks.records.changed;
		await expect(
			changed.handler(ctx, {
				headers: {},
				payload: { value: [{ ...event, clientState: 'wrong' }] },
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
		const body = { value: [event, { ...event, subscriptionId: 'other' }] };
		expect(matchBusinessCentralWebhookTenant({ headers: {}, body })).toBeNull();
		await expect(
			changed.handler(ctx, { headers: {}, payload: body }),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
	});

	it('returns the validation token in a plaintext response', async () => {
		const query = {
			corsairPlugin: 'businesscentral',
			validationToken: 'opaque validation token',
		};
		await expect(
			businesscentralWebhooks.subscriptions.subscriptionValidation.handler(
				{} as BusinessCentralContext,
				{ headers: {}, payload: {}, query, hubVerified: true },
			),
		).resolves.toMatchObject({
			success: true,
			statusCode: 200,
			responseHeaders: { 'content-type': 'text/plain; charset=utf-8' },
			returnToSender: { validationToken: 'opaque validation token' },
		});
	});
});

it('routes a serialized notification envelope by subscription ID', () => {
	const body = JSON.stringify({ value: [event] });
	expect(matchBusinessCentralWebhook({ headers: {}, body })).toBe(true);
	expect(matchBusinessCentralWebhookTenant({ headers: {}, body })).toEqual({
		linkType: 'subscription_id',
		externalId: 'webhookItemsId',
	});
});
