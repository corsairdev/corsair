import { AuthMissingError, createCorsair } from 'corsair/core';
import { typefully } from './index';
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

const TOKEN_URL = 'https://api.typefully.com/oauth2/token';
const DRAFT = { social_set_id: 1, draft_id: 2 };

let cleanup: (() => void) | undefined;

async function connect(
	authType: Exclude<AuthType, 'oauth_2'>,
	reply: (sent: Sent) => Response,
) {
	const testDb = await accountDatabase('typefully');
	cleanup = () => testDb.cleanup();
	const corsair = createCorsair({
		plugins: [
			typefully({
				authType,
				// Neither the key nor the proxy in the options may touch a sign-in.
				...(authType === 'api_key'
					? {}
					: { key: 'options-key', baseUrl: 'https://proxy.test' }),
				permissions: { mode: 'open' },
			}),
		],
		database: testDb.db,
		kek,
		hub,
	});
	const { keys } = corsair.typefully;
	await saveCredentials(corsair.keys.typefully, keys, authType);
	return { api: corsair.typefully.api, ...mockVendor(TOKEN_URL, reply) };
}

afterEach(() => {
	jest.restoreAllMocks();
	cleanup?.();
	cleanup = undefined;
});

const refused = () =>
	Response.json(
		{ error: { code: 'UNAUTHORIZED', message: 'Unauthorized' } },
		{ status: 401 },
	);
const deleted = () => new Response(null, { status: 204 });
const whenFresh = (reply: () => Response) => (request: Sent) =>
	bearer(request) === `Bearer ${FRESH}` ? reply() : refused();

it('keeps the API key as the default and describes the Typefully sign-in', () => {
	expect(typefully().options?.authType).toBe('api_key');
	expect(typefully().oauthConfig).toEqual({
		providerName: 'Typefully',
		authUrl: 'https://api.typefully.com/oauth2/authorize',
		tokenUrl: TOKEN_URL,
		scopes: ['full_access'],
		// The API host, not the MCP server.
		authParams: { resource: 'https://api.typefully.com' },
		requiresRegisteredRedirect: true,
		pkce: true,
	});
});

describe('signed in', () => {
	it('sends the token, never the key, and only to Typefully', async () => {
		const { api, sent, renewals } = await connect('managed', deleted);
		await api.drafts.delete(DRAFT);
		expect(sent.map(bearer)).toEqual([`Bearer ${STORED.token}`]);
		expect(sent[0]?.url).toBe(
			'https://api.typefully.com/v2/social-sets/1/drafts/2',
		);
		expect(renewals).toHaveLength(0);
	});

	it('renews once on a 401 and repeats only that write', async () => {
		const { api, sent, renewals } = await connect(
			'managed',
			whenFresh(deleted),
		);
		await api.drafts.delete(DRAFT);
		expect(sent.map(bearer)).toEqual([
			`Bearer ${STORED.token}`,
			`Bearer ${FRESH}`,
		]);
		expect(sent.map(({ method }) => method)).toEqual(['DELETE', 'DELETE']);
		expect(sent[1]?.url).toBe(sent[0]?.url);
		expect(renewals.map(({ url }) => url)).toEqual([
			'https://hub.test/oauth/refresh',
		]);
	});

	it('stops after a second 401, for reads and writes', async () => {
		const { api, sent, renewals } = await connect('managed', refused);
		await expect(api.drafts.delete(DRAFT)).rejects.toMatchObject({
			status: 401,
		});
		expect(sent).toHaveLength(2);
		await expect(api.user.get({})).rejects.toMatchObject({
			status: 401,
		});
		expect(sent).toHaveLength(4);
		expect(renewals).toHaveLength(2);
	});
});

it('sends a stored API key as before and never renews it', async () => {
	const { api, sent, renewals } = await connect('api_key', refused);
	await expect(api.drafts.delete(DRAFT)).rejects.toMatchObject({ status: 401 });
	await expect(api.user.get({})).rejects.toMatchObject({ status: 401 });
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
		typefully({
			authType: 'managed',
			key: 'options-key',
		}).keyBuilder?.(ctx as never, 'endpoint'),
	).rejects.toBeInstanceOf(AuthMissingError);
	// Core leaves the auth type out when it has no database.
	const { authType: _none, ...bare } = ctx;
	await expect(
		typefully({ authType: 'managed', key: 'options-key' }).keyBuilder?.(
			{ ...bare, keys: undefined } as never,
			'endpoint',
		),
	).rejects.toMatchObject({ name: 'AuthMissingError', authType: 'managed' });
});

it('checks webhooks with the endpoint secret either way', async () => {
	for (const authType of ['api_key', 'managed'] as const) {
		const ctx = {
			authType,
			keys: { get_webhook_signature: async () => 'endpoint-secret' },
		};
		await expect(
			// The fake context only has the field a webhook reads.
			typefully({ authType }).keyBuilder?.(ctx as never, 'webhook'),
		).resolves.toBe('endpoint-secret');
	}
});

it('asks to connect an account nobody has connected yet', async () => {
	const authType = 'managed';
	const testDb = await accountDatabase('typefully');
	cleanup = () => testDb.cleanup();
	const { sent } = mockVendor(TOKEN_URL, () => Response.json({}));
	const corsair = createCorsair({
		plugins: [typefully({ authType, permissions: { mode: 'open' } })],
		database: testDb.db,
		kek,
		hub,
	});
	await expect(corsair.typefully.api.user.get({})).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	expect(sent).toHaveLength(0);
});
