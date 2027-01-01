import { AuthMissingError, createCorsair } from 'corsair/core';
import { railwayOperations } from './endpoints/manifest';
import { railway } from './index';
import { signInQuery } from './signin';
import type { AuthType, Sent } from './signin-test-support';
import {
	accountDatabase,
	bearer,
	FRESH,
	hub,
	kek,
	mockVendor,
	STORED,
	saveCredentials,
} from './signin-test-support';

const TOKEN_URL = 'https://backboard.railway.com/oauth/token';

let cleanup: (() => void) | undefined;

async function connect(
	authType: AuthType,
	reply: (sent: Sent) => Response,
	withHub = true,
) {
	const testDb = await accountDatabase('railway');
	cleanup = () => testDb.cleanup();
	const corsair = createCorsair({
		plugins: [
			railway({
				authType,
				// A key in the options must never reach a signed-in connection, and
				// its token kind says nothing about a sign-in token.
				...(authType === 'api_key'
					? {}
					: { key: 'options-key', tokenKind: 'project' }),
				permissions: { mode: 'open' },
			}),
		],
		database: testDb.db,
		kek,
		...(withHub ? { hub } : {}),
	});
	await saveCredentials(corsair.keys.railway, corsair.railway.keys, authType);
	return { api: corsair.railway.api, ...mockVendor(TOKEN_URL, reply) };
}

afterEach(() => {
	jest.restoreAllMocks();
	cleanup?.();
	cleanup = undefined;
});

// Railway answered "Not Authorized" to each of them on 2027-01-01.
const REFUSED_TO_A_SIGN_IN =
	/restrictProjectVisibilityToGroups|supportedWithdrawalPlatforms|usersWithout2FA/;

const refused = () =>
	Response.json({ errors: [{ message: 'Unauthorized' }] }, { status: 401 });
const denied = () =>
	Response.json({
		data: null,
		errors: [{ message: 'Not Authorized', path: ['projectDelete'] }],
	});
// Railway's own answer to a token it no longer accepts, seen on 2026-12-31.
const deadToken = () =>
	Response.json({
		data: null,
		errors: [
			{
				message: 'Not Authorized',
				path: ['projectDelete'],
				extensions: { code: 'INTERNAL_SERVER_ERROR' },
			},
		],
	});
const invalidToken = () =>
	Response.json({ error: 'invalid_token' }, { status: 401 });
const isUserCheck = (request: Sent) => request.url.endsWith('/oauth/me');
const deleted = () => Response.json({ data: { projectDelete: true } });
const me = () => Response.json({ data: { me: { id: 'u1', name: 'Ada' } } });
const whenFresh = (reply: () => Response) => (request: Sent) =>
	bearer(request) === `Bearer ${FRESH}` ? reply() : refused();

it('keeps the token as the default and describes the Railway sign-in', () => {
	expect(railway().options?.authType).toBe('api_key');
	expect(railway().oauthConfig).toEqual({
		providerName: 'Railway',
		authUrl: 'https://backboard.railway.com/oauth/auth',
		tokenUrl: TOKEN_URL,
		scopes: [
			'openid',
			'email',
			'profile',
			'offline_access',
			'workspace:member',
		],
		authParams: { prompt: 'consent' },
		tokenAuthMethod: 'body',
		requiresRegisteredRedirect: true,
		pkce: true,
	});
});

describe.each(['managed', 'oauth_2'] as const)('signed in (%s)', (authType) => {
	it('sends the token as Bearer, never the key', async () => {
		const { api, sent, renewals } = await connect(authType, me);
		await api.me.get({});
		expect(sent.map(bearer)).toEqual([`Bearer ${STORED.token}`]);
		expect(sent[0]?.headers.get('project-access-token')).toBeNull();
		expect(renewals).toHaveLength(0);
	});

	it('renews once on a 401 and repeats only that mutation', async () => {
		const { api, sent, renewals } = await connect(authType, whenFresh(deleted));
		await expect(api.projects.delete({ id: 'p1' })).resolves.toBe(true);
		expect(sent.map(bearer)).toEqual([
			`Bearer ${STORED.token}`,
			`Bearer ${FRESH}`,
		]);
		expect(sent[1]?.body).toBe(sent[0]?.body);
		expect(renewals).toHaveLength(1);
	});

	it('stops after a second 401, for reads and writes', async () => {
		const { api, sent, renewals } = await connect(authType, refused);
		await expect(api.projects.delete({ id: 'p1' })).rejects.toMatchObject({
			status: 401,
		});
		expect(sent).toHaveLength(2);
		await expect(api.me.get({})).rejects.toMatchObject({ status: 401 });
		expect(sent).toHaveLength(4);
		expect(renewals).toHaveLength(2);
	});

	it('renews when Railway calls a dead token "Not Authorized" in a 200', async () => {
		const { api, sent, renewals } = await connect(authType, (request) => {
			if (isUserCheck(request)) return invalidToken();
			return bearer(request) === `Bearer ${FRESH}` ? deleted() : deadToken();
		});
		await expect(api.projects.delete({ id: 'p1' })).resolves.toBe(true);
		expect(sent.map(({ url }) => new URL(url).pathname)).toEqual([
			'/graphql/v2',
			'/oauth/me',
			'/graphql/v2',
		]);
		expect(sent[2]?.body).toBe(sent[0]?.body);
		expect(renewals).toHaveLength(1);
	});

	it('reports a 401, not missing access, when the renewed token is dead too', async () => {
		const { api, sent, renewals } = await connect(authType, (request) =>
			isUserCheck(request) ? invalidToken() : deadToken(),
		);
		await expect(api.projects.delete({ id: 'p1' })).rejects.toMatchObject({
			status: 401,
			message: 'Railway 401: Not Authorized',
		});
		expect(sent).toHaveLength(4);
		expect(renewals).toHaveLength(1);
	});

	it('leaves out the workspace fields Railway refuses to a sign-in', async () => {
		const { api, sent } = await connect(authType, me);
		await api.me.get({});
		expect(sent[0]?.body).toMatch(/workspaces \{[^}]* name [^}]*updatedAt/);
		expect(sent[0]?.body).not.toMatch(REFUSED_TO_A_SIGN_IN);
	});

	it('says to use a token when Railway refuses the access', async () => {
		const { api, sent, renewals } = await connect(authType, (request) =>
			isUserCheck(request) ? Response.json({ sub: 'u1' }) : denied(),
		);
		await expect(api.projects.delete({ id: 'p1' })).rejects.toMatchObject({
			name: 'RailwayGraphQLError',
			status: 403,
			message: expect.stringMatching(
				/Not Authorized\. .*connect with a Railway API token instead/,
			),
		});
		// The token still works, so the call is not sent twice.
		expect(sent.filter((request) => !isUserCheck(request))).toHaveLength(1);
		expect(renewals).toHaveLength(0);
	});
});

it('leaves every query of a sign-in with something to ask for', () => {
	const asking = railwayOperations.filter(({ document }) =>
		REFUSED_TO_A_SIGN_IN.test(document),
	);
	expect(asking.map(({ id }) => id)).toEqual(
		expect.arrayContaining(['me.get', 'projects.list', 'workspaces.get']),
	);
	for (const { document } of asking) {
		expect(signInQuery(document)).not.toMatch(REFUSED_TO_A_SIGN_IN);
		expect(signInQuery(document)).not.toMatch(/\{\s*\}/);
	}
});

it('without Hub, renews with your own app through the token endpoint', async () => {
	const { api, renewals } = await connect('oauth_2', whenFresh(deleted), false);
	await api.projects.delete({ id: 'p1' });
	expect(renewals[0]?.url).toBe(TOKEN_URL);
	expect(Object.fromEntries(new URLSearchParams(renewals[0]?.body))).toEqual({
		grant_type: 'refresh_token',
		refresh_token: 'old-refresh',
		client_id: 'own-client',
		client_secret: 'own-secret',
	});
});

it('sends a stored token as before, never renews it and adds no hint', async () => {
	const { api, sent, renewals } = await connect('api_key', (request) =>
		request.body.includes('projectDelete') ? denied() : refused(),
	);
	await expect(api.me.get({})).rejects.toMatchObject({ status: 401 });
	expect(sent[0]?.body).toMatch(REFUSED_TO_A_SIGN_IN);
	await expect(api.projects.delete({ id: 'p1' })).rejects.toMatchObject({
		message: 'Railway 403: Not Authorized',
	});
	expect(sent.map(bearer)).toEqual([
		`Bearer ${STORED.key}`,
		`Bearer ${STORED.key}`,
	]);
	expect(renewals).toHaveLength(0);
});

it('asks to connect when a sign-in has no token, even with a key in the options', async () => {
	const ctx = {
		authType: 'managed',
		tenantId: 'default',
		hub,
		keys: {
			get_access_token: async () => null,
			get_refresh_token: async () => null,
			get_expires_at: async () => null,
			get_api_key: async () => STORED.key,
		},
	};
	await expect(
		// The fake context only has the fields the key builder and core read.
		railway({ authType: 'managed', key: 'options-key' }).keyBuilder?.(
			ctx as never,
			'endpoint',
		),
	).rejects.toBeInstanceOf(AuthMissingError);
	// Core leaves the auth type out when it has no database.
	const { authType: _none, ...bare } = ctx;
	await expect(
		railway({ authType: 'managed', key: 'options-key' }).keyBuilder?.(
			{ ...bare, keys: undefined } as never,
			'endpoint',
		),
	).rejects.toMatchObject({ name: 'AuthMissingError', authType: 'managed' });
});

it.each(['managed', 'oauth_2'] as const)(
	'asks to connect an account nobody has connected yet (%s)',
	async (authType) => {
		const testDb = await accountDatabase('railway');
		cleanup = () => testDb.cleanup();
		const { sent } = mockVendor(TOKEN_URL, () => Response.json({}));
		const corsair = createCorsair({
			plugins: [railway({ authType, permissions: { mode: 'open' } })],
			database: testDb.db,
			kek,
			hub,
		});
		await expect(corsair.railway.api.me.get({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(sent).toHaveLength(0);
	},
);
