import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { convex } from './index';

const TOKEN = 'team:acme|sign-in';
const hub = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'mock-project',
	signingSecret: 'mock-secret',
};

type Sent = { url: string; authorization: string | null };

/** Records what reaches Convex and answers it; everything else gets `{}`. */
function stubConvex(answer: (url: string) => Response) {
	const sent: Sent[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const url = String(input);
		if (!/\.convex\.(dev|cloud)$/.test(new URL(url).hostname))
			return Response.json({});
		sent.push({
			url,
			authorization: new Headers(init?.headers).get('Authorization'),
		});
		return answer(url);
	});
	return sent;
}

async function connected(
	db: ReturnType<typeof createTestDatabase>,
	token?: string,
) {
	await createIntegrationAndAccount(db.db, 'convex', 'default');
	const client = createCorsair({
		// The key belongs to whoever set up the plugin: a sign-in must not send it.
		plugins: [convex({ authType: 'managed', key: 'owner-token' })],
		database: db.db,
		kek: randomBytes(32).toString('base64'),
		hub,
	});
	await client.keys.convex.issue_new_dek();
	if (token) {
		await client.convex.keys.issue_new_dek();
		await client.convex.keys.set_access_token(token);
	}
	return client;
}

afterEach(() => {
	jest.restoreAllMocks();
});

describe('managed sign-in', () => {
	it('sends the sign-in token to the Management API and to a deployment', async () => {
		const db = createTestDatabase();
		const sent = stubConvex((url) =>
			url.endsWith('/query_ts')
				? Response.json({ ts: '1' })
				: Response.json({
						id: 5,
						teamId: 41,
						name: 'Corsair',
						createTime: 1_700_000_000_000,
						type: 'teamToken',
					}),
		);
		try {
			const client = await connected(db, TOKEN);
			await expect(
				client.convex.api.platform.getTokenDetails({}),
			).resolves.toMatchObject({ teamId: 41 });
			await client.convex.api.deployment.getQueryTimestamp({
				subdomain: 'happy-otter-123',
			});
			expect(sent.map((s) => [s.url, s.authorization])).toEqual([
				['https://api.convex.dev/v1/token_details', `Bearer ${TOKEN}`],
				[
					'https://happy-otter-123.convex.cloud/api/query_ts',
					`Convex ${TOKEN}`,
				],
			]);
		} finally {
			db.cleanup();
		}
	});

	it('asks the person to connect when nothing is stored, and never uses the key option', async () => {
		const db = createTestDatabase();
		const sent = stubConvex(() => Response.json({}));
		try {
			const client = await connected(db);
			await expect(
				client.convex.api.platform.getTokenDetails({}),
			).rejects.toThrow('auth-missing');
			expect(sent).toEqual([]);
		} finally {
			db.cleanup();
		}
	});
});
