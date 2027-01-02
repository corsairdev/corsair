import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { framer } from './index';

afterEach(() => {
	jest.restoreAllMocks();
});

// Framer gives a client no secret and ignores one that is sent (checked on
// 2027-01-02), and an app that doesn't use Hub has to save one.
it('renews a sign-in of an own client without Hub', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'framer', 'default');
		const app = createCorsair({
			plugins: [framer({ authType: 'oauth_2' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await app.keys.framer.issue_new_dek();
		await app.keys.framer.set_client_id('client');
		await app.keys.framer.set_client_secret('none');
		await app.framer.keys.issue_new_dek();
		await app.framer.keys.set_access_token('old');
		await app.framer.keys.set_refresh_token('first');
		await app.framer.keys.set_expires_at(
			String(Math.floor(Date.now() / 1000) - 60),
		);
		const fetched = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (input) =>
				String(input) === 'https://api.framer.com/auth/oauth/token'
					? Response.json({
							access_token: 'new',
							refresh_token: 'second',
							expires_in: 600,
						})
					: Response.json({
							jsonrpc: '2.0',
							id: 1,
							result: { structuredContent: { workspaces: [] } },
						}),
			);
		expect(await app.framer.api.workspaces.list({})).toEqual({
			workspaces: [],
		});
		const [renewal, call] = fetched.mock.calls;
		expect(
			Object.fromEntries(new URLSearchParams(String(renewal![1]!.body))),
		).toMatchObject({
			grant_type: 'refresh_token',
			refresh_token: 'first',
			client_id: 'client',
		});
		expect(new Headers(call![1]!.headers).get('authorization')).toBe(
			'Bearer new',
		);
		expect(await app.framer.keys.get_refresh_token()).toBe('second');
	} finally {
		db.cleanup();
	}
});
