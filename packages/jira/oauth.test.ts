import { AuthMissingError } from 'corsair/core';
import { jiraTarget, normalizeJiraSiteUrl, packJiraOAuthKey } from './client';
import { jira } from './index';

const hub = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'ck_prod_test',
	signingSecret: 'sec',
};

const inAnHour = () => String(Math.floor(Date.now() / 1000) + 3600);

function jsonResponse(body: unknown, status = 200) {
	return {
		ok: status >= 200 && status < 300,
		status,
		headers: { get: () => 'application/json' },
		json: async () => body,
		text: async () => JSON.stringify(body),
	} as unknown as Response;
}

/** Keys for a managed Jira account, with the site fields kept in memory. */
function managedKeys(site: {
	cloudId: string | null;
	cloudUrl: string | null;
}) {
	return {
		get_access_token: async () => 'managed-token',
		get_expires_at: async () => inAnHour(),
		get_refresh_token: async () => 'managed-refresh',
		get_cloud_id: async () => site.cloudId,
		get_cloud_url: async () => site.cloudUrl,
		set_cloud_id: jest.fn(async (value: string) => {
			site.cloudId = value;
		}),
		set_cloud_url: jest.fn(async (value: string) => {
			site.cloudUrl = value;
		}),
	};
}

function buildKey(
	keys: ReturnType<typeof managedKeys>,
	options: { cloudUrl?: string } = {},
) {
	const plugin = jira({ authType: 'managed', ...options });
	type Ctx = Parameters<NonNullable<typeof plugin.keyBuilder>>[0];
	const ctx = {
		authType: 'managed',
		options: plugin.options,
		tenantId: 'tenant-1',
		keys,
		hub,
	} as unknown as Ctx;
	return { ctx, key: plugin.keyBuilder?.(ctx, 'endpoint') };
}

describe('jiraTarget', () => {
	it('sends an API token to the site with Basic auth', () => {
		expect(
			jiraTarget('me@example.com:api-token', 'https://acme.atlassian.net/'),
		).toEqual({
			siteBase: 'https://acme.atlassian.net',
			authorization: `Basic ${Buffer.from('me@example.com:api-token').toString('base64')}`,
		});
	});

	it('sends an OAuth token to the Atlassian gateway for its site with Bearer auth', () => {
		expect(
			jiraTarget(packJiraOAuthKey('cloud-1', 'oauth-token'), 'ignored'),
		).toEqual({
			siteBase: 'https://api.atlassian.com/ex/jira/cloud-1',
			authorization: 'Bearer oauth-token',
		});
	});
});

describe('jira oauthConfig', () => {
	it('asks for the granular scopes the agile API needs next to the classic ones', () => {
		const scopes = jira().oauthConfig?.scopes ?? [];
		// /rest/agile/1.0 answers 401 "scope does not match" to classic scopes alone.
		expect(scopes).toEqual(
			expect.arrayContaining([
				'read:jira-work',
				'write:jira-work',
				'read:board-scope:jira-software',
				'read:project:jira',
				'read:sprint:jira-software',
				'write:sprint:jira-software',
				'offline_access',
			]),
		);
	});
});

describe('jira keyBuilder for a managed connection', () => {
	const realFetch = global.fetch;
	afterEach(() => {
		global.fetch = realFetch;
	});

	it('finds the site once, keeps it with the account and packs the key', async () => {
		const urls: string[] = [];
		global.fetch = (async (url: string) => {
			urls.push(String(url));
			return jsonResponse([
				{
					id: 'confluence-site',
					url: 'https://wiki.atlassian.net',
					scopes: ['read:page:confluence'],
				},
				{
					id: 'cloud-1',
					url: 'https://acme.atlassian.net',
					scopes: ['read:jira-work', 'write:jira-work'],
				},
			]);
		}) as typeof fetch;
		const keys = managedKeys({ cloudId: null, cloudUrl: null });

		await expect(buildKey(keys).key).resolves.toBe(
			packJiraOAuthKey('cloud-1', 'managed-token'),
		);
		expect(urls).toEqual([
			'https://api.atlassian.com/oauth/token/accessible-resources',
		]);
		expect(keys.set_cloud_id).toHaveBeenCalledWith('cloud-1');
		expect(keys.set_cloud_url).toHaveBeenCalledWith(
			'https://acme.atlassian.net',
		);
	});

	it('uses the stored site without asking Atlassian again', async () => {
		const fetchSpy = jest.fn();
		global.fetch = fetchSpy as unknown as typeof fetch;
		const keys = managedKeys({
			cloudId: 'cloud-1',
			cloudUrl: 'https://acme.atlassian.net',
		});

		await expect(buildKey(keys).key).resolves.toBe(
			packJiraOAuthKey('cloud-1', 'managed-token'),
		);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('packs the token the 401 retry gets back', async () => {
		global.fetch = (async () =>
			jsonResponse({
				access_token: 'rotated',
				expires_in: 3600,
			})) as unknown as typeof fetch;
		const keys = {
			...managedKeys({
				cloudId: 'cloud-1',
				cloudUrl: 'https://acme.atlassian.net',
			}),
			set_access_token: async () => undefined,
			set_expires_at: async () => undefined,
			set_refresh_token: async () => undefined,
			set_scope: async () => undefined,
		};
		const { ctx, key } = buildKey(keys);
		await key;

		const retry = (ctx as unknown as { _refreshAuth: () => Promise<string> })
			._refreshAuth;
		await expect(retry()).resolves.toBe(packJiraOAuthKey('cloud-1', 'rotated'));
	});

	function refreshableKeys(site: {
		cloudId: string | null;
		cloudUrl: string | null;
	}) {
		return {
			...managedKeys(site),
			set_access_token: async () => undefined,
			set_expires_at: async () => undefined,
			set_refresh_token: async () => undefined,
			set_scope: async () => undefined,
		};
	}

	const jiraSite = {
		id: 'cloud-1',
		url: 'https://acme.atlassian.net',
		scopes: ['read:jira-work'],
	};

	it('refreshes once when Atlassian refuses the token during site lookup', async () => {
		const tokensSeen: string[] = [];
		global.fetch = (async (url: string, init?: RequestInit) => {
			if (String(url).includes('accessible-resources')) {
				const auth = String(
					(init?.headers as Record<string, string>)?.Authorization,
				);
				tokensSeen.push(auth);
				return auth === 'Bearer managed-token'
					? jsonResponse({ message: 'Unauthorized' }, 401)
					: jsonResponse([jiraSite]);
			}
			return jsonResponse({ access_token: 'rotated', expires_in: 3600 });
		}) as unknown as typeof fetch;
		const keys = refreshableKeys({ cloudId: null, cloudUrl: null });

		await expect(buildKey(keys).key).resolves.toBe(
			packJiraOAuthKey('cloud-1', 'rotated'),
		);
		expect(tokensSeen).toEqual(['Bearer managed-token', 'Bearer rotated']);
	});

	it('asks for a reconnect when Atlassian refuses the refreshed token too', async () => {
		global.fetch = (async (url: string) =>
			String(url).includes('accessible-resources')
				? jsonResponse({ message: 'Unauthorized' }, 401)
				: jsonResponse({
						access_token: 'rotated',
						expires_in: 3600,
					})) as unknown as typeof fetch;
		const keys = refreshableKeys({ cloudId: null, cloudUrl: null });

		await expect(buildKey(keys).key).rejects.toBeInstanceOf(AuthMissingError);
		expect(keys.set_cloud_id).not.toHaveBeenCalled();
	});

	it('treats a configured URL with spaces or a trailing slash as the stored site', async () => {
		const fetchSpy = jest.fn();
		global.fetch = fetchSpy as unknown as typeof fetch;
		const keys = managedKeys({
			cloudId: 'cloud-1',
			cloudUrl: 'https://acme.atlassian.net',
		});

		await expect(
			buildKey(keys, { cloudUrl: ' https://acme.atlassian.net/ ' }).key,
		).resolves.toBe(packJiraOAuthKey('cloud-1', 'managed-token'));
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('keeps the chosen site when a site write fails partway', async () => {
		const oldSite = {
			id: 'old-id',
			url: 'https://old.atlassian.net',
			scopes: ['read:jira-work'],
		};
		const newSite = {
			id: 'new-id',
			url: 'https://new.atlassian.net',
			scopes: ['read:jira-work'],
		};
		// Atlassian lists the new site first, so "first site" would be wrong.
		global.fetch = (async () =>
			jsonResponse([newSite, oldSite])) as unknown as typeof fetch;
		const site = { cloudId: 'old-id', cloudUrl: 'https://old.atlassian.net' };
		const keys = managedKeys(site);
		keys.set_cloud_url.mockImplementation(async (value: string) => {
			if (value === 'https://new.atlassian.net')
				throw new Error('write failed');
			site.cloudUrl = value;
		});

		await expect(
			buildKey(keys, { cloudUrl: 'https://new.atlassian.net' }).key,
		).rejects.toThrow('write failed');
		// The id is cleared, the chosen URL stays.
		expect(site).toEqual({
			cloudId: '',
			cloudUrl: 'https://old.atlassian.net',
		});

		// Without a configured site, the next call looks again and finds the stored one.
		await expect(buildKey(keys).key).resolves.toBe(
			packJiraOAuthKey('old-id', 'managed-token'),
		);
		expect(site).toEqual({
			cloudId: 'old-id',
			cloudUrl: 'https://old.atlassian.net',
		});
	});

	it('looks the site up once for concurrent calls on one account', async () => {
		let lookups = 0;
		global.fetch = (async () => {
			lookups += 1;
			await new Promise((resolve) => setTimeout(resolve, 10));
			return jsonResponse([jiraSite]);
		}) as unknown as typeof fetch;
		const flights = new Map<string, Promise<unknown>>();
		const keys = {
			...managedKeys({ cloudId: null, cloudUrl: null }),
			single_flight: <R>(name: string, run: () => Promise<R>): Promise<R> => {
				const existing = flights.get(name) as Promise<R> | undefined;
				if (existing) return existing;
				const pending = run().finally(() => flights.delete(name));
				flights.set(name, pending);
				return pending;
			},
		};

		const keysOut = await Promise.all([buildKey(keys).key, buildKey(keys).key]);
		expect(keysOut).toEqual([
			packJiraOAuthKey('cloud-1', 'managed-token'),
			packJiraOAuthKey('cloud-1', 'managed-token'),
		]);
		expect(lookups).toBe(1);
	});
});

describe('normalizeJiraSiteUrl', () => {
	it('drops surrounding spaces and any number of trailing slashes', () => {
		expect(normalizeJiraSiteUrl(' https://acme.atlassian.net/// ')).toBe(
			'https://acme.atlassian.net',
		);
		expect(normalizeJiraSiteUrl(`https://a${'/'.repeat(50_000)}`)).toBe(
			'https://a',
		);
	});
});
