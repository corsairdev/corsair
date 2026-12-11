import { generateKeyPairSync, sign } from 'node:crypto';
import { pluginTenantWebhookMatcher, webhooks } from './index';

const { privateKey, publicKey } = generateKeyPairSync('rsa', {
	modulusLength: 2048,
});
const pubsub = {
	audience: 'https://example.test/forms-webhook',
	serviceAccountEmail: 'push@example.test',
	subscription: 'projects/fixture-project/subscriptions/forms',
};
const other = {
	audience: 'https://example.test/other-forms-webhook',
	serviceAccountEmail: 'other-push@example.test',
	subscription: 'projects/other-project/subscriptions/forms',
};
const encode = (value: unknown) =>
	Buffer.from(JSON.stringify(value)).toString('base64url');

function token(
	kid = 'sample-key',
	claimOverrides: Record<string, unknown> = {},
) {
	const now = Math.floor(Date.now() / 1000);
	const claims = encode({
		iss: 'https://accounts.google.com',
		aud: pubsub.audience,
		email: pubsub.serviceAccountEmail,
		email_verified: true,
		iat: now - 1,
		exp: now + 600,
		...claimOverrides,
	});
	const text = `${encode({ alg: 'RS256', kid })}.${claims}`;
	return `${text}.${sign('RSA-SHA256', Buffer.from(text), privateKey).toString('base64url')}`;
}

function keys(kid: string) {
	return Response.json(
		{ keys: [{ ...publicKey.export({ format: 'jwk' }), kid }] },
		{
			headers: { 'cache-control': 'public, max-age=300' },
		},
	);
}

const message = {
	attributes: {
		eventType: 'SCHEMA',
		formId: '18Xgmr4XQb-l0ypfCNGQoHAw2o82foMr8J0HPHdagS6g',
		watchId: '892515d1-a902-444f-a2fe-42b718fe8159',
	},
	messageId: '767437830649',
	publishTime: '2021-03-31T01:34:08.053Z',
} as const;

describe('Google Forms authenticated Pub/Sub delivery', () => {
	afterEach(() => jest.restoreAllMocks());
	const ctx = {
		tenantId: 'forms-tenant',
		options: {
			pubsub: (tenant: string | undefined) =>
				tenant === 'forms-tenant' ? pubsub : other,
		},
	} as unknown as Parameters<typeof webhooks.forms.schemaChanged.handler>[0];

	it('routes two subscriptions to separate account links and validates each tenant independently', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => keys('sample-key'));
		const handler = webhooks.forms.schemaChanged;
		const payload = {
			message,
			subscription: pubsub.subscription,
			deliveryAttempt: 2,
		};
		const headers = { Authorization: `Bearer ${token()}` };
		expect(handler.match({ body: JSON.stringify(payload), headers })).toBe(
			true,
		);
		expect(pluginTenantWebhookMatcher({ body: payload, headers })).toEqual({
			linkType: 'pubsub_subscription',
			externalId: pubsub.subscription,
		});
		const otherPayload = { ...payload, subscription: other.subscription };
		expect(pluginTenantWebhookMatcher({ body: otherPayload, headers })).toEqual(
			{
				linkType: 'pubsub_subscription',
				externalId: other.subscription,
			},
		);
		expect(await handler.handler(ctx, { headers, payload })).toEqual({
			success: true,
			statusCode: 200,
			data: payload,
		});
		expect(
			await handler.handler(
				{ ...ctx, tenantId: 'other' },
				{ headers, payload },
			),
		).toMatchObject({ success: false, statusCode: 400 });
		expect(
			await handler.handler(
				{ ...ctx, tenantId: 'other' },
				{ headers, payload: otherPayload },
			),
		).toMatchObject({ success: false, statusCode: 401 });
	});

	it('refetches cached signing keys after rotation and rejects a bad signature', async () => {
		const fetchKeys = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(keys('rotated-key'));
		const handler = webhooks.forms.responsesChanged;
		const payload = {
			message: {
				...message,
				attributes: { ...message.attributes, eventType: 'RESPONSES' },
			} as const,
			subscription: pubsub.subscription,
		};
		const rotated = token('rotated-key');
		expect(
			await handler.handler(ctx, {
				headers: { authorization: `Bearer ${rotated}` },
				payload,
			}),
		).toEqual({ success: true, statusCode: 200, data: payload });
		expect(fetchKeys).toHaveBeenCalledTimes(1);
		const invalid = rotated.replace(/\.[^.]+$/, '.invalid');
		expect(
			await handler.handler(ctx, {
				headers: { authorization: `Bearer ${invalid}` },
				payload,
			}),
		).toMatchObject({ success: false, statusCode: 401 });
		expect(fetchKeys).toHaveBeenCalledTimes(1);
	});
	it('rejects a token that expires while Google signing keys are fetched', async () => {
		const now = Date.now() + 3_600_000;
		const clock = jest.spyOn(Date, 'now').mockReturnValue(now);
		const jwt = token('late-key', { exp: Math.floor(now / 1000) + 1 });
		jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
			clock.mockReturnValue(now + 2_000);
			return keys('late-key');
		});
		const delivery = { message, subscription: pubsub.subscription };
		await expect(
			webhooks.forms.schemaChanged.handler(ctx, {
				headers: { Authorization: `Bearer ${jwt}` },
				payload: delivery,
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	});
});

it('accepts both Hub-verified event types without a local verifier', async () => {
	const { schemaChanged, responsesChanged } = webhooks.forms;
	const ctx = { options: {}, tenantId: 'forms-tenant' } as Parameters<
		typeof schemaChanged.handler
	>[0];
	const schemaPayload = { message, subscription: pubsub.subscription };
	const responsesPayload = {
		...schemaPayload,
		message: {
			...message,
			attributes: { ...message.attributes, eventType: 'RESPONSES' as const },
		},
	};
	await expect(
		schemaChanged.handler(ctx, {
			headers: {},
			payload: schemaPayload,
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		success: true,
		statusCode: 200,
		data: schemaPayload,
	});
	await expect(
		responsesChanged.handler(ctx, {
			headers: {},
			payload: responsesPayload,
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		success: true,
		statusCode: 200,
		data: responsesPayload,
	});
});
