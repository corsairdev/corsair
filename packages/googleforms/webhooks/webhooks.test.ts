import { generateKeyPairSync, sign } from 'node:crypto';
import { webhooks } from './index';

const { privateKey, publicKey } = generateKeyPairSync('rsa', {
	modulusLength: 2048,
});
const pubsub = {
	audience: 'https://example.test/forms-webhook',
	serviceAccountEmail: 'push@example.test',
	subscription: 'projects/example-project/subscriptions/forms',
};
const encode = (value: unknown) =>
	Buffer.from(JSON.stringify(value)).toString('base64url');

function token(claimOverrides: Record<string, unknown> = {}) {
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
	const text = `${encode({ alg: 'RS256', kid: 'sample-key' })}.${claims}`;
	return `${text}.${sign('RSA-SHA256', Buffer.from(text), privateKey).toString('base64url')}`;
}

describe('Google Forms authenticated Pub/Sub delivery', () => {
	beforeEach(() => {
		jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
			Response.json({
				keys: [{ ...publicKey.export({ format: 'jwk' }), kid: 'sample-key' }],
			}),
		);
	});
	afterEach(() => jest.restoreAllMocks());

	it.each([
		['SCHEMA', 'schemaChanged'],
		['RESPONSES', 'responsesChanged'],
	] as const)(
		'verifies and parses %s notifications',
		async (eventType, endpoint) => {
			const handler = webhooks.forms[endpoint];
			const invoke = handler.handler as (
				ctx: Parameters<typeof handler.handler>[0],
				request: { headers: Record<string, string>; payload: unknown },
			) => ReturnType<typeof handler.handler>;
			const ctx = { options: { pubsub } } as Parameters<
				typeof handler.handler
			>[0];
			const attributes = { eventType, formId: 'form-1', watchId: 'watch-1' };
			const payload = {
				message: {
					attributes,
					messageId: '123',
					publishTime: '2026-12-01T00:00:00Z',
				},
				subscription: pubsub.subscription,
			};
			const valid = token();
			expect(
				handler.match({ body: JSON.stringify(payload), headers: {} }),
			).toBe(true);
			const response = await invoke(ctx, {
				headers: { Authorization: `Bearer ${valid}` },
				payload,
			});
			expect(response).toEqual({
				success: true,
				data: {
					...attributes,
					messageId: '123',
					publishTime: payload.message.publishTime,
				},
			});
			const corrupted = valid.replace(/\.[^.]+$/, '.invalid');
			expect(
				await invoke(ctx, {
					headers: { authorization: `Bearer ${corrupted}` },
					payload,
				}),
			).toMatchObject({ success: false, statusCode: 401 });
			expect(
				await invoke(ctx, {
					headers: {
						authorization: `Bearer ${token({ aud: 'wrong-audience' })}`,
					},
					payload,
				}),
			).toMatchObject({ success: false, statusCode: 401 });
			expect(await invoke(ctx, { headers: {}, payload })).toMatchObject({
				success: false,
				statusCode: 401,
			});
			expect(
				await invoke(ctx, {
					headers: { authorization: `Bearer ${valid}` },
					payload: { ...payload, subscription: 'wrong-subscription' },
				}),
			).toMatchObject({ success: false, statusCode: 400 });
		},
	);
});
