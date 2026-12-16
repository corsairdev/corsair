import { slack } from '@corsair-dev/slack';
import { corsairCloud, createCorsair } from 'corsair';

describe('createCorsair with a ck_cloud_ key', () => {
	const originalCloudUrl = process.env.CORSAIR_CLOUD_URL;

	afterEach(() => {
		jest.restoreAllMocks();
		if (originalCloudUrl === undefined) {
			// biome-ignore lint/performance/noDelete: assigning undefined leaves the string "undefined"
			delete process.env.CORSAIR_CLOUD_URL;
		} else {
			process.env.CORSAIR_CLOUD_URL = originalCloudUrl;
		}
	});

	it('returns a cloud tenant wrapper that issues HTTP calls', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				new Response(JSON.stringify({ data: { ts: '1' } }), { status: 200 }),
			);

		const corsair = createCorsair({
			plugins: [slack()],
			multiTenancy: true,
			hub: {
				projectApiKey: 'ck_cloud_x',
				baseUrl: 'https://vm/p/api/corsair',
			},
		});

		const out = await corsair
			.withTenant('acme')
			.slack.api.messages.post({ channel: '#g', text: 'hi' });

		expect(out).toEqual({ ts: '1' });
		const [url, init] = (globalThis.fetch as jest.Mock).mock.calls[0];
		expect(url).toBe('https://vm/p/api/corsair/acme/slack/call/messages.post');
		expect((init.headers as Record<string, string>).authorization).toBe(
			'Bearer ck_cloud_x',
		);
	});

	it('returns a cloud single-tenant client when multiTenancy is not set', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				new Response(JSON.stringify({ data: { ts: '1' } }), { status: 200 }),
			);

		const corsair = createCorsair({
			plugins: [slack()],
			hub: {
				projectApiKey: 'ck_cloud_x',
				baseUrl: 'https://vm/p/api/corsair',
			},
		});

		const out = await corsair.slack.api.messages.post({
			channel: '#g',
			text: 'hi',
		});
		expect(out).toEqual({ ts: '1' });
	});

	it('builds a normal (non-cloud) client for a ck_cloud_ key with no resolvable base URL', () => {
		// This is the hosted runtime's own shape: it IS the cloud VM, so it holds
		// a ck_cloud_ key but never sets hub.baseUrl/CORSAIR_CLOUD_URL.
		expect(() =>
			createCorsair({
				plugins: [slack()],
				hub: {
					projectApiKey: 'ck_cloud_x',
					apiUrl: 'https://auth.corsair.dev',
				},
			}),
		).not.toThrow();
	});

	it('resolves base URL from CORSAIR_CLOUD_URL when hub.baseUrl is absent', async () => {
		process.env.CORSAIR_CLOUD_URL = 'https://env-vm/p/api/corsair';
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				new Response(JSON.stringify({ data: {} }), { status: 200 }),
			);
		try {
			const corsair = createCorsair({
				plugins: [slack()],
				hub: { projectApiKey: 'ck_cloud_x' },
			});
			await corsair.slack.api.messages.post({ channel: '#g' });
			const [url] = (globalThis.fetch as jest.Mock).mock.calls[0];
			expect(url).toBe(
				'https://env-vm/p/api/corsair/default/slack/call/messages.post',
			);
		} finally {
			// biome-ignore lint/performance/noDelete: assigning undefined leaves the string "undefined"
			delete process.env.CORSAIR_CLOUD_URL;
		}
	});

	it('single-tenant connectionStatus.get() defaults tenantId to "default", matching where calls route', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				new Response(JSON.stringify({ data: {} }), { status: 200 }),
			);

		const corsair = createCorsair({
			plugins: [slack()],
			hub: {
				projectApiKey: 'ck_cloud_x',
				baseUrl: 'https://vm/p/api/corsair',
			},
		});

		await corsair.manage.connectionStatus.get();
		const [url] = (globalThis.fetch as jest.Mock).mock.calls[0];
		expect(url).toContain('tenantId=default');
	});

	it('accepts an https base URL', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				new Response(JSON.stringify({ data: {} }), { status: 200 }),
			);

		const corsair = createCorsair({
			plugins: [slack()],
			hub: {
				projectApiKey: 'ck_cloud_x',
				baseUrl: 'https://x.corsair.cloud/p/api/corsair',
			},
		});

		await expect(
			corsair.slack.api.messages.post({ channel: '#g', text: 'hi' }),
		).resolves.toBeDefined();
	});

	it('rejects a non-loopback http base URL', () => {
		expect(() =>
			createCorsair({
				plugins: [slack()],
				hub: {
					projectApiKey: 'ck_cloud_x',
					baseUrl: 'http://evil.example',
				},
			}),
		).toThrow(/https/);
	});

	it('allows a loopback http base URL (mock-runtime tests)', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				new Response(JSON.stringify({ data: {} }), { status: 200 }),
			);

		const corsair = createCorsair({
			plugins: [slack()],
			hub: {
				projectApiKey: 'ck_cloud_x',
				baseUrl: 'http://127.0.0.1:1234',
			},
		});

		await expect(
			corsair.slack.api.messages.post({ channel: '#g', text: 'hi' }),
		).resolves.toBeDefined();
	});

	it('withTenant passes the bound account on call and db requests', async () => {
		const fetchMock = jest.fn(
			async () => new Response(JSON.stringify({ data: [] }), { status: 200 }),
		);
		const corsair = createCorsair({
			plugins: [slack()],
			multiTenancy: true,
			hub: {
				projectApiKey: 'ck_cloud_x',
				baseUrl: 'https://vm/p/api/corsair',
			},
		});
		const prev = global.fetch;
		global.fetch = fetchMock as unknown as typeof fetch;
		try {
			const t = corsair.withTenant('acme', { accounts: { slack: 'a@x.com' } });
			await t.slack.api.messages.post({ channel: '#g', text: 'hi' });
			await t.slack.db.messages.list();
			await corsair
				.withTenant('acme')
				.slack.api.messages.post({ channel: '#g', text: 'hi' });
		} finally {
			global.fetch = prev;
		}
		const bodies = fetchMock.mock.calls.map(
			(c: unknown[]) =>
				JSON.parse(String((c[1] as RequestInit).body)) as Record<
					string,
					unknown
				>,
		);
		expect(bodies[0]).toMatchObject({ account: 'a@x.com' });
		expect(bodies[1]).toMatchObject({ account: 'a@x.com' });
		expect(bodies[2]).not.toHaveProperty('account');
		await expect(
			corsair.withTenant('acme').slack.accounts.list(),
		).rejects.toThrow(/not supported in cloud mode/);
	});

	it('multi-tenant connectionStatus.get() throws without a tenantId', () => {
		const corsair = createCorsair({
			plugins: [slack()],
			multiTenancy: true,
			hub: {
				projectApiKey: 'ck_cloud_x',
				baseUrl: 'https://vm/p/api/corsair',
			},
		});

		expect(() => corsair.manage.connectionStatus.get()).toThrow(/tenantId/);
	});

	it('multi-tenant connectionStatus.get() works with an explicit tenantId', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				new Response(JSON.stringify({ data: {} }), { status: 200 }),
			);

		const corsair = createCorsair({
			plugins: [slack()],
			multiTenancy: true,
			hub: {
				projectApiKey: 'ck_cloud_x',
				baseUrl: 'https://vm/p/api/corsair',
			},
		});

		await corsair.manage.connectionStatus.get({ tenantId: 'acme' });
		const [url] = (globalThis.fetch as jest.Mock).mock.calls[0];
		expect(url).toContain('tenantId=acme');
	});

	it('manage.accounts.update posts to the instance in cloud mode', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(JSON.stringify({ ok: true, account: { id: 'a' } }), {
				status: 200,
			}),
		);
		const corsair = createCorsair({
			plugins: [slack()],
			multiTenancy: true,
			hub: {
				projectApiKey: 'ck_cloud_x',
				baseUrl: 'https://vm/p/api/corsair',
			},
		});
		await corsair.manage.accounts.update({
			tenantId: 'acme',
			plugin: 'slack',
			account: 'a',
			name: 'work',
		});
		const [url, init] = (globalThis.fetch as jest.Mock).mock.calls[0];
		expect(url).toBe('https://vm/p/api/corsair/accounts/update');
		expect(JSON.parse(String((init as RequestInit).body))).toEqual({
			tenantId: 'acme',
			plugin: 'slack',
			account: 'a',
			name: 'work',
		});
	});

	it('throws a deferred error for keys and permissions in cloud mode', () => {
		const corsair = createCorsair({
			plugins: [slack()],
			hub: {
				projectApiKey: 'ck_cloud_x',
				baseUrl: 'https://vm/p/api/corsair',
			},
		});

		expect(() => corsair.keys).toThrow(/cloud mode/);
		expect(() => corsair.permissions).toThrow(/cloud mode/);
	});
});

describe('corsairCloud', () => {
	afterEach(() => jest.restoreAllMocks());

	// Resolve response reused by the tests that route a call through an instance.
	const instanceResolve = (instanceKey: string, url: string) =>
		new Response(JSON.stringify({ instances: [{ instanceKey, url }] }), {
			status: 200,
		});

	it('routes a call over HTTP with no plugin list, multi-tenant by default', async () => {
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (url) => {
			if (String(url) === 'https://vm/p/instances') {
				return instanceResolve('users', 'https://vm/users');
			}
			return new Response(JSON.stringify({ data: { ok: true } }), {
				status: 200,
			});
		});

		const corsair = corsairCloud({
			apiKey: 'ck_cloud_x',
			url: 'https://vm/p/api/corsair',
		});

		const out = await corsair
			.withInstance('users')
			.withTenant('acme')
			.notion.api.pages.searchPage({});

		expect(out).toEqual({ ok: true });
		const [url, init] = (globalThis.fetch as jest.Mock).mock.calls[1];
		expect(url).toBe('https://vm/users/acme/notion/call/pages.searchPage');
		expect((init.headers as Record<string, string>).authorization).toBe(
			'Bearer ck_cloud_x',
		);
	});

	it('withInstance().withTenant() passes the bound account on a call', async () => {
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (url) => {
			if (String(url) === 'https://vm/p/instances') {
				return instanceResolve('users', 'https://vm/users');
			}
			return new Response(JSON.stringify({ data: {} }), { status: 200 });
		});
		const corsair = corsairCloud({
			apiKey: 'ck_cloud_x',
			url: 'https://vm/p/api/corsair',
		});

		await corsair
			.withInstance('users')
			.withTenant('acme', { accounts: { gmail: 'b@x.com' } })
			.gmail.api.messages.list({});

		const [, init] = (globalThis.fetch as jest.Mock).mock.calls[1];
		expect(JSON.parse(init.body)).toMatchObject({ account: 'b@x.com' });
	});

	it('accepts any plugin id dynamically (the VM is the authority)', async () => {
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (url) => {
			if (String(url) === 'https://vm/p/instances') {
				return instanceResolve('users', 'https://vm/users');
			}
			return new Response(JSON.stringify({ data: {} }), { status: 200 });
		});
		const corsair = corsairCloud({
			apiKey: 'ck_cloud_x',
			url: 'https://vm/p/api/corsair',
		});
		// A plugin no client-side list would know still resolves to an HTTP call.
		await expect(
			corsair
				.withInstance('users')
				.withTenant('acme')
				.anyplugin.api.some.op({}),
		).resolves.toBeDefined();
	});

	it('refuses connectLinks: false on a cloud client instead of dropping it', () => {
		const corsair = corsairCloud({
			apiKey: 'ck_cloud_x',
			url: 'https://vm/p/api/corsair',
		});
		expect(() =>
			corsair.withInstance('users').withTenant('acme', { connectLinks: false }),
		).toThrow(/connectLinks applies to local clients/);
		expect(() =>
			corsair.withInstance('users').withTenant('acme', { connectLinks: true }),
		).not.toThrow();
	});

	it('resolves the api.corsair.cloud URL from a ck_cloud_<slug>.<secret> key', async () => {
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (url) => {
			if (String(url) === 'https://api.corsair.cloud/envh/instances') {
				return instanceResolve(
					'users',
					'https://api.corsair.cloud/envh/i/users',
				);
			}
			return new Response(JSON.stringify({ data: { ok: true } }), {
				status: 200,
			});
		});
		const corsair = corsairCloud({ apiKey: 'ck_cloud_envh.secret123' });
		await corsair
			.withInstance('users')
			.withTenant('acme')
			.notion.api.pages.searchPage({});
		const [url] = (globalThis.fetch as jest.Mock).mock.calls[1];
		expect(url).toBe(
			'https://api.corsair.cloud/envh/i/users/acme/notion/call/pages.searchPage',
		);
	});

	it('requires apiKey, a resolvable key or explicit url, and rejects non-loopback http', () => {
		expect(() => corsairCloud({ apiKey: '' })).toThrow(/apiKey/);
		// A key with no slug+secret and no url can't resolve a base URL.
		expect(() => corsairCloud({ apiKey: 'ck_cloud_x' })).toThrow(
			/resolve|url/i,
		);
		// An older slug-less key (base64url secret, no '.') can't resolve either —
		// it falls through to the same error rather than a wrong URL.
		expect(() => corsairCloud({ apiKey: 'ck_cloud_abc_def123' })).toThrow(
			/resolve|url/i,
		);
		// An explicit http override is still rejected (bearer token in cleartext).
		expect(() =>
			corsairCloud({ apiKey: 'ck_cloud_x', url: 'http://evil.example' }),
		).toThrow(/https/);
	});

	it('withInstance resolves the instance URL from the project key, then routes the op', async () => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (url) => {
				if (String(url) === 'https://vm/p/instances') {
					return new Response(
						JSON.stringify({
							instances: [{ instanceKey: 'users', url: 'https://vm/users' }],
						}),
						{ status: 200 },
					);
				}
				return new Response(JSON.stringify({ data: { ok: true } }), {
					status: 200,
				});
			});

		const corsair = corsairCloud({
			apiKey: 'ck_cloud_x',
			url: 'https://vm/p/api/corsair',
		});

		const out = await corsair
			.withInstance('users')
			.withTenant('acme')
			.notion.api.pages.searchPage({});

		expect(out).toEqual({ ok: true });
		const calls = (fetchMock as unknown as jest.Mock).mock.calls;
		const [resolveUrl, resolveInit] = calls[0];
		expect(resolveUrl).toBe('https://vm/p/instances');
		expect((resolveInit as RequestInit).headers).toMatchObject({
			authorization: 'Bearer ck_cloud_x',
		});
		const [invokeUrl] = calls[1];
		expect(invokeUrl).toBe(
			'https://vm/users/acme/notion/call/pages.searchPage',
		);
	});

	it('resolves /instances at the project root even when the url has a trailing slash', async () => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (url) => {
				if (String(url) === 'https://vm/p/instances') {
					return instanceResolve('users', 'https://vm/users');
				}
				return new Response(JSON.stringify({ data: {} }), { status: 200 });
			});

		const corsair = corsairCloud({
			apiKey: 'ck_cloud_x',
			// Trailing slash after /api/corsair — must still strip to the project root.
			url: 'https://vm/p/api/corsair/',
		});

		await corsair.withInstance('users').withTenant('acme').notion.api.x({});
		const [resolveUrl] = (fetchMock as unknown as jest.Mock).mock.calls[0];
		expect(resolveUrl).toBe('https://vm/p/instances');
	});

	it('withInstance rejects for a name absent from the resolved instance map', async () => {
		// A fresh Response per call: a miss re-resolves, and a body can only be
		// read once.
		jest.spyOn(globalThis, 'fetch').mockImplementation(
			async () =>
				new Response(
					JSON.stringify({
						instances: [{ instanceKey: 'users', url: 'https://vm/users' }],
					}),
					{ status: 200 },
				),
		);

		const corsair = corsairCloud({
			apiKey: 'ck_cloud_x',
			url: 'https://vm/p/api/corsair',
		});

		await expect(
			corsair
				.withInstance('nope')
				.withTenant('acme')
				.notion.api.pages.searchPage({}),
		).rejects.toThrow(/no such instance/);
	});

	it('caches the instance resolve across multiple withInstance calls', async () => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (url) => {
				if (String(url) === 'https://vm/p/instances') {
					return new Response(
						JSON.stringify({
							instances: [
								{ instanceKey: 'users', url: 'https://vm/users' },
								{ instanceKey: 'feed', url: 'https://vm/feed' },
							],
						}),
						{ status: 200 },
					);
				}
				return new Response(JSON.stringify({ data: {} }), { status: 200 });
			});

		const corsair = corsairCloud({
			apiKey: 'ck_cloud_x',
			url: 'https://vm/p/api/corsair',
		});

		await Promise.all([
			corsair
				.withInstance('users')
				.withTenant('a')
				.notion.api.pages.searchPage({}),
			corsair
				.withInstance('feed')
				.withTenant('a')
				.notion.api.pages.searchPage({}),
		]);

		const resolveCalls = fetchMock.mock.calls.filter(
			([url]) => String(url) === 'https://vm/p/instances',
		);
		expect(resolveCalls).toHaveLength(1);
	});

	it('re-resolves once for a key the cached map does not hold', async () => {
		// An instance created after the first resolve must not stay unreachable
		// for the process's life.
		let deployed = ['users'];
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (url) => {
				if (String(url) === 'https://vm/p/instances') {
					return new Response(
						JSON.stringify({
							instances: deployed.map((k) => ({
								instanceKey: k,
								url: `https://vm/${k}`,
							})),
						}),
						{ status: 200 },
					);
				}
				return new Response(JSON.stringify({ data: {} }), { status: 200 });
			});

		const corsair = corsairCloud({
			apiKey: 'ck_cloud_x',
			url: 'https://vm/p/api/corsair',
		});
		await corsair
			.withInstance('users')
			.withTenant('a')
			.notion.api.pages.searchPage({});

		deployed = ['users', 'billing'];
		await corsair
			.withInstance('billing')
			.withTenant('a')
			.notion.api.pages.searchPage({});
		expect(
			fetchMock.mock.calls.filter(([url]) =>
				String(url).startsWith('https://vm/billing'),
			),
		).not.toHaveLength(0);
	});

	it('shares one refresh across concurrent calls for a missing key', async () => {
		// Each caller finds the same stale map, so each would otherwise start its
		// own refresh and a burst would fetch once per caller.
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (url) => {
				if (String(url) === 'https://vm/p/instances') {
					return instanceResolve('users', 'https://vm/users');
				}
				return new Response(JSON.stringify({ data: {} }), { status: 200 });
			});

		const corsair = corsairCloud({
			apiKey: 'ck_cloud_x',
			url: 'https://vm/p/api/corsair',
		});
		await corsair
			.withInstance('users')
			.withTenant('a')
			.notion.api.pages.searchPage({});
		const resolves = () =>
			fetchMock.mock.calls.filter(
				([url]) => String(url) === 'https://vm/p/instances',
			).length;
		const before = resolves();

		await Promise.all(
			Array.from({ length: 5 }, () =>
				corsair
					.withInstance('billing')
					.withTenant('a')
					.notion.api.pages.searchPage({})
					.catch(() => undefined),
			),
		);
		expect(resolves() - before).toBe(1);
	});

	it('scopes connectionStatus to the instance (routed to the instance URL)', async () => {
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (url) => {
			if (String(url) === 'https://vm/p/instances') {
				return instanceResolve('users', 'https://vm/users');
			}
			return new Response(JSON.stringify({ data: {} }), { status: 200 });
		});
		const corsair = corsairCloud({
			apiKey: 'ck_cloud_x',
			url: 'https://vm/p/api/corsair',
		});
		await corsair
			.withInstance('users')
			.connectionStatus.get({ tenantId: 'acme' });
		const [url] = (globalThis.fetch as jest.Mock).mock.calls[1];
		expect(url).toBe('https://vm/users/connection-status?tenantId=acme');
	});

	it('refuses management for a key that carries no project slug', () => {
		const corsair = corsairCloud({
			apiKey: 'ck_cloud_x',
			url: 'https://vm/p/api/corsair',
		});
		expect(() => corsair.manage.project.get()).toThrow(/managementUrl/);
		expect(() => corsair.withInstance('app').tenants.list()).toThrow(
			/managementUrl/,
		);
	});

	it('normalises a managementUrl override and ignores an empty one', async () => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(
				async () =>
					new Response(JSON.stringify({ object: 'project' }), { status: 200 }),
			);
		await corsairCloud({
			apiKey: 'ck_cloud_acme.secret',
			managementUrl: 'https://mgmt.test/v1/projects/acme/',
		}).manage.project.get();
		expect(String(fetchMock.mock.calls[0]![0])).toBe(
			'https://mgmt.test/v1/projects/acme/project',
		);

		// An empty override falls back to the URL the key's slug places.
		await corsairCloud({
			apiKey: 'ck_cloud_acme.secret',
			managementUrl: '   ',
		}).manage.project.get();
		expect(String(fetchMock.mock.calls[1]![0])).toBe(
			'https://api.corsair.cloud/v1/projects/acme/project',
		);
	});

	it('still routes per-op calls for a key that carries no project slug', async () => {
		const fetchMock = jest
			.fn()
			.mockResolvedValueOnce(
				new Response(
					JSON.stringify({
						instances: [{ instanceKey: 'app', url: 'https://vm/app' }],
					}),
					{ status: 200 },
				),
			)
			.mockResolvedValueOnce(
				new Response(JSON.stringify({ data: 'ok' }), { status: 200 }),
			);
		const corsair = corsairCloud({
			apiKey: 'ck_cloud_x',
			url: 'https://vm/p/api/corsair',
			fetch: fetchMock as unknown as typeof fetch,
		});
		await (
			corsair.withInstance('app').withTenant('acme') as any
		).slack.api.ok();
		expect(fetchMock.mock.calls[1][0]).toBe(
			'https://vm/app/acme/slack/call/ok',
		);
	});
});

// The project URL (`/<slug>/api/corsair`) now answers 404 "no route" for every
// path under it, so the two deprecated project-level members answer from an
// instance instead.
describe('corsairCloud().manage.tenants and .permissions', () => {
	afterEach(() => jest.restoreAllMocks());

	const NO_ROUTE = { code: 'not_found', hop: 'internal', message: 'no route' };

	function prodLike(instances: Array<[string, string]>) {
		const calls: Array<{ method: string; url: string; body?: unknown }> = [];
		let listed = 0;
		const fetchMock = jest.fn(async (url: string, init: RequestInit) => {
			const u = String(url);
			calls.push({
				method: init.method ?? 'GET',
				url: u,
				body: init.body ? JSON.parse(String(init.body)) : undefined,
			});
			if (u === 'https://vm/p/instances') {
				listed++;
				return new Response(
					JSON.stringify({
						instances: instances.map(([instanceKey, url]) => ({
							instanceKey,
							url,
						})),
					}),
					{ status: 200 },
				);
			}
			if (u.startsWith('https://vm/p/api/corsair')) {
				return new Response(JSON.stringify(NO_ROUTE), { status: 404 });
			}
			if (u.endsWith('/tenants') && init.method === 'GET') {
				return new Response(
					JSON.stringify([{ id: 'acme', connectedPlugins: [] }]),
					{
						status: 200,
					},
				);
			}
			return new Response(JSON.stringify({ id: 'x' }), { status: 200 });
		});
		const corsair = corsairCloud({
			apiKey: 'ck_cloud_p.secret',
			url: 'https://vm/p/api/corsair',
			fetch: fetchMock as unknown as typeof fetch,
		});
		return { corsair, calls, listings: () => listed };
	}

	it('routes to the only instance when the project has one', async () => {
		const { corsair, calls } = prodLike([['main', 'https://vm/main']]);

		const tenants = await corsair.manage.tenants.list();
		await corsair.manage.tenants.create({ id: 'beta' });
		await corsair.manage.tenants.get('a/b');
		await corsair.manage.permissions.get({ id: 'perm_1' });
		await corsair.manage.permissions.get({ token: 'tok_1' });

		expect(tenants).toEqual([{ id: 'acme', connectedPlugins: [] }]);
		expect(calls.map((c) => `${c.method} ${c.url}`)).toEqual([
			'GET https://vm/p/instances',
			'GET https://vm/main/tenants',
			'POST https://vm/main/tenants',
			'GET https://vm/main/tenants/a%2Fb',
			'GET https://vm/main/permissions/perm_1',
			'POST https://vm/main/permissions/lookup-by-token',
		]);
		expect(calls[2]!.body).toEqual({ id: 'beta' });
	});

	it('shares the listing with withInstance', async () => {
		const { corsair, listings } = prodLike([['main', 'https://vm/main']]);
		await corsair
			.withInstance('main')
			.connectionStatus.get({ tenantId: 'acme' });
		await corsair.manage.tenants.list();
		expect(listings()).toBe(1);
	});

	it('names withInstance and the instance keys when there are several', async () => {
		const { corsair, calls, listings } = prodLike([
			['billing', 'https://vm/billing'],
			['support', 'https://vm/support'],
		]);

		await expect(corsair.manage.tenants.list()).rejects.toThrow(
			'corsairCloud.manage.tenants: this project has 2 instances (billing, support), so there is no one place to answer. Tenants belong to an instance: use corsair.withInstance(key).tenants.',
		);
		await expect(
			corsair.manage.permissions.get({ id: 'perm_1' }),
		).rejects.toThrow(/corsair\.withInstance\(key\)\.permissions/);
		// Never sent to the project URL, which answers nothing.
		expect(
			calls.some((c) => c.url.startsWith('https://vm/p/api/corsair')),
		).toBe(false);
		// Like a missing withInstance key, each refusal lists once more first, in
		// case the project has dropped to one instance since: the first call
		// lists twice, the second once more.
		expect(listings()).toBe(3);
	});

	it('says so when the project has no instance', async () => {
		const { corsair } = prodLike([]);
		await expect(corsair.manage.tenants.list()).rejects.toThrow(
			/this project has no instances/,
		);
	});

	it('lets withInstance(key).permissions read a record on a chosen instance', async () => {
		const { corsair, calls } = prodLike([
			['billing', 'https://vm/billing'],
			['support', 'https://vm/support'],
		]);
		await corsair.withInstance('support').permissions.get({ id: 'perm_1' });
		expect(calls.at(-1)!.url).toBe('https://vm/support/permissions/perm_1');
	});
});
