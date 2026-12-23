import { randomBytes } from 'node:crypto';
import { EventEmitter } from 'node:events';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { meraki } from './index';

const mockRequest = jest.fn();
jest.mock('node:https', () => ({
	...jest.requireActual('node:https'),
	request: (...args: Parameters<typeof mockRequest>) => mockRequest(...args),
}));
afterEach(() => jest.restoreAllMocks());
it('exchanges the authorization code at the registered endpoint', async () => {
	const cfg = meraki({ authType: 'oauth_2' }).oauthConfig!;
	const write = jest.fn();
	mockRequest.mockImplementationOnce((options, done) => {
		expect(options.hostname + options.path).toBe('as.meraki.com/oauth/token');
		expect(options.headers.Authorization).toBe(
			'Basic ' + Buffer.from('local:test').toString('base64'),
		);
		const res = Object.assign(new EventEmitter(), { statusCode: 200 });
		return {
			on: jest.fn(),
			write,
			end() {
				done(res);
				res.emit(
					'data',
					JSON.stringify({ access_token: 'first', refresh_token: 'previous' }),
				);
				res.emit('end');
			},
		};
	});
	await expect(
		exchangeCodeForTokens(
			'code',
			'local',
			'test',
			cfg,
			'https://example.org/callback',
		),
	).resolves.toMatchObject({ access_token: 'first' });
	expect(new URLSearchParams(write.mock.calls[0][0]).get('grant_type')).toBe(
		'authorization_code',
	);
});
it.each(['managed', 'oauth_2'] as const)(
	'renews %s once without using the option key',
	async (authType) => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'meraki', 'north');
			const app = createCorsair({
				plugins: [meraki({ authType, key: 'unused' })],
				database: db,
				kek: randomBytes(32).toString('base64'),
				multiTenancy: true,
				hub:
					authType === 'managed'
						? {
								projectApiKey: 'test-project',
								signingSecret: 'test-signature',
								apiUrl: 'https://hub.example.test',
							}
						: undefined,
			});
			await app.keys.meraki.issue_new_dek();
			if (authType === 'oauth_2') {
				const keys = app.keys.meraki as {
					set_client_id: (v: string) => Promise<unknown>;
					set_client_secret: (v: string) => Promise<unknown>;
				};
				await keys.set_client_id('local');
				await keys.set_client_secret('test');
			}
			const account = app.withTenant('north').meraki;
			await account.keys.issue_new_dek();
			await account.keys.set_access_token('first');
			await account.keys.set_refresh_token('previous');
			await account.keys.set_expires_at(String(Date.now() + 3600000));
			const wire = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(Response.json({}, { status: 401 }))
				.mockResolvedValueOnce(
					Response.json({
						access_token: 'second',
						refresh_token: 'rotated',
						expires_in: 3600,
					}),
				)
				.mockResolvedValueOnce(Response.json([]));
			await account.api.organizations.list({});
			expect(wire).toHaveBeenCalledTimes(3);
			expect(String(wire.mock.calls[1]![0])).toBe(
				authType === 'managed'
					? 'https://hub.example.test/oauth/refresh'
					: 'https://as.meraki.com/oauth/token',
			);
			expect(
				new Headers(wire.mock.calls[0]![1]?.headers).get('authorization'),
			).toBe('Bearer first');
			expect(
				new Headers(wire.mock.calls[2]![1]?.headers).get('authorization'),
			).toBe('Bearer second');
			expect(await account.keys.get_refresh_token()).toBe('rotated');
		} finally {
			cleanup();
		}
	},
);
