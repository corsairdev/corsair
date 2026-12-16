import { AuthMissingError } from '../core/auth/errors/auth-missing';
import { bindEndpointsRecursively } from '../core/endpoints/bind';
import type { CorsairPlugin } from '../core/plugins';
import type { HubConfig } from '../hub';

const mockHubConnectSession = {
	connectUrl: 'https://hub.example/connect/sess-revoked',
	token: 'hub-connect-token',
	projectId: 'proj-1',
	environmentId: 'env_dev_1',
	expiresAt: '2099-01-01T00:00:00.000Z',
};

jest.mock('../hub/connect', () => ({
	createHubConnectSessionForPlugin: jest.fn(async () => mockHubConnectSession),
}));

jest.mock('../hub/report-connection-status', () => ({
	reportPluginConnectionStatusFromBinding: jest.fn(),
}));

jest.mock('../core/connect-request/store', () => ({
	recordConnectRequestBestEffort: jest.fn(async () => undefined),
}));

const { createHubConnectSessionForPlugin } = jest.requireMock(
	'../hub/connect',
) as { createHubConnectSessionForPlugin: jest.Mock };

const { reportPluginConnectionStatusFromBinding } = jest.requireMock(
	'../hub/report-connection-status',
) as { reportPluginConnectionStatusFromBinding: jest.Mock };

const { recordConnectRequestBestEffort } = jest.requireMock(
	'../core/connect-request/store',
) as { recordConnectRequestBestEffort: jest.Mock };

describe('endpoint-thrown AuthMissingError', () => {
	const kek = 'test-kek-for-endpoint-auth-missing';

	const hubConfig: HubConfig = {
		apiUrl: 'https://hub.example',
		projectApiKey: 'ck_dev_test_key',
		signingSecret: 'signing-secret',
	};

	const tiktokPlugin = {
		id: 'tiktokads',
		options: { authType: 'managed' },
	} as unknown as CorsairPlugin;

	const oauthPlugin = {
		id: 'gmail',
		options: { authType: 'oauth_2' },
	} as unknown as CorsairPlugin;

	beforeEach(() => {
		jest.clearAllMocks();
	});

	function createBoundEndpoint(opts: {
		plugin?: CorsairPlugin;
		pluginId?: string;
		withHooks?: boolean;
		connectLinks?: boolean;
		hubConfig?: HubConfig;
		manualConfig?: Record<string, unknown>;
		keyBuilder?: (
			ctx: Record<string, unknown>,
			source: 'endpoint' | 'webhook',
		) => Promise<string>;
		handler: (ctx: Record<string, unknown>, args: unknown) => Promise<unknown>;
	}) {
		const plugin = opts.plugin ?? tiktokPlugin;
		const pluginId = opts.pluginId ?? plugin.id;
		const tree: Record<string, unknown> = {};
		const hooks = opts.withHooks
			? {
					run: {
						before: async (ctx: Record<string, unknown>, args: unknown) => ({
							ctx,
							args,
						}),
					},
				}
			: undefined;

		bindEndpointsRecursively({
			endpoints: { run: opts.handler },
			hooks,
			ctx: {},
			tree,
			pluginId,
			errorHandlers: {},
			currentPath: [],
			keyBuilder: opts.keyBuilder ?? (async () => 'stored-token'),
			manualConfig: opts.manualConfig as never,
			hubConfig: opts.hubConfig,
			plugin,
			kek,
			allPlugins: [plugin],
			database: {} as never,
			tenantId: 'tenant-1',
			connectLinks: opts.connectLinks,
			endpointMeta: { run: { riskLevel: 'read' } },
		});

		return tree.run as (args?: unknown) => Promise<unknown>;
	}

	it.each([
		['without hooks', false],
		['with hooks', true],
	])(
		'%s: mints a Hub connect link, records it, and reports the connection unverified',
		async (_label, withHooks) => {
			const boundFn = createBoundEndpoint({
				withHooks,
				hubConfig,
				handler: async () => {
					throw new AuthMissingError(
						'tiktokads',
						'managed',
						'TikTok Ads token revoked (40105)',
						{ connectUrl: null, tenantId: 'tenant-1', reason: 'revoked' },
					);
				},
			});

			const err = await boundFn().catch((e: unknown) => e);
			expect(err).toBeInstanceOf(AuthMissingError);
			expect(err).toMatchObject({
				pluginId: 'tiktokads',
				authType: 'managed',
				connectUrl: 'https://hub.example/connect/sess-revoked',
				tenantId: 'tenant-1',
				reason: 'revoked',
			});
			expect((err as Error).message).toContain(
				'https://hub.example/connect/sess-revoked',
			);
			expect((err as Error).message).toContain('revoked or has expired');

			expect(createHubConnectSessionForPlugin).toHaveBeenCalledTimes(1);
			expect(reportPluginConnectionStatusFromBinding).toHaveBeenCalledTimes(1);
			expect(reportPluginConnectionStatusFromBinding).toHaveBeenCalledWith(
				expect.objectContaining({
					plugin: tiktokPlugin,
					tenantId: 'tenant-1',
					verified: false,
				}),
			);
			expect(recordConnectRequestBestEffort).toHaveBeenCalledTimes(1);
			expect(recordConnectRequestBestEffort).toHaveBeenCalledWith(
				expect.anything(),
				expect.objectContaining({
					tenantId: 'tenant-1',
					plugin: 'tiktokads',
					connectUrl: 'https://hub.example/connect/sess-revoked',
				}),
			);
		},
	);

	it.each([
		['without hooks', false],
		['with hooks', true],
	])(
		'%s: keeps connectUrl null without minting when connectLinks is false',
		async (_label, withHooks) => {
			const boundFn = createBoundEndpoint({
				withHooks,
				hubConfig,
				connectLinks: false,
				handler: async () => {
					throw new AuthMissingError(
						'tiktokads',
						'managed',
						'TikTok Ads token revoked (40105)',
						{ connectUrl: null, tenantId: 'tenant-1', reason: 'revoked' },
					);
				},
			});

			const err = await boundFn().catch((e: unknown) => e);
			expect(err).toBeInstanceOf(AuthMissingError);
			expect(err).toMatchObject({
				pluginId: 'tiktokads',
				authType: 'managed',
				connectUrl: null,
				tenantId: 'tenant-1',
				reason: 'revoked',
			});
			expect((err as Error).message).not.toContain('hub.example/connect');

			expect(createHubConnectSessionForPlugin).not.toHaveBeenCalled();
			expect(reportPluginConnectionStatusFromBinding).toHaveBeenCalledTimes(1);
			expect(reportPluginConnectionStatusFromBinding).toHaveBeenCalledWith(
				expect.objectContaining({
					plugin: tiktokPlugin,
					tenantId: 'tenant-1',
					verified: false,
				}),
			);
			expect(recordConnectRequestBestEffort).not.toHaveBeenCalled();
		},
	);

	it.each([
		['without hooks', false],
		['with hooks', true],
	])(
		'%s: does not double-mint or double-report when _refreshAuth already raised AuthMissingError',
		async (_label, withHooks) => {
			class UnauthorizedError extends Error {
				status = 401;
			}
			const boundFn = createBoundEndpoint({
				withHooks,
				hubConfig,
				plugin: oauthPlugin,
				keyBuilder: async (ctx) => {
					ctx._refreshAuth = async () => {
						throw new AuthMissingError(
							'gmail',
							'oauth_2',
							'Refresh token revoked',
							{ connectUrl: null, tenantId: 'tenant-1', reason: 'revoked' },
						);
					};
					return 'stale-token';
				},
				handler: async () => {
					throw new UnauthorizedError('401');
				},
			});

			const err = await boundFn().catch((e: unknown) => e);
			expect(err).toBeInstanceOf(AuthMissingError);
			expect(err).toMatchObject({
				pluginId: 'gmail',
				connectUrl: 'https://hub.example/connect/sess-revoked',
				reason: 'revoked',
			});

			expect(createHubConnectSessionForPlugin).toHaveBeenCalledTimes(1);
			expect(reportPluginConnectionStatusFromBinding).toHaveBeenCalledTimes(1);
			expect(recordConnectRequestBestEffort).toHaveBeenCalledTimes(1);
		},
	);

	it('builds a manual connect URL for OAuth endpoints throwing AuthMissingError', async () => {
		const boundFn = createBoundEndpoint({
			plugin: oauthPlugin,
			manualConfig: {
				baseUrl: 'https://myapp.example/connect',
				redirectUri: 'https://myapp.example/api/callback',
				oauthConfig: {
					providerName: 'Google',
					authUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
				},
				kek,
				tenantId: 'tenant-1',
			},
			handler: async () => {
				throw new AuthMissingError('gmail', 'oauth_2', 'Token revoked', {
					connectUrl: null,
					tenantId: 'tenant-1',
					reason: 'revoked',
				});
			},
		});

		const err = await boundFn().catch((e: unknown) => e);
		expect(err).toBeInstanceOf(AuthMissingError);
		expect((err as AuthMissingError).connectUrl).toContain(
			'https://myapp.example/connect?state=',
		);
		expect((err as AuthMissingError).reason).toBe('revoked');
	});

	it('rethrows non-AuthMissingError from an endpoint without invoking auth error handling', async () => {
		const boundFn = createBoundEndpoint({
			hubConfig,
			handler: async () => {
				throw new Error('Upstream 500');
			},
		});

		await expect(boundFn()).rejects.toThrow('Upstream 500');
		expect(createHubConnectSessionForPlugin).not.toHaveBeenCalled();
		expect(reportPluginConnectionStatusFromBinding).not.toHaveBeenCalled();
	});
});
