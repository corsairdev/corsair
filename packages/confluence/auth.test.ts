import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import {
	ConfluenceSiteLookupError,
	resolveConfluenceCloudResource,
} from './client';
import { confluence } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	getOAuthAccessToken: jest.fn(),
}));

jest.mock('./client', () => ({
	...jest.requireActual('./client'),
	resolveConfluenceCloudResource: jest.fn(),
}));

const mockGetOAuthAccessToken = jest.mocked(getOAuthAccessToken);
const mockResolveConfluenceCloudResource = jest.mocked(
	resolveConfluenceCloudResource,
);

function endpointKeyBuilder(plugin: ReturnType<typeof confluence>) {
	return plugin.keyBuilder as (
		ctx: Record<string, unknown>,
		source: 'endpoint',
	) => Promise<string>;
}

describe('Confluence authentication', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	it('declares Atlassian OAuth metadata with offline access', () => {
		const plugin = confluence();

		expect(plugin.oauthConfig).toEqual(
			expect.objectContaining({
				providerName: 'Confluence',
				authUrl: 'https://auth.atlassian.com/authorize',
				tokenUrl: 'https://auth.atlassian.com/oauth/token',
				scopes: expect.arrayContaining([
					'offline_access',
					'read:page:confluence',
					'read:space:confluence',
					'search:confluence',
				]),
				authParams: {
					audience: 'api.atlassian.com',
					prompt: 'consent',
				},
			}),
		);
	});

	it('builds a Basic credential from the stored email and API token', async () => {
		const plugin = confluence({ authType: 'api_key' });
		const keyBuilder = endpointKeyBuilder(plugin);
		const ctx = {
			authType: 'api_key',
			options: plugin.options,
			keys: {
				get_api_key: jest.fn().mockResolvedValue('api-token'),
				get_email: jest.fn().mockResolvedValue('user@example.com'),
			},
		};

		await expect(keyBuilder(ctx, 'endpoint')).resolves.toBe(
			'user@example.com:api-token',
		);
	});

	it('rejects a bare API token when no account email is configured', async () => {
		const plugin = confluence({ authType: 'api_key' });
		const keyBuilder = endpointKeyBuilder(plugin);
		const ctx = {
			authType: 'api_key',
			options: plugin.options,
			keys: {
				get_api_key: jest.fn().mockResolvedValue('api-token'),
				get_email: jest.fn().mockResolvedValue(null),
			},
		};

		await expect(keyBuilder(ctx, 'endpoint')).rejects.toThrow('email');
	});

	it('acquires the OAuth token via the shared switchboard', async () => {
		const plugin = confluence({ authType: 'oauth_2' });
		const keyBuilder = endpointKeyBuilder(plugin);
		mockGetOAuthAccessToken.mockResolvedValue('switchboard-access-token');

		// cloud site already resolved → no re-resolution
		const keys = {
			get_cloud_id: jest.fn().mockResolvedValue('cloud-123'),
			get_cloud_url: jest.fn().mockResolvedValue('https://acme.atlassian.net'),
			set_cloud_id: jest.fn(),
			set_cloud_url: jest.fn(),
		};
		const hub = { baseUrl: 'https://hub.example' };

		await expect(
			keyBuilder(
				{
					authType: 'oauth_2',
					options: plugin.options,
					keys,
					hub,
					tenantId: 't1',
				},
				'endpoint',
			),
		).resolves.toBe('switchboard-access-token');

		expect(mockGetOAuthAccessToken).toHaveBeenCalledWith(
			expect.objectContaining({ keys, hub, tenantId: 't1' }),
			{
				plugin: 'confluence',
				tokenUrl: 'https://auth.atlassian.com/oauth/token',
				bodyFormat: 'json',
			},
		);
		expect(mockResolveConfluenceCloudResource).not.toHaveBeenCalled();
		expect(keys.set_cloud_id).not.toHaveBeenCalled();
	});

	it('resolves and persists the cloud site on first oauth use', async () => {
		const plugin = confluence({ authType: 'oauth_2' });
		const keyBuilder = endpointKeyBuilder(plugin);
		mockGetOAuthAccessToken.mockResolvedValue('switchboard-access-token');
		mockResolveConfluenceCloudResource.mockResolvedValue({
			id: 'cloud-xyz',
			url: 'https://acme.atlassian.net',
			name: 'Acme',
			scopes: [],
		});

		const keys = {
			get_cloud_id: jest.fn().mockResolvedValue(null),
			get_cloud_url: jest.fn().mockResolvedValue(null),
			set_cloud_id: jest.fn(),
			set_cloud_url: jest.fn(),
		};

		await keyBuilder(
			{
				authType: 'oauth_2',
				options: plugin.options,
				keys,
				hub: {},
				tenantId: 't1',
			},
			'endpoint',
		);

		expect(mockResolveConfluenceCloudResource).toHaveBeenCalledWith(
			'switchboard-access-token',
			null,
		);
		expect(keys.set_cloud_id).toHaveBeenCalledWith('cloud-xyz');
		expect(keys.set_cloud_url).toHaveBeenCalledWith(
			'https://acme.atlassian.net',
		);
	});

	describe('site lookup', () => {
		const site = {
			id: 'cloud-xyz',
			url: 'https://acme.atlassian.net',
			name: 'Acme',
			scopes: [],
		};
		const refused = () =>
			new ConfluenceSiteLookupError('Failed to find the site (401).', 401);

		function newAccount() {
			const stored: { cloudId: string | null; cloudUrl: string | null } = {
				cloudId: null,
				cloudUrl: null,
			};
			const keys = {
				get_cloud_id: jest.fn(async () => stored.cloudId),
				get_cloud_url: jest.fn(async () => stored.cloudUrl),
				set_cloud_id: jest.fn(async (value: string) => {
					stored.cloudId = value;
				}),
				set_cloud_url: jest.fn(async (value: string) => {
					stored.cloudUrl = value;
				}),
			};
			return { stored, keys };
		}

		function run(
			keys: Record<string, unknown>,
			refresh?: () => Promise<string>,
		) {
			const plugin = confluence({ authType: 'oauth_2' });
			return endpointKeyBuilder(plugin)(
				{
					authType: 'oauth_2',
					options: plugin.options,
					keys,
					hub: {},
					tenantId: 't1',
					...(refresh ? { _refreshAuth: refresh } : {}),
				},
				'endpoint',
			);
		}

		beforeEach(() => {
			mockGetOAuthAccessToken.mockResolvedValue('first-token');
		});

		it('refreshes once when Atlassian refuses the token, and returns the new one', async () => {
			const { stored, keys } = newAccount();
			mockResolveConfluenceCloudResource
				.mockRejectedValueOnce(refused())
				.mockResolvedValueOnce(site);
			const refresh = jest.fn().mockResolvedValue('rotated-token');

			await expect(run(keys, refresh)).resolves.toBe('rotated-token');
			expect(refresh).toHaveBeenCalledTimes(1);
			expect(
				mockResolveConfluenceCloudResource.mock.calls.map((c) => c[0]),
			).toEqual(['first-token', 'rotated-token']);
			expect(stored).toEqual({
				cloudId: 'cloud-xyz',
				cloudUrl: 'https://acme.atlassian.net',
			});
		});

		it('asks for a reconnect when the refreshed token is refused too', async () => {
			const { keys } = newAccount();
			mockResolveConfluenceCloudResource.mockRejectedValue(refused());

			await expect(
				run(keys, jest.fn().mockResolvedValue('rotated-token')),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(keys.set_cloud_id).not.toHaveBeenCalled();
		});

		it('clears the stored id before writing the new site, and writes the id last', async () => {
			const { keys } = newAccount();
			mockResolveConfluenceCloudResource.mockResolvedValue(site);

			await run(keys);

			const order = [
				...keys.set_cloud_id.mock.calls.map((c, i) => ({
					call: `id:${c[0]}`,
					at: keys.set_cloud_id.mock.invocationCallOrder[i]!,
				})),
				...keys.set_cloud_url.mock.calls.map((c, i) => ({
					call: `url:${c[0]}`,
					at: keys.set_cloud_url.mock.invocationCallOrder[i]!,
				})),
			]
				.sort((a, b) => a.at - b.at)
				.map((w) => w.call);
			expect(order).toEqual([
				'id:',
				'url:https://acme.atlassian.net',
				'id:cloud-xyz',
			]);
		});

		it("doesn't look again when another call stored the site after this one read it", async () => {
			const { stored, keys } = newAccount();
			// This call read an empty site; by the time its lookup starts, another call has stored one.
			keys.get_cloud_id.mockImplementationOnce(async () => null);
			keys.get_cloud_url.mockImplementationOnce(async () => null);
			stored.cloudId = 'cloud-xyz';
			stored.cloudUrl = 'https://acme.atlassian.net';

			await expect(run(keys)).resolves.toBe('first-token');
			expect(mockResolveConfluenceCloudResource).not.toHaveBeenCalled();
			expect(keys.set_cloud_id).not.toHaveBeenCalled();
			expect(keys.set_cloud_url).not.toHaveBeenCalled();
		});

		it('looks the site up once for concurrent calls on one account', async () => {
			const { keys } = newAccount();
			mockResolveConfluenceCloudResource.mockImplementation(async () => {
				await new Promise((resolve) => setTimeout(resolve, 10));
				return site;
			});
			const flights = new Map<string, Promise<unknown>>();
			const single_flight = <R>(
				name: string,
				job: () => Promise<R>,
			): Promise<R> => {
				const existing = flights.get(name) as Promise<R> | undefined;
				if (existing) return existing;
				const pending = job().finally(() => flights.delete(name));
				flights.set(name, pending);
				return pending;
			};

			await expect(
				Promise.all([
					run({ ...keys, single_flight }),
					run({ ...keys, single_flight }),
				]),
			).resolves.toEqual(['first-token', 'first-token']);
			expect(mockResolveConfluenceCloudResource).toHaveBeenCalledTimes(1);
		});
	});

	it('does not expose placeholder webhooks', () => {
		const plugin = confluence();

		expect(plugin.webhooks).toEqual({});
		expect(
			plugin.pluginWebhookMatcher?.({
				headers: { 'x-atlassian-webhook-identifier': 'delivery-id' },
				body: JSON.stringify({ webhookEvent: 'page_created' }),
			} as never),
		).toBe(false);
	});
});
