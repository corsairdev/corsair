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

type Sent = { url: string; authorization: string | null; body: string | null };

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
			body: typeof init?.body === 'string' ? init.body : null,
		});
		return answer(url);
	});
	return sent;
}

async function connected(
	db: ReturnType<typeof createTestDatabase>,
	authType: 'managed' | 'oauth_2',
	token?: string,
) {
	await createIntegrationAndAccount(db.db, 'convex', 'default');
	const client = createCorsair({
		// The key belongs to whoever set up the plugin: a sign-in must not send it.
		plugins: [
			convex({
				authType,
				...(authType === 'managed' ? { key: 'owner-token' } : {}),
			}),
		],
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
			const client = await connected(db, 'managed', TOKEN);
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
			const client = await connected(db, 'managed');
			await expect(
				client.convex.api.platform.getTokenDetails({}),
			).rejects.toThrow('auth-missing');
			expect(sent).toEqual([]);
		} finally {
			db.cleanup();
		}
	});
});

describe('disconnect', () => {
	const revoke = (
		authType: 'api_key' | 'oauth_2' | 'managed',
		key: string | undefined,
	) => {
		const { revokeAccount } = convex({ authType });
		if (!revokeAccount) throw new Error('[test] revokeAccount missing');
		return revokeAccount(
			{ key, tenantId: 'default' },
			{ signal: new AbortController().signal },
		);
	};

	it.each(['managed', 'oauth_2'] as const)(
		'deletes the team token of a %s sign-in at Convex',
		async (authType) => {
			const sent = stubConvex((url) =>
				url.endsWith('/token_details')
					? Response.json({ teamId: 41 })
					: new Response(null, { status: 200 }),
			);
			await expect(revoke(authType, TOKEN)).resolves.toBe('revoked');
			expect(sent[1]).toEqual({
				url: 'https://api.convex.dev/v1/teams/41/delete_access_token',
				authorization: `Bearer ${TOKEN}`,
				body: JSON.stringify({ id: TOKEN }),
			});
		},
	);

	it('leaves a pasted access token alone', async () => {
		const sent = stubConvex(() => Response.json({ teamId: 41 }));
		await expect(revoke('api_key', 'pasted')).resolves.toBe('noToken');
		const { revokeAccount } = convex({ authType: 'oauth_2', key: 'pasted' });
		await expect(
			revokeAccount?.(
				{ key: 'pasted', tenantId: 'default' },
				{ signal: new AbortController().signal },
			),
		).resolves.toBe('noToken');
		expect(sent).toEqual([]);
	});

	it('counts a token Convex no longer knows as gone, and a refusal as failed', async () => {
		stubConvex(() => new Response(null, { status: 401 }));
		await expect(revoke('managed', TOKEN)).resolves.toBe('revoked');
		jest.restoreAllMocks();
		stubConvex((url) =>
			url.endsWith('/token_details')
				? Response.json({ teamId: 41 })
				: new Response(null, { status: 403 }),
		);
		await expect(revoke('managed', TOKEN)).resolves.toBe('failed');
		await expect(revoke('managed', undefined)).resolves.toBe('noToken');
	});
});
