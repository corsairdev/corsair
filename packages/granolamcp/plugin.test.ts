import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { GranolaMcpToolNames } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { granolaMcpEndpointMeta, granolamcp } from './index';
import { safeEventPayload } from './safe-event';

const getOAuthAccessToken = jest.fn();
const resolveManagedAccessToken = jest.fn();

jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core') as Record<string, unknown>;
	return {
		...actual,
		getOAuthAccessToken: (...args: unknown[]) => getOAuthAccessToken(...args),
	};
});

jest.mock('corsair/hub', () => ({
	resolveManagedAccessToken: (...args: unknown[]) =>
		resolveManagedAccessToken(...args),
}));

function collectEndpointPaths(
	nested: Record<string, unknown>,
	prefix = '',
): string[] {
	return Object.entries(nested).flatMap(([key, value]) => {
		const path = prefix ? `${prefix}.${key}` : key;
		return typeof value === 'function'
			? [path]
			: collectEndpointPaths(value as Record<string, unknown>, path);
	});
}

type KeyBuilder = NonNullable<ReturnType<typeof granolamcp>['keyBuilder']>;

describe('granolamcp plugin registry', () => {
	const plugin = granolamcp();
	const endpointPaths = collectEndpointPaths(
		plugin.endpoints as unknown as Record<string, unknown>,
	);

	it('registers 20 operations, one per Granola MCP tool', () => {
		expect(endpointPaths).toHaveLength(20);
		expect(new Set(Object.values(GranolaMcpToolNames)).size).toBe(20);
		expect(Object.keys(GranolaMcpToolNames).sort()).toEqual(
			[...endpointPaths].sort(),
		);
	});

	it('includes the four operations listed on the Corsair OSS page', () => {
		expect(GranolaMcpToolNames['meetings.getTranscript']).toBe(
			'get_meeting_transcript',
		);
		expect(GranolaMcpToolNames['meetings.get']).toBe('get_meetings');
		expect(GranolaMcpToolNames['meetings.list']).toBe('list_meetings');
		expect(GranolaMcpToolNames['meetings.query']).toBe(
			'query_granola_meetings',
		);
	});

	it('leaves out sign_out and give_feedback', () => {
		const tools = Object.values(GranolaMcpToolNames) as string[];
		expect(tools).not.toContain('sign_out');
		expect(tools).not.toContain('give_feedback');
	});

	it('aligns endpointMeta and endpointSchemas with the endpoint map', () => {
		expect(
			Object.keys(plugin.endpointMeta as Record<string, unknown>).sort(),
		).toEqual([...endpointPaths].sort());
		expect(
			Object.keys(plugin.endpointSchemas as Record<string, unknown>).sort(),
		).toEqual([...endpointPaths].sort());
	});

	it("follows Granola's annotations for risk levels", () => {
		const meta = plugin.endpointMeta as Record<string, { riskLevel: string }>;
		const byRisk = (risk: string) =>
			Object.entries(meta)
				.filter(([, m]) => m.riskLevel === risk)
				.map(([path]) => path)
				.sort();
		expect(byRisk('write')).toEqual([
			'folders.create',
			'meetings.createFromTranscript',
			'meetings.generateSummary',
		]);
		expect(byRisk('destructive')).toEqual([
			'folders.addNote',
			'folders.removeNote',
			'folders.update',
			'meetings.updatePrivateNotes',
			'meetings.updateSummary',
			'meetings.updateTitle',
		]);
		expect(byRisk('read')).toHaveLength(11);
	});

	it('has no webhooks and no local entities', () => {
		expect(plugin.webhooks).toEqual({});
		expect(plugin.schema?.entities).toEqual({});
	});
});

describe('granolamcp OAuth', () => {
	it('defaults to oauth_2 and offers managed', () => {
		const plugin = granolamcp();
		expect(plugin.options?.authType).toBe('oauth_2');
		expect(
			Object.keys(plugin.authConfig as Record<string, unknown>).sort(),
		).toEqual(['managed', 'oauth_2']);
		expect(granolamcp({ authType: 'managed' }).options?.authType).toBe(
			'managed',
		);
	});

	it("declares Granola's MCP authorization server with PKCE and a registered redirect", () => {
		expect(granolamcp().oauthConfig).toEqual({
			providerName: 'Granola MCP',
			authUrl: 'https://mcp-auth.granola.ai/oauth2/authorize',
			tokenUrl: 'https://mcp-auth.granola.ai/oauth2/token',
			scopes: ['openid', 'offline_access'],
			pkce: true,
			requiresRegisteredRedirect: true,
			authParams: { resource: 'https://mcp.granola.ai/mcp' },
		});
	});
});

describe('granolamcp keyBuilder', () => {
	beforeEach(() => {
		getOAuthAccessToken.mockReset();
		resolveManagedAccessToken.mockReset();
	});

	const build = (
		plugin: ReturnType<typeof granolamcp>,
		authType: string,
		source: 'endpoint' | 'webhook' = 'endpoint',
		tenantId = 'default',
		hasExplicitAccount = false,
	) =>
		(plugin.keyBuilder as KeyBuilder)(
			{ authType, keys: {}, tenantId, hasExplicitAccount } as never,
			source,
		);

	it('uses an explicit key option first', async () => {
		await expect(
			build(granolamcp({ key: 'static-token' }), 'oauth_2'),
		).resolves.toBe('static-token');
		expect(getOAuthAccessToken).not.toHaveBeenCalled();
	});

	it.each([
		['default', true],
		['another-tenant', false],
	] as const)(
		'uses scoped credentials for tenant %s, explicit account %s',
		async (tenant, explicit) => {
			getOAuthAccessToken.mockResolvedValueOnce('scoped-token');
			await expect(
				build(
					granolamcp({ key: 'default-token' }),
					'oauth_2',
					'endpoint',
					tenant,
					explicit,
				),
			).resolves.toBe('scoped-token');
		},
	);

	it('gets an oauth_2 token from core, which refreshes it at the Granola token URL', async () => {
		getOAuthAccessToken.mockResolvedValueOnce('access-token');
		await expect(build(granolamcp(), 'oauth_2')).resolves.toBe('access-token');
		expect(getOAuthAccessToken).toHaveBeenCalledWith(expect.anything(), {
			plugin: 'granolamcp',
			tokenUrl: 'https://mcp-auth.granola.ai/oauth2/token',
		});
	});

	it('resolves a managed token through Hub', async () => {
		resolveManagedAccessToken.mockResolvedValueOnce('managed-token');
		await expect(
			build(granolamcp({ authType: 'managed' }), 'managed'),
		).resolves.toBe('managed-token');
		expect(resolveManagedAccessToken).toHaveBeenCalledWith(
			expect.anything(),
			'granolamcp',
		);
	});

	it('throws AuthMissingError for a webhook source (the plugin has no webhooks)', async () => {
		await expect(
			build(granolamcp(), 'oauth_2', 'webhook'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});

describe('granolamcp error handlers', () => {
	const apiError = (status: number) =>
		new ApiError(
			{ method: 'POST', url: '/mcp' },
			{
				url: 'https://mcp.granola.ai/mcp',
				ok: false,
				status,
				statusText: '',
				body: {},
			},
			`status ${status}`,
		);

	it('routes a 429 to RATE_LIMIT_ERROR without retrying again', async () => {
		expect(errorHandlers.RATE_LIMIT_ERROR.match(apiError(429))).toBe(true);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(apiError(500))).toBe(false);
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('routes a 401 to AUTH_ERROR', () => {
		expect(errorHandlers.AUTH_ERROR.match(apiError(401))).toBe(true);
		expect(errorHandlers.AUTH_ERROR.match(apiError(404))).toBe(false);
	});
});

describe('safeEventPayload', () => {
	it('keeps only numeric limit and offset', () => {
		expect(
			safeEventPayload({
				limit: 5,
				offset: 10,
				query: 'pricing',
				meeting_id: 'not_abc',
				cursor: 'c1',
			}),
		).toEqual({ limit: 5, offset: 10 });
		expect(safeEventPayload({ limit: Number.NaN, offset: '3' })).toEqual({});
	});
});

describe('deprecated Granola tools', () => {
	it('steer agents from meetings.list and meetings.query to meetings.search', () => {
		const meta = granolaMcpEndpointMeta;
		expect(meta['meetings.list'].description).toMatch(
			/^Deprecated by Granola: use meetings\.search/,
		);
		expect(meta['meetings.query'].description).toMatch(
			/^Deprecated by Granola: use meetings\.search .* meetings\.get/,
		);
		expect(meta['meetings.search'].description).toContain(
			'Replaces the deprecated meetings.list',
		);
		expect(meta['meetings.search'].description).not.toMatch(/deprecated by/i);
	});
});
