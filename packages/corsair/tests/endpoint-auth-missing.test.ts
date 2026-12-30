import { AuthMissingError } from '../core/auth/errors/auth-missing';
import { bindEndpointsRecursively } from '../core/endpoints/bind';
import type { CorsairPlugin } from '../core/plugins';
import type { HubConfig } from '../hub';

const mockHubConnectSession = {
	connectUrl: 'https://hub.example/connect/sess-1',
	token: 'hub-connect-token',
	projectId: 'proj-1',
	environmentId: 'env_dev_1',
	expiresAt: '2099-01-01T00:00:00.000Z',
};

jest.mock('../hub/connect', () => ({
	createHubConnectSessionForPlugin: jest.fn(async () => mockHubConnectSession),
}));

jest.mock('../hub/report-connection-status', () => ({
	...jest.requireActual('../hub/report-connection-status'),
	reportPluginConnectionStatusFromBinding: jest.fn(),
}));

jest.mock('../core/connect-request/store', () => ({
	...jest.requireActual('../core/connect-request/store'),
	recordConnectRequestBestEffort: jest.fn(async () => {}),
}));

import { recordConnectRequestBestEffort } from '../core/connect-request/store';
import { createHubConnectSessionForPlugin } from '../hub/connect';
import { reportPluginConnectionStatusFromBinding } from '../hub/report-connection-status';

const hubSession = createHubConnectSessionForPlugin as jest.Mock;
const reportStatus = reportPluginConnectionStatusFromBinding as jest.Mock;
const recordConnect = recordConnectRequestBestEffort as jest.Mock;

// An endpoint-thrown AuthMissingError, as TikTok Ads raises it when the provider
// answers HTTP 200 with a revoked-token code (40105).
describe('AuthMissingError thrown by an endpoint', () => {
	const kek = 'test-kek-for-endpoint-auth-missing';

	const hubConfig: HubConfig = {
		apiUrl: 'https://hub.example',
		projectApiKey: 'ck_dev_test_key',
		signingSecret: 'signing-secret',
	};

	const tiktokAdsPlugin = {
		id: 'tiktokads',
		options: { authType: 'managed' },
	} as unknown as CorsairPlugin;

	const revoked = () =>
		new AuthMissingError(
			'tiktokads',
			'managed',
			'TikTok Ads refused the stored access token (code 40105); reconnect TikTok Ads.',
			{ connectUrl: null, tenantId: 'tenant-1', reason: 'revoked' },
		);

	// withHooks picks the branch: no hooks runs the plain call, hooks runs the
	// before/after path. Each has its own catch.
	function createBoundEndpoint(opts: {
		withHooks: boolean;
		connectLinks?: boolean;
		endpoint?: () => Promise<unknown>;
	}) {
		const endpoints = {
			listCampaigns: async (_ctx: unknown, _args: unknown) => {
				if (opts.endpoint) return opts.endpoint();
				throw revoked();
			},
		};
		const hooks = opts.withHooks
			? {
					listCampaigns: {
						before: async (ctx: unknown, args: unknown) => ({ ctx, args }),
					},
				}
			: undefined;

		const tree: Record<string, unknown> = {};
		bindEndpointsRecursively({
			endpoints,
			hooks,
			ctx: {},
			tree,
			pluginId: 'tiktokads',
			errorHandlers: {},
			currentPath: [],
			keyBuilder: async () => 'stored-token',
			hubConfig,
			plugin: tiktokAdsPlugin,
			kek,
			allPlugins: [tiktokAdsPlugin],
			database: {} as never,
			tenantId: 'tenant-1',
			connectLinks: opts.connectLinks,
		});

		return tree.listCampaigns as (args?: unknown) => Promise<unknown>;
	}

	beforeEach(() => {
		hubSession.mockClear();
		reportStatus.mockClear();
	});

	describe.each([
		['without hooks', false],
		['with hooks', true],
	])('%s', (_label, withHooks) => {
		it('mints a connect link and marks the connection unverified', async () => {
			const boundFn = createBoundEndpoint({ withHooks });

			const err = await boundFn().catch((e: unknown) => e);
			expect(err).toBeInstanceOf(AuthMissingError);
			expect(err).toMatchObject({
				pluginId: 'tiktokads',
				authType: 'managed',
				connectUrl: mockHubConnectSession.connectUrl,
				tenantId: 'tenant-1',
				reason: 'revoked',
			});
			expect((err as Error).message).toContain(
				'Access was revoked or has expired',
			);
			expect((err as Error).message).toContain(
				mockHubConnectSession.connectUrl,
			);
			expect(hubSession).toHaveBeenCalledTimes(1);
			expect(reportStatus).toHaveBeenCalledWith(
				expect.objectContaining({
					plugin: tiktokAdsPlugin,
					tenantId: 'tenant-1',
					verified: false,
				}),
			);
		});

		it('keeps connectUrl null when the caller turned connect links off', async () => {
			const boundFn = createBoundEndpoint({ withHooks, connectLinks: false });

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
			expect(hubSession).not.toHaveBeenCalled();
			expect(reportStatus).toHaveBeenCalledWith(
				expect.objectContaining({ verified: false }),
			);
		});

		it('rethrows other endpoint errors unchanged', async () => {
			const failure = new Error('TikTok Ads code 40001');
			const boundFn = createBoundEndpoint({
				withHooks,
				endpoint: async () => {
					throw failure;
				},
			});

			await expect(boundFn()).rejects.toBe(failure);
			expect(hubSession).not.toHaveBeenCalled();
			expect(reportStatus).not.toHaveBeenCalledWith(
				expect.objectContaining({ verified: false }),
			);
		});
	});
});

// A 401 whose refresh then fails: _refreshAuth already runs the refresh error
// through raiseAuthError, so the endpoint catch must not run it again.
describe('refresh failure that raiseAuthError already handled', () => {
	const kek = 'test-kek-for-refresh-failure';

	const hubConfig: HubConfig = {
		apiUrl: 'https://hub.example',
		projectApiKey: 'ck_dev_test_key',
		signingSecret: 'signing-secret',
	};

	const gmailPlugin = {
		id: 'gmail',
		options: { authType: 'oauth_2' },
	} as unknown as CorsairPlugin;

	class UnauthorizedError extends Error {
		status = 401;
	}

	const refreshRevoked = () =>
		new AuthMissingError('gmail', 'oauth_2', 'Refresh token revoked', {
			connectUrl: null,
			tenantId: 'tenant-1',
			reason: 'revoked',
		});

	type Ctx = Record<string, unknown>;

	function createBoundEndpoint(opts: {
		withHooks: boolean;
		connectLinks?: boolean;
		endpoint: (ctx: Ctx) => Promise<unknown>;
	}) {
		const hooks = opts.withHooks
			? {
					getProfile: {
						before: async (ctx: unknown, args: unknown) => ({ ctx, args }),
					},
				}
			: undefined;
		const tree: Record<string, unknown> = {};
		bindEndpointsRecursively({
			endpoints: {
				getProfile: async (ctx: Ctx, _args: unknown) => opts.endpoint(ctx),
			},
			hooks,
			ctx: {},
			tree,
			pluginId: 'gmail',
			errorHandlers: {},
			currentPath: [],
			keyBuilder: async (ctx: Ctx) => {
				ctx._refreshAuth = async () => {
					throw refreshRevoked();
				};
				return 'stale-token';
			},
			hubConfig,
			plugin: gmailPlugin,
			kek,
			allPlugins: [gmailPlugin],
			database: {} as never,
			tenantId: 'tenant-1',
			connectLinks: opts.connectLinks,
			// Core only refreshes and retries a 401 on reads.
			endpointMeta: { getProfile: { riskLevel: 'read' } },
		});
		return tree.getProfile as (args?: unknown) => Promise<unknown>;
	}

	const unverifiedReports = () =>
		reportStatus.mock.calls.filter(
			([input]) => (input as { verified?: boolean }).verified === false,
		).length;

	beforeEach(() => {
		hubSession.mockClear();
		reportStatus.mockClear();
	});

	const cases = {
		// Core sees the 401, refreshes, and the refresh fails.
		"core's 401 retry": async (_ctx: Ctx) => {
			throw new UnauthorizedError('401');
		},
		// The endpoint refreshes on its own and lets the failure propagate.
		'the endpoint calling ctx._refreshAuth': async (ctx: Ctx) => {
			const refresh = ctx._refreshAuth as () => Promise<string>;
			return refresh();
		},
	};

	describe.each([
		['without hooks', false],
		['with hooks', true],
	])('%s', (_label, withHooks) => {
		describe.each(Object.entries(cases))('%s', (_case, endpoint) => {
			it('mints one connect link and reports unverified once', async () => {
				const boundFn = createBoundEndpoint({ withHooks, endpoint });

				const err = await boundFn().catch((e: unknown) => e);
				expect(err).toBeInstanceOf(AuthMissingError);
				expect(err).toMatchObject({
					pluginId: 'gmail',
					connectUrl: mockHubConnectSession.connectUrl,
					reason: 'revoked',
				});
				expect(hubSession).toHaveBeenCalledTimes(1);
				expect(unverifiedReports()).toBe(1);
			});

			it('mints nothing and reports unverified once when connect links are off', async () => {
				const boundFn = createBoundEndpoint({
					withHooks,
					connectLinks: false,
					endpoint,
				});

				const err = await boundFn().catch((e: unknown) => e);
				expect(err).toBeInstanceOf(AuthMissingError);
				expect(err).toMatchObject({
					pluginId: 'gmail',
					connectUrl: null,
					reason: 'revoked',
				});
				expect(hubSession).not.toHaveBeenCalled();
				expect(unverifiedReports()).toBe(1);
			});
		});
	});
});

// A Gmail endpoint or hook that calls a Slack endpoint: when Slack's
// credentials are missing, Slack's binding has already handled the error and
// put Slack's connect link on it. Gmail's catch must leave it alone.
describe("AuthMissingError raised by another plugin's endpoint", () => {
	const kek = 'test-kek-for-foreign-auth-missing';

	const hubConfig: HubConfig = {
		apiUrl: 'https://hub.example',
		projectApiKey: 'ck_dev_test_key',
		signingSecret: 'signing-secret',
	};

	const gmailPlugin = {
		id: 'gmail',
		options: { authType: 'oauth_2' },
	} as unknown as CorsairPlugin;

	const slackConnectUrl = 'https://hub.example/connect/slack-sess';
	// As it comes out of Slack's binding, with Slack's link already minted.
	const slackAuthMissing = () =>
		new AuthMissingError('slack', 'oauth_2', undefined, {
			connectUrl: slackConnectUrl,
			tenantId: 'tenant-1',
		});

	function createBoundEndpoint(opts: { withHooks: boolean }) {
		const hooks = opts.withHooks
			? {
					listMessages: {
						before: async (ctx: unknown, args: unknown) => ({ ctx, args }),
					},
				}
			: undefined;
		const tree: Record<string, unknown> = {};
		bindEndpointsRecursively({
			endpoints: {
				listMessages: async (_ctx: unknown, _args: unknown) => {
					throw slackAuthMissing();
				},
			},
			hooks,
			ctx: {},
			tree,
			pluginId: 'gmail',
			errorHandlers: {},
			currentPath: [],
			keyBuilder: async () => 'gmail-token',
			hubConfig,
			plugin: gmailPlugin,
			kek,
			allPlugins: [gmailPlugin],
			database: {} as never,
			tenantId: 'tenant-1',
		});
		return tree.listMessages as (args?: unknown) => Promise<unknown>;
	}

	beforeEach(() => {
		hubSession.mockClear();
		reportStatus.mockClear();
	});

	describe.each([
		['without hooks', false],
		['with hooks', true],
	])('%s', (_label, withHooks) => {
		it("propagates the other plugin's error and link unchanged", async () => {
			const boundFn = createBoundEndpoint({ withHooks });

			const err = await boundFn().catch((e: unknown) => e);
			expect(err).toBeInstanceOf(AuthMissingError);
			expect(err).toMatchObject({
				pluginId: 'slack',
				connectUrl: slackConnectUrl,
			});
			expect(hubSession).not.toHaveBeenCalled();
			expect(reportStatus).not.toHaveBeenCalledWith(
				expect.objectContaining({ verified: false }),
			);
		});
	});
});

// An after hook, or an endpoint, that calls another endpoint of the same
// plugin. The inner binding handles the AuthMissingError first. The outer
// binding must not mint a second link or report unverified again.
describe('nested call to the same plugin', () => {
	const kek = 'test-kek-for-nested-same-plugin';
	const innerConnectUrl = 'https://hub.example/connect/inner';

	const hubConfig: HubConfig = {
		apiUrl: 'https://hub.example',
		projectApiKey: 'ck_dev_test_key',
		signingSecret: 'signing-secret',
	};

	const tiktokAdsPlugin = {
		id: 'tiktokads',
		options: { authType: 'managed' },
	} as unknown as CorsairPlugin;

	const revoked = () =>
		new AuthMissingError(
			'tiktokads',
			'managed',
			'TikTok Ads refused the stored access token (code 40105); reconnect TikTok Ads.',
			{ connectUrl: null, tenantId: 'tenant-1', reason: 'revoked' },
		);

	function createBoundCaller(opts: {
		via: 'after-hook' | 'endpoint';
		connectLinks?: boolean;
	}) {
		const tree: Record<string, unknown> = {};
		const callInner = () => {
			const inner = tree.listCampaigns as (args?: unknown) => Promise<unknown>;
			return inner();
		};
		const hooks =
			opts.via === 'after-hook'
				? {
						syncAll: {
							after: async () => {
								await callInner();
							},
						},
					}
				: undefined;

		bindEndpointsRecursively({
			endpoints: {
				listCampaigns: async () => {
					throw revoked();
				},
				syncAll: async () => {
					if (opts.via === 'endpoint') return callInner();
					return { ok: true };
				},
			},
			hooks,
			ctx: {},
			tree,
			pluginId: 'tiktokads',
			errorHandlers: {},
			currentPath: [],
			keyBuilder: async () => 'stored-token',
			hubConfig,
			plugin: tiktokAdsPlugin,
			kek,
			allPlugins: [tiktokAdsPlugin],
			database: {} as never,
			tenantId: 'tenant-1',
			connectLinks: opts.connectLinks,
		});

		return tree.syncAll as (args?: unknown) => Promise<unknown>;
	}

	const unverifiedReports = () =>
		reportStatus.mock.calls.filter(
			([input]) => (input as { verified?: boolean }).verified === false,
		).length;

	beforeEach(() => {
		hubSession.mockClear();
		reportStatus.mockClear();
	});

	describe.each([
		['an after hook calling another endpoint', 'after-hook'],
		['an endpoint calling another endpoint', 'endpoint'],
	] as const)('%s', (_label, via) => {
		it('mints one connect link and reports unverified once', async () => {
			const boundFn = createBoundCaller({ via });

			const err = await boundFn().catch((e: unknown) => e);
			expect(err).toBeInstanceOf(AuthMissingError);
			expect(err).toMatchObject({
				pluginId: 'tiktokads',
				authType: 'managed',
				connectUrl: mockHubConnectSession.connectUrl,
				tenantId: 'tenant-1',
				reason: 'revoked',
			});
			expect((err as Error).message).toContain(
				mockHubConnectSession.connectUrl,
			);
			expect(hubSession).toHaveBeenCalledTimes(1);
			expect(unverifiedReports()).toBe(1);
		});

		it('mints nothing and reports unverified once when connect links are off', async () => {
			const boundFn = createBoundCaller({ via, connectLinks: false });

			const err = await boundFn().catch((e: unknown) => e);
			expect(err).toBeInstanceOf(AuthMissingError);
			expect(err).toMatchObject({
				pluginId: 'tiktokads',
				authType: 'managed',
				connectUrl: null,
				tenantId: 'tenant-1',
				reason: 'revoked',
			});
			expect(hubSession).not.toHaveBeenCalled();
			expect(unverifiedReports()).toBe(1);
		});

		it('keeps the inner connect link when another session request would fail', async () => {
			const boundFn = createBoundCaller({ via });
			let minted = 0;
			hubSession.mockImplementation(async () => {
				minted += 1;
				if (minted > 1) throw new Error('outer connect session failed');
				return { ...mockHubConnectSession, connectUrl: innerConnectUrl };
			});

			try {
				const err = await boundFn().catch((e: unknown) => e);
				expect(err).toBeInstanceOf(AuthMissingError);
				expect(err).toMatchObject({
					pluginId: 'tiktokads',
					authType: 'managed',
					connectUrl: innerConnectUrl,
					tenantId: 'tenant-1',
					reason: 'revoked',
				});
				expect((err as Error).message).toContain(innerConnectUrl);
				expect((err as Error).message).not.toContain(
					'Could not create connect link',
				);
				expect(hubSession).toHaveBeenCalledTimes(1);
				expect(unverifiedReports()).toBe(1);
			} finally {
				hubSession.mockImplementation(async () => mockHubConnectSession);
			}
		});
	});
});

// The other plugin's own binding still enriches its AuthMissingError. The
// caller must get that link, not a second one minted for this plugin.
describe("a nested call that raises another plugin's AuthMissingError", () => {
	const kek = 'test-kek-for-nested-other-plugin';

	const hubConfig: HubConfig = {
		apiUrl: 'https://hub.example',
		projectApiKey: 'ck_dev_test_key',
		signingSecret: 'signing-secret',
	};

	const gmailPlugin = {
		id: 'gmail',
		options: { authType: 'oauth_2' },
	} as unknown as CorsairPlugin;

	const slackPlugin = {
		id: 'slack',
		options: { authType: 'oauth_2' },
	} as unknown as CorsairPlugin;

	function createBoundCaller(opts: { withHooks: boolean }) {
		const slackTree: Record<string, unknown> = {};
		bindEndpointsRecursively({
			endpoints: {
				postMessage: async () => {
					throw new AuthMissingError(
						'slack',
						'oauth_2',
						'Slack credentials are missing.',
						{ connectUrl: null, tenantId: 'tenant-1' },
					);
				},
			},
			hooks: undefined,
			ctx: {},
			tree: slackTree,
			pluginId: 'slack',
			errorHandlers: {},
			currentPath: [],
			keyBuilder: async () => 'slack-token',
			hubConfig,
			plugin: slackPlugin,
			kek,
			allPlugins: [slackPlugin, gmailPlugin],
			database: {} as never,
			tenantId: 'tenant-1',
		});

		const hooks = opts.withHooks
			? {
					listMessages: {
						before: async (ctx: unknown, args: unknown) => ({ ctx, args }),
					},
				}
			: undefined;
		const gmailTree: Record<string, unknown> = {};
		bindEndpointsRecursively({
			endpoints: {
				listMessages: async () => {
					const post = slackTree.postMessage as (
						args?: unknown,
					) => Promise<unknown>;
					return post();
				},
			},
			hooks,
			ctx: {},
			tree: gmailTree,
			pluginId: 'gmail',
			errorHandlers: {},
			currentPath: [],
			keyBuilder: async () => 'gmail-token',
			hubConfig,
			plugin: gmailPlugin,
			kek,
			allPlugins: [gmailPlugin, slackPlugin],
			database: {} as never,
			tenantId: 'tenant-1',
		});
		return gmailTree.listMessages as (args?: unknown) => Promise<unknown>;
	}

	const unverifiedReports = () =>
		reportStatus.mock.calls.filter(
			([input]) => (input as { verified?: boolean }).verified === false,
		).length;

	beforeEach(() => {
		hubSession.mockClear();
		reportStatus.mockClear();
	});

	describe.each([
		['without hooks', false],
		['with hooks', true],
	])('%s', (_label, withHooks) => {
		it("enriches the other plugin's auth error once", async () => {
			const boundFn = createBoundCaller({ withHooks });

			const err = await boundFn().catch((e: unknown) => e);
			expect(err).toBeInstanceOf(AuthMissingError);
			expect(err).toMatchObject({
				pluginId: 'slack',
				connectUrl: mockHubConnectSession.connectUrl,
				tenantId: 'tenant-1',
			});
			expect((err as Error).message).toContain(
				mockHubConnectSession.connectUrl,
			);
			expect(hubSession).toHaveBeenCalledTimes(1);
			expect(unverifiedReports()).toBe(1);
			expect(reportStatus).toHaveBeenCalledWith(
				expect.objectContaining({
					plugin: slackPlugin,
					verified: false,
				}),
			);
			expect(reportStatus).not.toHaveBeenCalledWith(
				expect.objectContaining({
					plugin: gmailPlugin,
					verified: false,
				}),
			);
		});
	});
});

// The endpoint catches the enriched refresh error and throws a new
// AuthMissingError. This binding already handled the refresh, so the new
// object must be recorded too. Otherwise the caller, another endpoint of
// the same plugin, mints a second link.
describe('rethrown AuthMissingError after a handled refresh', () => {
	const kek = 'test-kek-for-rethrown-refresh';
	const rethrownMessage = 'Gmail must be connected again.';

	const hubConfig: HubConfig = {
		apiUrl: 'https://hub.example',
		projectApiKey: 'ck_dev_test_key',
		signingSecret: 'signing-secret',
	};

	const gmailPlugin = {
		id: 'gmail',
		options: { authType: 'oauth_2' },
	} as unknown as CorsairPlugin;

	type Ctx = Record<string, unknown>;

	function createBoundCaller(opts: {
		withHooks: boolean;
		connectLinks?: boolean;
	}) {
		const tree: Record<string, unknown> = {};
		const hooks = opts.withHooks
			? {
					getProfile: {
						before: async (ctx: unknown, args: unknown) => ({ ctx, args }),
					},
					syncInbox: {
						before: async (ctx: unknown, args: unknown) => ({ ctx, args }),
					},
				}
			: undefined;
		bindEndpointsRecursively({
			endpoints: {
				getProfile: async (ctx: Ctx) => {
					const refresh = ctx._refreshAuth as () => Promise<string>;
					try {
						return await refresh();
					} catch (error) {
						if (!(error instanceof AuthMissingError)) throw error;
						throw new AuthMissingError(
							error.pluginId,
							error.authType,
							rethrownMessage,
							{
								connectUrl: error.connectUrl,
								tenantId: error.tenantId,
								reason: error.reason,
							},
						);
					}
				},
				syncInbox: async () => {
					const inner = tree.getProfile as (args?: unknown) => Promise<unknown>;
					return inner();
				},
			},
			hooks,
			ctx: {},
			tree,
			pluginId: 'gmail',
			errorHandlers: {},
			currentPath: [],
			keyBuilder: async (ctx: Ctx) => {
				ctx._refreshAuth = async () => {
					throw new AuthMissingError(
						'gmail',
						'oauth_2',
						'Refresh token revoked',
						{
							connectUrl: null,
							tenantId: 'tenant-1',
							reason: 'revoked',
						},
					);
				};
				return 'stale-token';
			},
			hubConfig,
			plugin: gmailPlugin,
			kek,
			allPlugins: [gmailPlugin],
			database: {} as never,
			tenantId: 'tenant-1',
			connectLinks: opts.connectLinks,
		});
		return tree.syncInbox as (args?: unknown) => Promise<unknown>;
	}

	const unverifiedReports = () =>
		reportStatus.mock.calls.filter(
			([input]) => (input as { verified?: boolean }).verified === false,
		).length;

	beforeEach(() => {
		hubSession.mockClear();
		reportStatus.mockClear();
		recordConnect.mockClear();
	});

	describe.each([
		['without hooks', false],
		['with hooks', true],
	])('%s', (_label, withHooks) => {
		it('mints one connect link and records one connect request', async () => {
			const boundFn = createBoundCaller({ withHooks });

			const err = await boundFn().catch((e: unknown) => e);
			expect(err).toBeInstanceOf(AuthMissingError);
			expect(err).toMatchObject({
				pluginId: 'gmail',
				connectUrl: mockHubConnectSession.connectUrl,
				tenantId: 'tenant-1',
				reason: 'revoked',
			});
			expect((err as Error).message).toBe(rethrownMessage);
			expect(hubSession).toHaveBeenCalledTimes(1);
			expect(unverifiedReports()).toBe(1);
			expect(recordConnect).toHaveBeenCalledTimes(1);
			expect(recordConnect).toHaveBeenCalledWith(
				expect.anything(),
				expect.objectContaining({
					plugin: 'gmail',
					connectUrl: mockHubConnectSession.connectUrl,
					tenantId: 'tenant-1',
				}),
			);
		});

		it('reports unverified once and records nothing when connect links are off', async () => {
			const boundFn = createBoundCaller({ withHooks, connectLinks: false });

			const err = await boundFn().catch((e: unknown) => e);
			expect(err).toBeInstanceOf(AuthMissingError);
			expect(err).toMatchObject({
				pluginId: 'gmail',
				connectUrl: null,
				tenantId: 'tenant-1',
				reason: 'revoked',
			});
			expect((err as Error).message).toBe(rethrownMessage);
			expect(hubSession).not.toHaveBeenCalled();
			expect(unverifiedReports()).toBe(1);
			expect(recordConnect).not.toHaveBeenCalled();
		});
	});
});
