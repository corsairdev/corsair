import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { makeSplitwiseRequest } from './client';
import { splitwise } from './index';
import { captureError } from './test-helpers';

type AuthType = 'api_key' | 'managed' | 'oauth_2';

/** An account as a Splitwise sign-in leaves it: no refresh token, no expiry. */
function account(authType: AuthType, accessToken: string | null = 'access') {
	return {
		authType,
		tenantId: 'default',
		_refreshAuth: undefined as (() => Promise<string>) | undefined,
		hub: {
			apiUrl: 'https://hub.test',
			projectApiKey: 'test-project',
			signingSecret: 'test-secret',
		},
		keys: {
			get_api_key: async () => 'stored-key',
			get_access_token: async () => accessToken,
			get_refresh_token: async () => null,
			get_expires_at: async () => null,
			get_integration_credentials: async () => ({
				client_id: 'example',
				client_secret: 'test-secret',
			}),
		},
	};
}

function buildKey(plugin: ReturnType<typeof splitwise>, ctx: object) {
	// The fake context only has the fields the key builder and core read.
	return plugin.keyBuilder!(ctx as never, 'endpoint');
}

afterEach(() => jest.restoreAllMocks());

it('describes the Splitwise sign-in, which has no scopes', () => {
	expect(splitwise({ authType: 'managed' }).oauthConfig).toEqual({
		providerName: 'Splitwise',
		authUrl: 'https://secure.splitwise.com/oauth/authorize',
		tokenUrl: 'https://secure.splitwise.com/oauth/token',
		tokenAuthMethod: 'body',
		requiresRegisteredRedirect: true,
		scopes: [],
	});
});

describe.each(['managed', 'oauth_2'] as const)('%s', (authType) => {
	it('sends the stored token as a bearer and never asks for a new one', async () => {
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({ user: { id: 1 } }));
		const key = await buildKey(splitwise({ authType }), account(authType));
		await makeSplitwiseRequest(key, {
			method: 'GET',
			path: '/get_current_user',
		});
		expect(fetchSpy).toHaveBeenCalledTimes(1);
		const [url, init] = fetchSpy.mock.calls[0]!;
		expect(String(url)).toBe(
			'https://secure.splitwise.com/api/v3.0/get_current_user',
		);
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'Bearer access',
		);
	});

	it('asks for a new sign-in when Splitwise refuses the token', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		const ctx = account(authType);
		await buildKey(splitwise({ authType }), ctx);
		await expect(ctx._refreshAuth!()).rejects.toBeInstanceOf(AuthMissingError);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('never falls back to a personal key', async () => {
		const plugin = splitwise({ authType, key: 'inline-key' });
		await expect(buildKey(plugin, account(authType))).resolves.toBe('access');
		for (const ctx of [{}, account(authType, null)]) {
			await expect(buildKey(plugin, ctx)).rejects.toBeInstanceOf(
				AuthMissingError,
			);
		}
	});
});

describe('a sign-in Splitwise refuses, through createCorsair', () => {
	const refused = () =>
		Response.json(
			{ error: 'Invalid API Request: you are not logged in' },
			{ status: 401 },
		);

	async function connect(authType: AuthType) {
		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'splitwise', 'default');
		const corsair = createCorsair({
			plugins: [splitwise({ authType })],
			database: testDb.db,
			kek: '0123456789abcdef0123456789abcdef',
			hub: {
				apiUrl: 'https://hub.test',
				projectApiKey: 'test-project',
				signingSecret: 'test-secret',
			},
		});
		// The account keys of each sign-in type differ, so the union has no
		// common setter to call.
		const keys = corsair.splitwise.keys as unknown as Record<
			string,
			(value: string) => Promise<void>
		>;
		await corsair.keys.splitwise.issue_new_dek();
		await corsair.splitwise.keys.issue_new_dek();
		await (authType === 'api_key'
			? keys.set_api_key!('stored-key')
			: keys.set_access_token!('access'));
		const toSplitwise: string[] = [];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (url) => {
			// Core also asks Hub for a connect link. Only Splitwise calls count.
			if (!String(url).startsWith('https://secure.splitwise.com/'))
				return Response.json({}, { status: 404 });
			toSplitwise.push(String(url));
			return refused();
		});
		return { api: corsair.splitwise.api, toSplitwise, testDb };
	}

	it.each(['managed', 'oauth_2'] as const)(
		'asks for a new sign-in on a write and a read, each sent once (%s)',
		async (authType) => {
			const { api, toSplitwise, testDb } = await connect(authType);
			try {
				for (const run of [
					() => api.comments.create({ expense_id: 1, content: 'hi' }),
					() => api.groups.list({}),
				]) {
					toSplitwise.length = 0;
					const error = await captureError(run());
					expect(error).toBeInstanceOf(AuthMissingError);
					expect(error).toMatchObject({ authType, reason: 'revoked' });
					expect(toSplitwise).toHaveLength(1);
				}
			} finally {
				testDb.cleanup();
			}
		},
	);

	it('keeps the ApiError for a refused personal key', async () => {
		const { api, testDb } = await connect('api_key');
		try {
			const error = await captureError(
				api.comments.create({ expense_id: 1, content: 'hi' }),
			);
			expect(error).toBeInstanceOf(ApiError);
			expect(error).toMatchObject({ status: 401 });
		} finally {
			testDb.cleanup();
		}
	});
});
