import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { raindrop } from './index';

const hub = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'mock-project',
	signingSecret: 'mock-secret',
};

afterEach(() => {
	jest.restoreAllMocks();
});

describe('managed sign-in', () => {
	it('sends the token Hub holds, and renews it through Hub once after a 401', async () => {
		const db = createTestDatabase();
		jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json({}));
		try {
			await createIntegrationAndAccount(db.db, 'raindrop', 'default');
			const client = createCorsair({
				// The key belongs to whoever set up the plugin: a managed call must not send it.
				plugins: [raindrop({ authType: 'managed', key: 'owner-test-token' })],
				database: db.db,
				kek: randomBytes(32).toString('base64'),
				hub,
			});
			await client.keys.raindrop.issue_new_dek();
			const { keys } = client.raindrop;
			await keys.issue_new_dek();
			await keys.set_access_token('previous');
			await keys.set_refresh_token('original');
			await keys.set_expires_at(String(Date.now() + 3_600_000));

			const seen: string[] = [];
			jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
				if (String(url) === 'https://hub.test/oauth/refresh') {
					seen.push('renewed by Hub');
					return Response.json({
						access_token: 'next',
						refresh_token: 'rotated',
						expires_in: 1_209_599,
					});
				}
				if (String(url) === 'https://api.raindrop.io/rest/v1/tags/0') {
					const sent = new Headers(init?.headers).get('Authorization') ?? '';
					seen.push(sent);
					return sent === 'Bearer next'
						? Response.json({ result: true, items: [] })
						: Response.json(
								{
									result: false,
									status: 401,
									errorMessage: 'Incorrect access_token',
									auth: false,
								},
								{ status: 401 },
							);
				}
				return Response.json({});
			});

			await expect(
				client.raindrop.api.tags.list({ collectionId: 0 }),
			).resolves.toMatchObject({ items: [] });
			expect(seen).toEqual([
				'Bearer previous',
				'renewed by Hub',
				'Bearer next',
			]);
			expect(await keys.get_refresh_token()).toBe('rotated');
		} finally {
			db.cleanup();
		}
	});

	it('asks the person to connect when the account has nothing stored', async () => {
		const db = createTestDatabase();
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json({}));
		try {
			await createIntegrationAndAccount(db.db, 'raindrop', 'default');
			const client = createCorsair({
				plugins: [raindrop({ authType: 'managed', key: 'owner-test-token' })],
				database: db.db,
				kek: randomBytes(32).toString('base64'),
				hub,
			});
			await client.keys.raindrop.issue_new_dek();
			// The account row has no encryption key yet: nobody has signed in.
			await expect(client.raindrop.api.user.get({})).rejects.toThrow(
				'auth-missing',
			);
			expect(
				fetchSpy.mock.calls.filter(
					([url]) => new URL(String(url)).hostname === 'api.raindrop.io',
				),
			).toEqual([]);
		} finally {
			db.cleanup();
		}
	});

	it('asks the person to connect instead of using the key option', async () => {
		const client = createCorsair({
			plugins: [raindrop({ authType: 'managed', key: 'owner-test-token' })],
		});
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		await expect(client.raindrop.api.user.get({})).rejects.toThrow(
			'auth-missing',
		);
		expect(fetchSpy).not.toHaveBeenCalled();
	});
});
