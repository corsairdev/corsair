import { createHash, generateKeyPairSync, sign } from 'node:crypto';
import type { EbayContext } from '../index';
import { ebayWebhooks, matchEbayTenantWebhook } from './index';

const endpoint =
	'https://example.com/webhooks?ebay_destination_id=destination01';

afterEach(() => jest.restoreAllMocks());

it('answers the endpoint challenge using the exact destination URL', async () => {
	const options = { notificationEndpoint: endpoint };
	const ctx = {
		key: 'sample-verification-token-fixture',
		options,
	} as EbayContext;
	const query = {
		challengeCode: 'sample-challenge',
		ebay_destination_id: 'destination01',
	};
	const expected = createHash('sha256')
		.update(`${query.challengeCode}${ctx.key}${endpoint}`)
		.digest('hex');
	expect(matchEbayTenantWebhook({ body: {}, headers: {}, query })).toEqual({
		linkType: 'ebay_destination_id',
		externalId: 'destination01',
	});
	await expect(
		ebayWebhooks.notifications.verifyEndpoint.handler(ctx, {
			payload: query,
			headers: {},
			query,
		}),
	).resolves.toMatchObject({
		success: true,
		returnToSender: { challengeResponse: expected },
	});
});

it('looks up the eBay verification key and rejects any altered notification bytes', async () => {
	const pair = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
	const identity = { userId: 'test-ebay-user' };
	const payload = {
		metadata: { topic: 'MARKETPLACE_ACCOUNT_DELETION' },
		notification: { notificationId: 'delivery123', data: identity },
	};
	const rawBody = JSON.stringify(payload);
	const signed = sign('sha256', Buffer.from(rawBody), pair.privateKey).toString(
		'base64',
	);
	const headers = {
		'X-EBAY-SIGNATURE': Buffer.from(
			JSON.stringify({
				kid: 'key-fixture-1',
				alg: 'ecdsa',
				digest: 'sha256',
				signature: signed,
			}),
		).toString('base64'),
	};
	const ctx = {
		key: '',
		options: {
			sandbox: true,
			notificationClientId: 'fixture-app',
			notificationClientSecret: 'fixture-app-secret',
		},
	} as EbayContext;
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ access_token: 'fixture-application-token' }),
		)
		.mockResolvedValueOnce(
			Response.json({
				key: pair.publicKey.export({ type: 'spki', format: 'pem' }),
			}),
		);
	expect(matchEbayTenantWebhook({ body: rawBody, headers })).toEqual({
		linkType: 'ebay_user_id',
		externalId: 'test-ebay-user',
	});
	await expect(
		ebayWebhooks.notifications.receive.handler(ctx, {
			headers,
			payload,
			rawBody,
		}),
	).resolves.toEqual({ success: true, statusCode: 204, data: payload });
	expect(fetch.mock.calls.map(([url]) => String(url))).toEqual([
		'https://api.sandbox.ebay.com/identity/v1/oauth2/token',
		'https://api.sandbox.ebay.com/commerce/notification/v1/public_key/key-fixture-1',
	]);
	await expect(
		ebayWebhooks.notifications.receive.handler(ctx, {
			headers,
			payload,
			rawBody: rawBody + ' ',
		}),
	).resolves.toMatchObject({ success: false, statusCode: 412 });
});
