import { AuthMissingError, createCorsair } from 'corsair/core';
import { roboflow } from './index';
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
import { AUTHENTICATED, INFERENCE } from './test-fixtures';

const TOKEN_URL = 'https://app.roboflow.com/oauth/token';
const PROJECT = { workspace: 'my-workspace', project: 'chess' };

let cleanup: (() => void) | undefined;

async function connect(
	authType: AuthType,
	reply: (sent: Sent) => Response,
	withHub = true,
) {
	const testDb = await accountDatabase('roboflow');
	cleanup = () => testDb.cleanup();
	const corsair = createCorsair({
		plugins: [
			roboflow({
				authType,
				// A key in the options must never reach a signed-in connection.
				...(authType === 'api_key' ? {} : { key: 'options-key' }),
				permissions: { mode: 'open' },
			}),
		],
		database: testDb.db,
		kek,
		...(withHub ? { hub } : {}),
	});
	await saveCredentials(corsair.keys.roboflow, corsair.roboflow.keys, authType);
	return { api: corsair.roboflow.api, ...mockVendor(TOKEN_URL, reply) };
}

afterEach(() => {
	jest.restoreAllMocks();
	cleanup?.();
	cleanup = undefined;
});

const failure = (status: number, type: string) => () =>
	Response.json({ error: { message: 'No', status, type } }, { status });
const refused = failure(401, 'OAuthException');
const outOfReach = failure(404, 'GraphMethodException');
const root = () => Response.json(AUTHENTICATED);
const deleted = () => Response.json({});
const whenFresh = (reply: (sent: Sent) => Response) => (request: Sent) =>
	bearer(request) === `Bearer ${FRESH}` ? reply(request) : refused();

it('keeps the API key as the default and describes the Roboflow sign-in', () => {
	expect(roboflow().options?.authType).toBe('api_key');
	expect(roboflow().oauthConfig).toEqual({
		providerName: 'Roboflow',
		authUrl: 'https://app.roboflow.com/oauth/authorize',
		tokenUrl: TOKEN_URL,
		scopes: [
			'openid',
			'profile',
			'email',
			'workspace:read',
			'project:read',
			'project:create',
			'project:update',
			'version:read',
			'version:update',
			'image:create',
			'model:infer',
		],
		tokenAuthMethod: 'body',
		requiresRegisteredRedirect: true,
		pkce: true,
	});
});

describe.each(['managed', 'oauth_2'] as const)('signed in (%s)', (authType) => {
	it('sends the token and never the key', async () => {
		const { api, sent, renewals } = await connect(authType, root);
		await expect(api.account.get({})).resolves.toMatchObject({
			authenticated: true,
		});
		expect(sent.map(bearer)).toEqual([`Bearer ${STORED.token}`]);
		expect(renewals).toHaveLength(0);
	});

	it('refuses infer and never sends the token to the inference host', async () => {
		const { api, sent } = await connect(authType, () =>
			Response.json(INFERENCE),
		);
		await expect(
			api.infer({ modelId: 'chess/3', image: 'https://example.com/a.jpg' }),
		).rejects.toThrow(/needs an API key.*Connect with a Roboflow API key/);
		expect(sent).toHaveLength(0);
	});

	it('renews once on a 401 and repeats only that write', async () => {
		const { api, sent, renewals } = await connect(authType, whenFresh(deleted));
		await api.project.delete(PROJECT);
		expect(sent.map(bearer)).toEqual([
			`Bearer ${STORED.token}`,
			`Bearer ${FRESH}`,
		]);
		expect(sent.map(({ url, method }) => [method, url])).toEqual([
			['DELETE', 'https://api.roboflow.com/my-workspace/chess'],
			['DELETE', 'https://api.roboflow.com/my-workspace/chess'],
		]);
		expect(renewals).toHaveLength(1);
	});

	it('repeats only the refused request of a two-step upload', async () => {
		const { api, sent, renewals } = await connect(
			authType,
			whenFresh((request) =>
				request.method === 'GET'
					? root()
					: Response.json({ success: true, id: 'img_1' }),
			),
		);
		await api.images.upload({
			project: 'my-workspace/chess',
			image: 'https://example.com/a.jpg',
		});
		expect(sent.map(({ method }) => method)).toEqual(['GET', 'GET', 'POST']);
		expect(bearer(sent[2])).toBe(`Bearer ${FRESH}`);
		expect(renewals).toHaveLength(1);
	});

	it('stops after a second 401, for reads and writes', async () => {
		const { api, sent, renewals } = await connect(authType, refused);
		await expect(api.project.delete(PROJECT)).rejects.toMatchObject({
			status: 401,
		});
		expect(sent).toHaveLength(2);
		await expect(api.account.get({})).rejects.toMatchObject({ status: 401 });
		expect(sent).toHaveLength(4);
		expect(renewals).toHaveLength(2);
	});

	it('says what a sign-in reaches when Roboflow hides a route', async () => {
		const { api, sent } = await connect(authType, outOfReach);
		await expect(api.project.delete(PROJECT)).rejects.toMatchObject({
			status: 404,
			message: expect.stringContaining('or connect with a Roboflow API key'),
		});
		expect(sent).toHaveLength(1);
	});
});

it('without Hub, renews with your own app through the token endpoint', async () => {
	const { api, renewals } = await connect('oauth_2', whenFresh(deleted), false);
	await api.project.delete(PROJECT);
	expect(renewals[0]?.url).toBe(TOKEN_URL);
	expect(Object.fromEntries(new URLSearchParams(renewals[0]?.body))).toEqual({
		grant_type: 'refresh_token',
		refresh_token: 'old-refresh',
		client_id: 'own-client',
		client_secret: 'own-secret',
	});
});

it('sends a stored API key as before: infer works, no renewal, no hint', async () => {
	const { api, sent, renewals } = await connect('api_key', (request) =>
		request.url.startsWith('https://serverless.roboflow.com/')
			? Response.json(INFERENCE)
			: request.method === 'DELETE'
				? outOfReach()
				: refused(),
	);
	await api.infer({ modelId: 'chess/3', image: 'https://example.com/a.jpg' });
	await expect(api.account.get({})).rejects.toMatchObject({ status: 401 });
	await expect(api.project.delete(PROJECT)).rejects.toMatchObject({
		message: 'Roboflow 404: No',
	});
	expect(sent.map(bearer)).toEqual(Array(3).fill(`Bearer ${STORED.key}`));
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
		roboflow({ authType: 'managed', key: 'options-key' }).keyBuilder?.(
			ctx as never,
			'endpoint',
		),
	).rejects.toBeInstanceOf(AuthMissingError);
	// Core leaves the auth type out when it has no database.
	const { authType: _none, ...bare } = ctx;
	await expect(
		roboflow({ authType: 'managed', key: 'options-key' }).keyBuilder?.(
			{ ...bare, keys: undefined } as never,
			'endpoint',
		),
	).rejects.toMatchObject({ name: 'AuthMissingError', authType: 'managed' });
});

it.each(['managed', 'oauth_2'] as const)(
	'asks to connect an account nobody has connected yet (%s)',
	async (authType) => {
		const testDb = await accountDatabase('roboflow');
		cleanup = () => testDb.cleanup();
		const { sent } = mockVendor(TOKEN_URL, () => Response.json({}));
		const corsair = createCorsair({
			plugins: [roboflow({ authType, permissions: { mode: 'open' } })],
			database: testDb.db,
			kek,
			hub,
		});
		await expect(corsair.roboflow.api.account.get({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(sent).toHaveLength(0);
	},
);
