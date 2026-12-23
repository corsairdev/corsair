import {
	signConnectSessionToken,
	verifyConnectSessionToken,
} from '../hub/signing/connect-session-token';

const secret = 'csec_test_secret';
const base = {
	jti: 'sess-1',
	projectId: 'proj_1',
	environmentId: 'env_1',
	tenantId: 'default',
	deliveryUrl: 'https://app.example/api/corsair',
};

describe('connect session token', () => {
	it('keeps the user a link is bound to', () => {
		const token = signConnectSessionToken(
			{ ...base, userId: 'user_1' },
			secret,
		);
		expect(verifyConnectSessionToken(token, secret)).toMatchObject({
			...base,
			userId: 'user_1',
		});
	});

	it('verifies a link bound to no one, with no userId', () => {
		const token = signConnectSessionToken(base, secret);
		const payload = verifyConnectSessionToken(token, secret);
		expect(payload).toMatchObject(base);
		expect(payload).not.toHaveProperty('userId');
	});

	it('refuses a token whose user was changed after signing', () => {
		const token = signConnectSessionToken(
			{ ...base, userId: 'user_1' },
			secret,
		);
		const [payloadPart, signature] = token.split('.');
		const payload = JSON.parse(
			Buffer.from(payloadPart ?? '', 'base64url').toString('utf8'),
		) as Record<string, unknown>;
		const forged = Buffer.from(
			JSON.stringify({ ...payload, userId: 'user_2' }),
		).toString('base64url');
		expect(
			verifyConnectSessionToken(`${forged}.${signature}`, secret),
		).toBeNull();
	});
});
