import { createHash, generateKeyPairSync, sign } from 'node:crypto';
import type {
	EbayContext,
	EbayKeyBuilderContext,
	EbayPluginOptions,
} from '../index';
import { ebay } from '../index';
import { ebayWebhooks, matchEbayTenantWebhook } from './index';

const endpoint =
	'https://example.com/webhooks?ebay_destination_id=destination01';

afterEach(() => jest.restoreAllMocks());

it('answers the endpoint challenge using the exact destination URL', async () => {
	const options = {
		notificationEndpoint: endpoint,
		webhookSecret: 'destination-signature-fixture',
	};
	const ctx = {
		key: options.webhookSecret,
		options,
	} as EbayContext;
	const query = {
		challenge_code: 'sample-challenge',
		ebay_destination_id: 'destination01',
	};
	const expected = createHash('sha256')
		.update(`${query.challenge_code}${ctx.key}${endpoint}`)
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
	const hubContext = {
		options,
		keys: { get_webhook_signature: async () => 'different-stored-fixture' },
	} as unknown as EbayContext;
	const verified = await ebayWebhooks.notifications.verifyEndpoint.handler(
		hubContext,
		{
			hubVerified: true,
			payload: query,
			headers: {},
			query,
		},
	);
	expect(verified).toMatchObject({
		success: true,
		returnToSender: { challengeResponse: expected },
	});
	expect(verified?.statusCode ?? 200).toBe(200);
});

it.each(['default', 'sandbox-seller'])(
	'looks up the %s notification key on a cold cache and rejects altered bytes',
	async (tenantId) => {
		const kid = `notices-${tenantId}`;
		const pair = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
		const identity = { userId: 'test-ebay-user' };
		const payload = {
			metadata: { topic: 'MARKETPLACE_ACCOUNT_DELETION' },
			notification: { notificationId: 'delivery123', data: identity },
		};
		const rawBody = JSON.stringify(payload);
		const signed = sign('sha1', Buffer.from(rawBody), pair.privateKey).toString(
			'base64',
		);
		const headers = {
			'X-EBAY-SIGNATURE': Buffer.from(
				JSON.stringify({
					kid,
					alg: 'ecdsa',
					digest: 'SHA1',
					signature: signed,
				}),
			).toString('base64'),
		};
		const ctx = {
			key: '',
			tenantId,
			keys: { get_api_domain: async () => 'https://api.sandbox.ebay.com' },
			options: {
				sandbox: true,
				notificationClientId: 'fixture-app',
				notificationClientSecret: 'fixture-app-secret',
				getNotificationCredentials: async (id: string) =>
					id === 'sandbox-seller'
						? {
								clientId: 'tenant-app',
								clientSecret: 'tenant-app-secret-fixture',
							}
						: undefined,
			},
		} as EbayContext;
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ access_token: 'fixture-application-token' }),
			)
			.mockResolvedValueOnce(
				Response.json({
					key: String(
						pair.publicKey.export({ type: 'spki', format: 'pem' }),
					).replace(/\n/g, ''),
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
		await expect(
			ebayWebhooks.notifications.receive.handler({} as EbayContext, {
				hubVerified: true,
				headers: {},
				payload,
			}),
		).resolves.toEqual({ success: true, statusCode: 204, data: payload });
		expect(fetch.mock.calls.map(([url]) => String(url))).toEqual([
			'https://api.sandbox.ebay.com/identity/v1/oauth2/token',
			`https://api.sandbox.ebay.com/commerce/notification/v1/public_key/${kid}`,
		]);
		await expect(
			ebayWebhooks.notifications.receive.handler(ctx, {
				headers,
				payload,
				rawBody: rawBody + ' ',
			}),
		).resolves.toMatchObject({ success: false, statusCode: 412 });
	},
);

it('uses the application grant for destination creation on a seller connection', async () => {
	const plugin = ebay<EbayPluginOptions>({
		sandbox: false,
		notificationClientId: 'fixture-app',
		notificationClientSecret: 'fixture-app-secret',
	});
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json({ access_token: 'fixture-application-token' }),
		);
	await expect(
		plugin.keyBuilder!(
			{
				authType: 'oauth_2',
				options: plugin.options ?? {},
				tenantId: 'seller',
				meteredOperationId: 'destination.create',
				keys: {
					get_api_domain: async () => 'https://api.sandbox.ebay.com',
					get_integration_credentials: async () => ({
						client_id: 'seller-app',
						client_secret: 'seller-app-verification-fixture',
					}),
				} as Extract<EbayKeyBuilderContext, { authType: 'oauth_2' }>['keys'],
			},
			'endpoint',
		),
	).resolves.toBe('fixture-application-token');
	expect(fetch).toHaveBeenCalledWith(
		'https://api.sandbox.ebay.com/identity/v1/oauth2/token',
		expect.objectContaining({
			method: 'POST',
			body: new URLSearchParams({
				grant_type: 'client_credentials',
				scope: 'https://api.ebay.com/oauth/api_scope',
			}),
		}),
	);
});

it('links the OAuth seller using the identity response', async () => {
	const plugin = ebay({ sandbox: true });
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json({ userId: 'seller-opaque-id', username: 'ignored' }),
		);
	await expect(
		plugin.oauthWebhookTenantLinkResolver?.({
			access_token: 'seller-access-fixture',
			token_type: 'Bearer',
			expires_in: 7200,
		}),
	).resolves.toEqual({
		linkType: 'ebay_user_id',
		externalId: 'seller-opaque-id',
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://apiz.sandbox.ebay.com/commerce/identity/v1/user/',
		expect.objectContaining({
			headers: { Authorization: 'Bearer seller-access-fixture' },
		}),
	);
});
