import { generateKeyPairSync, sign } from 'node:crypto';
import {
	createWebhookMatcher,
	pluginTenantWebhookMatcher,
	webhooks,
} from './index';

const expected = {
	subscription: 'projects/fixture-cloud-project/subscriptions/business',
	audience: 'https://example.test/hooks/business',
	serviceAccountEmail: 'test-push@example.test',
};
const foreign = 'projects/other-project/subscriptions/business';
const { privateKey, publicKey } = generateKeyPairSync('rsa', {
	modulusLength: 2048,
});
const encode = (input: unknown) =>
	Buffer.from(JSON.stringify(input)).toString('base64url');

function signed(audience: string) {
	const time = Math.floor(Date.now() / 1000);
	const body = `${encode({ alg: 'RS256', kid: 'fixture-key' })}.${encode({
		iss: 'https://accounts.google.com',
		aud: audience,
		email: expected.serviceAccountEmail,
		email_verified: true,
		iat: time - 1,
		exp: time + 600,
	})}`;
	return `Bearer ${body}.${sign('RSA-SHA256', Buffer.from(body), privateKey).toString('base64url')}`;
}

afterEach(() => jest.restoreAllMocks());

it('authenticates the registered Pub/Sub subscription and preserves its decoded payload', async () => {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
		Response.json({
			keys: [{ ...publicKey.export({ format: 'jwk' }), kid: 'fixture-key' }],
		}),
	);
	const payload = {
		subscription: expected.subscription,
		message: {
			data: Buffer.from(
				JSON.stringify({ type: 'NEW_REVIEW', location_name: 'locations/123' }),
			).toString('base64'),
			messageId: '2070443601311540',
			attributes: { fixture: 'value' },
		},
		deliveryAttempt: 2,
	};
	const handler = webhooks.notifications.received;
	const options = {
		pubsub: (tenant: string | undefined) =>
			tenant === 'business-tenant' ? expected : undefined,
	};
	const ctx = { options, tenantId: 'business-tenant' } as unknown as Parameters<
		typeof handler.handler
	>[0];
	await expect(
		handler.handler(
			{ ...ctx, options: {} },
			{ payload, headers: {}, hubVerified: true },
		),
	).resolves.toMatchObject({ success: true, statusCode: 200 });
	const headers = { Authorization: signed(expected.audience) };
	const match = createWebhookMatcher([expected.subscription]);
	expect(match({ body: payload, headers })).toBe(true);
	expect(match({ body: { ...payload, subscription: foreign }, headers })).toBe(
		false,
	);
	expect(pluginTenantWebhookMatcher({ body: payload, headers })).toEqual({
		linkType: 'pubsub_subscription',
		externalId: expected.subscription,
	});
	expect(await handler.handler(ctx, { headers, payload })).toEqual({
		success: true,
		statusCode: 200,
		data: {
			...payload,
			message: {
				...payload.message,
				data: { type: 'NEW_REVIEW', location_name: 'locations/123' },
			},
		},
	});
	expect(
		await handler.handler(ctx, {
			headers: { Authorization: signed('invalid-audience') },
			payload,
		}),
	).toMatchObject({ success: false, statusCode: 401 });
	expect(
		await handler.handler(
			{ ...ctx, tenantId: 'other-tenant' },
			{ headers, payload },
		),
	).toMatchObject({ success: false, statusCode: 400 });
});
