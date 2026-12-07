import { generateKeyPairSync, sign } from 'node:crypto';
import { webhooks } from './index';

const { privateKey, publicKey } = generateKeyPairSync('rsa', {
	modulusLength: 2048,
});
const pubsub = {
	audience: 'https://example.test/play-webhook',
	serviceAccountEmail: 'push@example.test',
	subscription: 'projects/example-project/subscriptions/play-billing',
};
const encode = (value: unknown) =>
	Buffer.from(JSON.stringify(value)).toString('base64url');

function signed(overrides: Record<string, unknown> = {}) {
	const now = Math.floor(Date.now() / 1000);
	const payload = encode({
		iss: 'https://accounts.google.com',
		aud: pubsub.audience,
		email: pubsub.serviceAccountEmail,
		email_verified: true,
		iat: now - 1,
		exp: now + 900,
		...overrides,
	});
	const text = `${encode({ alg: 'RS256', kid: 'example-key' })}.${payload}`;
	return `${text}.${sign('RSA-SHA256', Buffer.from(text), privateKey).toString('base64url')}`;
}

describe('Google Play real-time developer notifications', () => {
	beforeEach(() => {
		jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
			Response.json({
				keys: [{ ...publicKey.export({ format: 'jwk' }), kid: 'example-key' }],
			}),
		);
	});
	afterEach(() => jest.restoreAllMocks());

	it.each([
		[
			'subscription',
			'subscriptionNotification',
			{ version: '1.0', notificationType: 4, purchaseToken: 'sample-purchase' },
			{ notificationType: 4 },
		],
		[
			'oneTimeProduct',
			'oneTimeProductNotification',
			{
				version: '1.0',
				notificationType: 1,
				purchaseToken: 'sample-purchase',
				sku: 'sample-product',
			},
			{ notificationType: 1, productId: 'sample-product' },
		],
		[
			'voidedPurchase',
			'voidedPurchaseNotification',
			{
				purchaseToken: 'sample-purchase',
				orderId: 'sample-order',
				productType: 1,
				refundType: 2,
			},
			{ productType: 1, refundType: 2 },
		],
		[
			'pendingRefundReview',
			'pendingRefundReviewNotification',
			{
				version: '1.0',
				pendingRefundToken: 'sample-refund',
				orderId: 'sample-order',
				refundReason: 1,
				obfuscatedAccountId: 'sample-account',
			},
			{ refundReason: 1 },
		],
		['test', 'testNotification', { version: '1.0' }, {}],
	] as const)(
		'verifies %s and leaves purchase credentials out of the result',
		async (name, kind, fields) => {
			const handler = webhooks.billing[name];
			const ctx = {
				tenantId: 'play',
				options: {
					pubsub: (tenant: string | undefined) =>
						tenant === 'play' ? pubsub : undefined,
				},
			} as Parameters<typeof handler.handler>[0];
			const packageName = 'com.example.app';
			const messageId = '123';
			const eventTimeMillis = '1503349566168';
			const data = Buffer.from(
				JSON.stringify({
					version: '1.0',
					packageName,
					eventTimeMillis,
					[kind]: fields,
				}),
			).toString('base64');
			const payload = {
				message: { messageId, data },
				subscription: pubsub.subscription,
			};
			const valid = signed();
			const authorization = { Authorization: `Bearer ${valid}` };
			expect(
				handler.match({ body: JSON.stringify(payload), headers: {} }),
			).toBe(true);
			expect(
				await handler.handler(ctx, { payload, headers: authorization }),
			).toEqual({
				success: true,
				data: {
					event: kind,
					notification: {
						version: '1.0',
						packageName,
						eventTimeMillis,
						[kind]: Object.fromEntries(
							Object.entries(fields).filter(
								([key]) =>
									![
										'purchaseToken',
										'orderId',
										'pendingRefundToken',
										'obfuscatedAccountId',
									].includes(key),
							),
						),
					},
					message: { messageId },
					subscription: pubsub.subscription,
				},
			});
			expect(
				await handler.handler(ctx, {
					payload,
					headers: {
						Authorization: `Bearer ${valid.replace(/\.[^.]+$/, '.invalid')}`,
					},
				}),
			).toMatchObject({ success: false, statusCode: 401 });
			expect(
				await handler.handler(ctx, {
					payload,
					headers: {
						Authorization: `Bearer ${signed({ email_verified: false })}`,
					},
				}),
			).toMatchObject({ success: false, statusCode: 401 });
			expect(
				await handler.handler(ctx, {
					payload: { ...payload, subscription: 'unknown' },
					headers: authorization,
				}),
			).toMatchObject({ success: false, statusCode: 400 });
		},
	);
});
