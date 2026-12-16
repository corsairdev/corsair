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

import { createHubConnectSessionForPlugin } from '../hub/connect';
import { reportPluginConnectionStatusFromBinding } from '../hub/report-connection-status';

const hubSession = createHubConnectSessionForPlugin as jest.Mock;
const reportStatus = reportPluginConnectionStatusFromBinding as jest.Mock;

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
