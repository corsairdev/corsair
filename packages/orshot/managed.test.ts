import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { orshot } from './index';

const hub = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'mock-project',
	signingSecret: 'mock-secret',
};

let database: ReturnType<typeof createTestDatabase>;
beforeEach(() => {
	database = createTestDatabase();
});
afterEach(() => {
	database.cleanup();
});

/** A client whose key option belongs to whoever set up the plugin: a sign-in must never send it. */
async function setUp() {
	await createIntegrationAndAccount(database.db, 'orshot', 'default');
	const client = createCorsair({
		plugins: [orshot({ authType: 'managed', key: 'owner-key' })],
		database: database.db,
		kek: randomBytes(32).toString('base64'),
		hub,
	});
	await client.keys.orshot.issue_new_dek();
	return client;
}

async function signIn() {
	const client = await setUp();
	const { keys } = client.orshot;
	await keys.issue_new_dek();
	await keys.set_access_token('previous');
	await keys.set_refresh_token('original');
	await keys.set_expires_at(String(Date.now() + 900_000));
	return client;
}

/** Orshot and Hub's renewal, in the order they are called. */
function serve(orshotAnswer: (token: string) => Response) {
	const seen: string[] = [];
	jest.mocked(fetch).mockImplementation(async (url, init) => {
		const { origin, pathname } = new URL(String(url));
		if (origin === 'https://hub.test' && pathname === '/oauth/refresh') {
			seen.push('renewed by Hub');
			return Response.json({
				access_token: 'next',
				refresh_token: 'rotated',
				expires_in: 900,
			});
		}
		if (origin !== 'https://api.orshot.com') return Response.json({});
		const token = new Headers(init?.headers).get('Authorization') ?? '';
		seen.push(`${init?.method} ${token}`);
		return orshotAnswer(token);
	});
	return seen;
}

describe('managed sign-in', () => {
	it('sends the token Hub holds, and renews it through Hub once when a read gets a 401', async () => {
		const client = await signIn();
		const seen = serve((token) =>
			token === 'Bearer next'
				? Response.json({ data: [], pagination: { page: 1, totalPages: 1 } })
				: Response.json({ error: 'Unauthorized' }, { status: 401 }),
		);
		await expect(client.orshot.api.templates.list({})).resolves.toMatchObject({
			data: [],
		});
		expect(seen).toEqual([
			'GET Bearer previous',
			'renewed by Hub',
			'GET Bearer next',
		]);
		expect(await client.orshot.keys.get_refresh_token()).toBe('rotated');
	});

	it('says an endpoint needs an API key when Orshot refuses the sign-in there', async () => {
		const client = await signIn();
		const seen = serve(() =>
			Response.json(
				{
					error: 'This endpoint does not accept OAuth tokens',
					code: 'oauth_not_allowed',
				},
				{ status: 403 },
			),
		);
		await expect(client.orshot.api.workflows.list({})).rejects.toMatchObject({
			status: 403,
			message: expect.stringContaining(
				'Connect Orshot with a workspace API key to use it.',
			),
		});
		expect(seen).toEqual(['GET Bearer previous']);
	});

	it('asks the person to connect when nobody has signed in', async () => {
		const client = await setUp();
		const seen = serve(() => Response.json({}));
		// Without and with an encryption key on the account.
		for (const prepare of [
			async () => undefined,
			() => client.orshot.keys.issue_new_dek(),
		]) {
			await prepare();
			await expect(client.orshot.api.profile.get({})).rejects.toMatchObject({
				name: 'AuthMissingError',
				authType: 'managed',
			});
		}
		expect(seen).toEqual([]);
	});

	it('asks the person to connect instead of using the key option', async () => {
		const client = createCorsair({
			plugins: [orshot({ authType: 'managed', key: 'owner-key' })],
		});
		await expect(client.orshot.api.profile.get({})).rejects.toThrow(
			'auth-missing',
		);
		expect(fetch).not.toHaveBeenCalled();
	});
});
