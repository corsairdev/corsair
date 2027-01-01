import { AuthMissingError, createCorsair } from 'corsair/core';
import { kernel } from './index';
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

const TOKEN_URL = 'https://auth.onkernel.com/token';

let cleanup: (() => void) | undefined;

async function connect(
	authType: Exclude<AuthType, 'oauth_2'>,
	reply: (sent: Sent) => Response,
) {
	const testDb = await accountDatabase('kernel');
	cleanup = () => testDb.cleanup();
	const corsair = createCorsair({
		plugins: [
			kernel({
				authType,
				projectId: 'proj_1',
				// A key in the options must never reach a signed-in connection.
				...(authType === 'api_key' ? {} : { key: 'options-key' }),
				permissions: { mode: 'open' },
			}),
		],
		database: testDb.db,
		kek,
		hub,
	});
	await saveCredentials(corsair.keys.kernel, corsair.kernel.keys, authType);
	return { api: corsair.kernel.api, ...mockVendor(TOKEN_URL, reply) };
}

afterEach(() => {
	jest.restoreAllMocks();
	cleanup?.();
	cleanup = undefined;
});

const refused = () =>
	Response.json(
		{ code: 'unauthorized', message: 'Invalid token' },
		{ status: 401 },
	);
const done = () => new Response(null, { status: 204 });
const whenFresh = (reply: () => Response) => (request: Sent) =>
	bearer(request) === `Bearer ${FRESH}` ? reply() : refused();

it('keeps the API key as the default and describes the Kernel sign-in', () => {
	const plugin = kernel();
	expect(plugin.options?.authType).toBe('api_key');
	expect(plugin.authConfig).toEqual({ api_key: {}, managed: {} });
	const { scopes, ...signIn } = plugin.oauthConfig!;
	expect(signIn).toEqual({
		providerName: 'Kernel',
		authUrl: 'https://auth.onkernel.com/authorize',
		tokenUrl: TOKEN_URL,
		// The REST API, not Kernel's MCP server.
		authParams: { resource: 'https://api.onkernel.com' },
		requiresRegisteredRedirect: true,
		pkce: true,
	});
	expect(new Set(scopes).size).toBe(80);
	expect(scopes).toEqual(
		expect.arrayContaining(['browsers:create', 'browsers:use', 'vaults:use']),
	);
	expect(scopes.filter((scope) => scope.startsWith('api_keys'))).toEqual([]);
});

describe('signed in', () => {
	it('sends the token and never the key', async () => {
		const { api, sent, renewals } = await connect('managed', done);
		await api.browsers.delete({ id_or_name: 'b1' });
		expect(sent.map(bearer)).toEqual([`Bearer ${STORED.token}`]);
		expect(sent[0]?.headers.get('x-kernel-project-id')).toBe('proj_1');
		expect(renewals).toHaveLength(0);
	});

	it('renews once on a 401 and repeats only that write', async () => {
		const { api, sent, renewals } = await connect('managed', whenFresh(done));
		await expect(api.browsers.delete({ id_or_name: 'b1' })).resolves.toEqual({
			success: true,
		});
		expect(sent.map(bearer)).toEqual([
			`Bearer ${STORED.token}`,
			`Bearer ${FRESH}`,
		]);
		expect(sent.map(({ url, method }) => [method, url])).toEqual([
			['DELETE', 'https://api.onkernel.com/browsers/b1'],
			['DELETE', 'https://api.onkernel.com/browsers/b1'],
		]);
		expect(renewals).toHaveLength(1);
	});

	it('renews on the lists that page through headers too', async () => {
		const { api, sent } = await connect(
			'managed',
			whenFresh(() =>
				Response.json([], { headers: { 'x-has-more': 'false' } }),
			),
		);
		await expect(api.profiles.list({})).resolves.toMatchObject({ items: [] });
		expect(sent).toHaveLength(2);
	});

	it('stops after a second 401, for reads and writes', async () => {
		const { api, sent, renewals } = await connect('managed', refused);
		await expect(
			api.browsers.delete({ id_or_name: 'b1' }),
		).rejects.toMatchObject({ status: 401 });
		expect(sent).toHaveLength(2);
		await expect(api.auth.context.get({})).rejects.toMatchObject({
			status: 401,
		});
		expect(sent).toHaveLength(4);
		expect(renewals).toHaveLength(2);
	});

	it('refuses the API key operations before sending anything', async () => {
		const { api, sent } = await connect('managed', done);
		await expect(api.apiKeys.create({ name: 'ci' })).rejects.toThrow(
			/apiKeys\.create needs an API key.*Connect with a Kernel API key instead/,
		);
		await expect(api.apiKeys.list({})).rejects.toThrow(/needs an API key/);
		expect(sent).toHaveLength(0);
	});

	it('explains a missing permission, and leaves other 403s alone', async () => {
		let body = { code: 'insufficient_scope', message: 'Missing permission' };
		const { api, sent } = await connect('managed', () =>
			Response.json(body, { status: 403 }),
		);
		await expect(
			api.browsers.delete({ id_or_name: 'b1' }),
		).rejects.toMatchObject({
			status: 403,
			message: expect.stringContaining('or connect with a Kernel API key'),
		});
		body = { code: 'forbidden', message: 'Not on this plan' };
		await expect(
			api.browsers.delete({ id_or_name: 'b1' }),
		).rejects.toMatchObject({
			message: 'Kernel 403: Not on this plan (forbidden)',
		});
		expect(sent).toHaveLength(2);
	});
});

it('sends a stored API key as before, never renews it and keeps every operation', async () => {
	const { api, sent, renewals } = await connect('api_key', refused);
	await expect(api.apiKeys.create({ name: 'ci' })).rejects.toMatchObject({
		status: 401,
	});
	expect(sent.map(bearer)).toEqual([`Bearer ${STORED.key}`]);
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
		kernel({ authType: 'managed', key: 'options-key' }).keyBuilder?.(
			ctx as never,
			'endpoint',
		),
	).rejects.toBeInstanceOf(AuthMissingError);
	// Core leaves the auth type out when it has no database.
	const { authType: _none, ...bare } = ctx;
	await expect(
		kernel({ authType: 'managed', key: 'options-key' }).keyBuilder?.(
			{ ...bare, keys: undefined } as never,
			'endpoint',
		),
	).rejects.toMatchObject({ name: 'AuthMissingError', authType: 'managed' });
});

it('asks to connect an account nobody has connected yet', async () => {
	const authType = 'managed';
	const testDb = await accountDatabase('kernel');
	cleanup = () => testDb.cleanup();
	const { sent } = mockVendor(TOKEN_URL, () => Response.json({}));
	const corsair = createCorsair({
		plugins: [kernel({ authType, permissions: { mode: 'open' } })],
		database: testDb.db,
		kek,
		hub,
	});
	await expect(corsair.kernel.api.auth.context.get({})).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	expect(sent).toHaveLength(0);
});

it('says an API key is needed before it asks an account to connect', async () => {
	const ctx = { authType: 'managed', meteredOperationId: 'apiKeys.create' };
	await expect(
		// The fake context only has the fields the key builder reads.
		kernel({ authType: 'managed' }).keyBuilder?.(ctx as never, 'endpoint'),
	).rejects.toThrow(/apiKeys\.create needs an API key/);
});
