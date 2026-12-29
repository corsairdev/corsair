import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { fourthwall } from './index';
import { webhookContract, webhookSchemas } from './webhooks';

// The example event in Fourthwall's "Webhook event structure" page, with the key format its
// signature page shows. The signature was made outside this package with Python's hmac module.
const secret = '00000000-0000-0000-0000-000000000000';
const rawBody = `{"testMode":false,"id":"weve_1111111111111111111111","webhookId":"wcon_2222222222222222222222","shopId":"sh_33333333-3333-3333-3333-333333333333","type":"DONATION","apiVersion":"V1","createdAt":"2026-01-15T15:05:11.078Z","data":{"id":"don_4444444444444444444444","shopId":"sh_33333333-3333-3333-3333-333333333333","status":"COMPLETED","email":"supporter@example.com","username":"Example Supporter","message":"Keep up the good work","amounts":{"total":{"value":10,"currency":"USD"}},"createdAt":"2026-01-15T15:05:10.512Z","updatedAt":"2026-01-15T15:05:10.987Z"}}`;
const signature = '3fTuOS/mDHeVi7M8ARDk5m0R+wNMmWnTyrsRPCr86ps=';
const request = (header = 'x-fourthwall-hmac-sha256', value = signature) => ({
	url: 'https://example.org/hook',
	query: {},
	rawBody,
	headers: { [header]: value, 'content-type': 'application/json' },
});

it('accepts a delivery signed with the shop key or the app key', () => {
	for (const header of [
		'x-fourthwall-hmac-sha256',
		'x-fourthwall-hmac-apps-sha256',
	]) {
		expect(webhookContract.verify(request(header), secret)).toBe(true);
		expect(webhookContract.eventName(request(header))).toBe(
			'donations.received',
		);
	}
});
it.each([
	[{ order: { id: 'ord_1' }, update: {} }, 'ord_1'],
	[{ product: { id: 'prd_1' } }, 'prd_1'],
	[{ product: { results: [{ id: 'prd_2' }], page: 0 } }, 'prd_2'],
	[{ cartId: 'crt_1' }, 'crt_1'],
	[{ appId: 'app_1' }, 'app_1'],
	[{ email: 'sam@example.org' }, undefined],
])('finds the record in %j', async (data, expected) => {
	const after = jest.fn();
	const client = createCorsair({
		plugins: [
			fourthwall({
				webhookSecret: secret,
				webhookHooks: { donations: { received: { after } } },
			}),
		],
	});
	const body = JSON.stringify({ ...JSON.parse(rawBody), data });
	const signed = createHmac('sha256', secret).update(body).digest('base64');
	const { headers } = request('x-fourthwall-hmac-sha256', signed);
	expect((await processWebhook(client, headers, body)).response?.success).toBe(
		true,
	);
	expect(after.mock.calls[0][1].data.resourceId).toBe(expected);
});
it('refuses a changed body, another key and a missing signature', () => {
	expect(
		webhookContract.verify(
			{ ...request(), rawBody: rawBody.replace('"value":10', '"value":99') },
			secret,
		),
	).toBe(false);
	expect(webhookContract.verify(request(), 'other')).toBe(false);
	expect(webhookContract.verify(request(), '')).toBe(false);
	expect(webhookContract.verify(request('x-other'), secret)).toBe(false);
	expect(
		webhookContract.verify(request('x-fourthwall-hmac-sha256', 'abc'), secret),
	).toBe(false);
	expect(
		webhookContract.eventName({ ...request(), rawBody: '{"type":"NEW"}' }),
	).toBeNull();
});
it('gives a hook the IDs and no customer details', async () => {
	const before = jest.fn(async (ctx, args) => ({ ctx, args, continue: true }));
	const after = jest.fn();
	const client = createCorsair({
		plugins: [
			fourthwall({
				webhookSecret: secret,
				webhookHooks: { donations: { received: { before, after } } },
			}),
		],
	});
	const { headers } = request();
	const { response } = await processWebhook(client, headers, rawBody);
	expect(response?.success).toBe(true);
	expect(after.mock.calls[0][1].data).toEqual({
		id: 'weve_1111111111111111111111',
		webhookId: 'wcon_2222222222222222222222',
		shopId: 'sh_33333333-3333-3333-3333-333333333333',
		type: 'DONATION',
		testMode: false,
		createdAt: '2026-01-15T15:05:11.078Z',
		resourceId: 'don_4444444444444444444444',
	});
	const { payload } = before.mock.calls[0]![1];
	expect(payload).toEqual(JSON.parse(rawBody));
	const published = webhookSchemas['donations.received'].payload;
	expect(published.parse(payload)).toEqual(payload);
	await processWebhook(client, headers, rawBody + ' ');
	expect(before).toHaveBeenCalledTimes(1);
	expect(after).toHaveBeenCalledTimes(1);
});
