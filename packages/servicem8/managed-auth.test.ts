import { endpoints } from './endpoints';
import type { ServiceM8Context } from './index';
import { serviceM8AuthConfig, servicem8 } from './index';

type Stored = {
	access: string | null;
	refresh: string | null;
	expiresAt: string | null;
};

// `never`: the context is a test double cast to the keyBuilder's parameter,
// whose type depends on the auth type the plugin was built with.
function managedKeyContext(
	// unknown: each test passes its plugin's own options object; the helper only forwards it.
	options: unknown,
	stored: Stored,
	hub: boolean = true,
): never {
	return {
		authType: 'managed',
		tenantId: 'default',
		options,
		...(hub && {
			hub: {
				apiUrl: 'https://hub.test',
				projectApiKey: 'ck_test',
				signingSecret: 'mock-signing-secret',
			},
		}),
		keys: {
			get_access_token: async () => stored.access,
			set_access_token: async (value: string) => {
				stored.access = value;
			},
			get_expires_at: async () => stored.expiresAt,
			set_expires_at: async (value: string) => {
				stored.expiresAt = value;
			},
			get_refresh_token: async () => stored.refresh,
			set_refresh_token: async (value: string) => {
				stored.refresh = value;
			},
		},
	} as never;
}

const inAnHour = () => String(Math.floor(Date.now() / 1000) + 3600);

/** Records each request's URL and headers and answers with `body`. */
function recordFetch(
	// `unknown` because each test answers its own JSON body.
	body: unknown = {},
): { url: string; headers: Record<string, string> }[] {
	const calls: { url: string; headers: Record<string, string> }[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		calls.push({ url: String(input), headers });
		return new Response(JSON.stringify(body), {
			status: 200,
			headers: { 'content-type': 'application/json' },
		});
	});
	return calls;
}

describe('ServiceM8 managed OAuth', () => {
	afterEach(() => jest.restoreAllMocks());

	it('declares managed with the same account fields as oauth_2', () => {
		expect(serviceM8AuthConfig.managed).toEqual(serviceM8AuthConfig.oauth_2);
	});

	it('keeps api_key as the default auth type', () => {
		// `servicem8()` types its options as `{}`; the factory still fills authType.
		const options = servicem8().options as { authType?: string } | undefined;
		expect(options?.authType).toBe('api_key');
	});

	it('uses the stored managed token, never options.key', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		const plugin = servicem8({ authType: 'managed', key: 'leftover-key' });
		const ctx = managedKeyContext(plugin.options, {
			access: 'managed-access-token',
			refresh: 'managed-refresh-token',
			expiresAt: inAnHour(),
		});
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
			'managed-access-token',
		);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('renews an expired token through Hub under the servicem8 plugin id', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(
				JSON.stringify({
					access_token: 'fresh-access-token',
					refresh_token: 'fresh-refresh-token',
					expires_in: 3600,
				}),
				{ status: 200, headers: { 'content-type': 'application/json' } },
			),
		);
		const plugin = servicem8({ authType: 'managed' });
		const stored: Stored = {
			access: 'expired-access-token',
			refresh: 'managed-refresh-token',
			expiresAt: String(Math.floor(Date.now() / 1000) - 60),
		};
		await expect(
			plugin.keyBuilder?.(
				managedKeyContext(plugin.options, stored),
				'endpoint',
			),
		).resolves.toBe('fresh-access-token');
		expect(fetchSpy).toHaveBeenCalledTimes(1);
		const [url, init] = fetchSpy.mock.calls[0] ?? [];
		expect(url).toBe('https://hub.test/oauth/refresh');
		expect(JSON.parse(String(init?.body))).toEqual({
			plugin: 'servicem8',
			tenantId: 'default',
			refresh_token: 'managed-refresh-token',
		});
		expect(stored.access).toBe('fresh-access-token');
		expect(stored.refresh).toBe('fresh-refresh-token');
	});

	it('asks for Hub config when a managed connection has none', async () => {
		const plugin = servicem8({ authType: 'managed' });
		const ctx = managedKeyContext(
			plugin.options,
			{ access: 'managed-access-token', refresh: null, expiresAt: inAnHour() },
			false,
		);
		await expect(plugin.keyBuilder?.(ctx, 'endpoint')).rejects.toThrow(
			'[auth-missing:servicem8:managed]',
		);
	});

	it('deletes a custom field with a managed token', async () => {
		const calls = recordFetch({ errorCode: 0, message: 'OK' });
		await endpoints.customFields.delete(
			// unknown: a minimal endpoint context; only key and options are read.
			{
				key: 'managed-access-token',
				options: { authType: 'managed' },
			} as unknown as ServiceM8Context,
			{ UUID: '550e8400-e29b-41d4-a716-446655440000' },
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.headers.authorization).toBe('Bearer managed-access-token');
	});

	it('sends a managed token as a bearer token', async () => {
		const calls = recordFetch([]);
		await endpoints.jobs.list(
			// unknown: a minimal endpoint context; only key and options are read.
			{
				key: 'managed-access-token',
				options: { authType: 'managed' },
			} as unknown as ServiceM8Context,
			{},
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.headers.authorization).toBe('Bearer managed-access-token');
		expect(calls[0]?.headers['x-api-key']).toBeUndefined();
	});
});
