import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { unleash } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	version: 1,
	projects: [{ name: 'Search', id: 'search', featureCount: 5 }],
};
const api = createCorsair({ plugins: [unleash({ key, instance: 'demo' })] })
	.unleash.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key, 'demo')).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'unleash');
			const plugin = unleash({ key: 'configured', instance: 'other' });
			const client = createCorsair({
				plugins: [plugin],
				multiTenancy: true,
				multiAccount: true,
				...(db
					? { database: db.db, kek: Buffer.alloc(32, 7).toString('base64') }
					: {}),
			});
			const wire = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(Response.json(fixture));
			const account = client.withTenant('default', {
				accounts: { unleash: 'unleash-account' },
				connectLinks: false,
			}).unleash;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.projects.list({ archived: false }),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.projects.list({ archived: false }),
				).rejects.toBeInstanceOf(AuthMissingError);
				expect(wire).not.toHaveBeenCalled();
				await account.keys.set_instance('demo');
				await expect(
					api.projects.list({ archived: false }),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
				expect(url.toString()).not.toContain(encodeURIComponent(key));
			}
		} finally {
			db?.cleanup();
		}
	},
);
it.each([undefined, { get_api_key: async () => '' }])(
	'fails closed on older SDKs and other tenants',
	async (keys) => {
		const build = unleash({ key, instance: 'demo' }).keyBuilder!;
		type Context = Parameters<typeof build>[0];
		const scope = { tenantId: 'default', keys };
		for (const ctx of [
			scope,
			{ ...scope, hasExplicitAccount: true },
			{ ...scope, hasExplicitAccount: false, tenantId: 'other' },
		]) {
			await expect(
				build(ctx as unknown as Context, 'endpoint'),
			).rejects.toBeInstanceOf(AuthMissingError);
		}
		await expect(
			build(
				{ ...scope, hasExplicitAccount: false } as unknown as Context,
				'endpoint',
			),
		).resolves.toBe(JSON.stringify({ token: key, instance: 'demo' }));
	},
);
it.each(['123', '!?%', 'secret+/?&'])(
	'keeps status and Retry-After without echoing the URL or location (%#)',
	async (secret) => {
		const api = createCorsair({
			plugins: [unleash({ key: secret, instance: 'demo' })],
		}).unleash.api;
		const echo =
			secret + ' ' + encodeURIComponent(secret) + ' 40.71281,-74.00602';
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ error: echo, message: echo, code: 'daily_limit_exceeded' },
					{ status: 429, headers: { 'Retry-After': '17' } },
				),
			);
		const error = await api.projects
			.list({ archived: false })
			.catch((e: unknown) => e);
		expect(error).toMatchObject({ status: 429, retryAfter: 17000 });
		for (const value of [
			secret,
			encodeURIComponent(secret),
			'40.71281',
			'-74.00602',
		])
			expect(String(error) + JSON.stringify(error)).not.toContain(value);
		expect(wire).toHaveBeenCalledTimes(1);
	},
);
it('preserves a documented reason alongside empty fields', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ key: '', note: '', error: 'invalid request' },
				{ status: 400 },
			),
		);
	await expect(api.projects.list({ archived: false })).rejects.toThrow(
		'Invalid request',
	);
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.projects.list({ archived: false })).rejects.toThrow(
			/response/,
		);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.projects.list({ archived: false })).rejects.toThrow(
		'connection failed',
	);
	const start = performance.now();
	await expect(api.projects.list({ archived: false })).rejects.toThrow(
		'Invalid request',
	);
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.environments.get({ name: '..' })).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects a 200 error envelope even alongside result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			...fixture,
			success: false,
			error: { code: 400, type: 'request_failed', info: key },
		}),
	);
	const error = await api.projects
		.list({ archived: false })
		.catch((e: unknown) => e);
	expect(String(error)).toContain('API response');
	expect(String(error)).not.toContain(key);
});
it('does not follow a redirect carrying account credentials', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 302,
			headers: { location: 'https://example.org' },
		}),
	);
	await expect(api.projects.list({ archived: false })).rejects.toMatchObject({
		status: 302,
	});
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const build = unleash({ key, instance: 'demo' }).keyBuilder!;
	type Context = Parameters<typeof build>[0];
	await expect(
		build(
			{
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: {
					get_api_key: async () => 'stored',
					get_instance: async () => 'storedvalue',
				},
			} as unknown as Context,
			'endpoint',
		),
	).resolves.toBe(JSON.stringify({ token: 'stored', instance: 'storedvalue' }));
	expect(wire).not.toHaveBeenCalled();
});

it('accepts an empty page and rejects an invalid item', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ features: [], total: 0 }))
		.mockResolvedValueOnce(Response.json({ features: [{}], total: 0 }));
	await expect(api.flags.search({})).resolves.toEqual({
		features: [],
		total: 0,
	});
	await expect(api.flags.search({})).rejects.toThrow(/response/);
	expect(wire).toHaveBeenCalledTimes(2);
});

it('routes a regional Cloud account without sending the token to other origins', async () => {
	const client = createCorsair({
		plugins: [unleash({ key, instance: 'us/example' })],
	});
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	await client.unleash.api.projects.list({});
	expect(String(wire.mock.calls[0]?.[0])).toBe(
		'https://us.app.unleash-hosted.com/example/api/admin/projects',
	);
	for (const instance of [
		'untrusted.example',
		'us/..',
		'demo@host',
		'us///host',
		'us/%2e%2e',
	])
		await expect(
			createCorsair({
				plugins: [unleash({ key, instance })],
			}).unleash.api.projects.list({}),
		).rejects.toThrow();
	expect(wire).toHaveBeenCalledTimes(1);
});

it('never mixes a partial account with options or accepts invalid routing data', async () => {
	const build = unleash({ key, instance: 'demo' }).keyBuilder!;
	type Ctx = Parameters<typeof build>[0];
	const local = { tenantId: 'default', hasExplicitAccount: false };
	for (const keys of [
		{ get_api_key: async () => key },
		{ get_instance: async () => 'saved' },
		{ get_api_key: async () => key, get_instance: async () => 'bad/../host' },
	])
		await expect(
			build({ ...local, keys } as unknown as Ctx, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
});

describe('rate limits on reads', () => {
	const read = () => api.projects.list({ archived: false });
	const throttled = (value?: string) =>
		new Response('too many requests', {
			status: 429,
			headers: value ? { 'Retry-After': value } : {},
		});
	beforeEach(() => {
		jest.useFakeTimers({ now: Date.UTC(2026, 0, 1) });
	});
	afterEach(() => {
		jest.useRealTimers();
	});
	it('honors seconds and an HTTP date before retrying the same GET', async () => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(throttled('17'))
			.mockResolvedValueOnce(
				throttled(new Date(Date.now() + 20000).toUTCString()),
			)
			.mockResolvedValueOnce(Response.json(fixture));
		const result = read();
		await jest.advanceTimersByTimeAsync(16999);
		expect(wire).toHaveBeenCalledTimes(1);
		await jest.advanceTimersByTimeAsync(3000);
		expect(wire).toHaveBeenCalledTimes(2);
		await jest.advanceTimersByTimeAsync(1);
		await expect(result).resolves.toMatchObject(fixture);
		expect(wire).toHaveBeenCalledTimes(3);
		for (const [url, options] of wire.mock.calls) {
			expect(String(url)).toBe(String(wire.mock.calls[0]![0]));
			expect(options).toMatchObject({ method: 'GET', redirect: 'manual' });
		}
	});
	it('backs off three times and preserves the final rate limit', async () => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(throttled())
			.mockResolvedValueOnce(throttled())
			.mockResolvedValueOnce(throttled())
			.mockResolvedValueOnce(throttled('5'));
		const result = expect(read()).rejects.toMatchObject({
			status: 429,
			retryAfter: 5000,
		});
		await jest.advanceTimersByTimeAsync(6999);
		expect(wire).toHaveBeenCalledTimes(3);
		await jest.advanceTimersByTimeAsync(1);
		await result;
		expect(wire).toHaveBeenCalledTimes(4);
	});
	it('surfaces monthly quotas and long waits immediately', async () => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response('Monthly quota exhausted', { status: 429 }),
			)
			.mockResolvedValueOnce(throttled('3600'));
		await expect(read()).rejects.toMatchObject({ status: 429 });
		await expect(read()).rejects.toMatchObject({
			status: 429,
			retryAfter: 3600000,
		});
		expect(wire).toHaveBeenCalledTimes(2);
	});
});

it('starts both credential reads on the same account snapshot', async () => {
	const build = unleash({}).keyBuilder!;
	const get_api_key = jest.fn(async () => key);
	const get_instance = jest.fn(async () => 'demo');
	const pending = build(
		{ keys: { get_api_key, get_instance } } as unknown as Parameters<
			typeof build
		>[0],
		'endpoint',
	);
	expect(get_api_key).toHaveBeenCalledTimes(1);
	expect(get_instance).toHaveBeenCalledTimes(1);
	expect(JSON.parse(await pending)).toEqual({ token: key, instance: 'demo' });
});

it.each(['-fast-search', 'fast~search'])(
	'accepts a provider flag name %s on all flag paths',
	async (featureName) => {
		const target = {
			projectId: 'default',
			featureName,
			environment: 'production',
		};
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ version: 1, tags: [] }))
			.mockResolvedValueOnce(
				Response.json({ name: target.environment, enabled: true }),
			)
			.mockResolvedValueOnce(Response.json({ version: 1, variants: [] }));
		await api.flags.tags({ featureName });
		await api.flags.environment(target);
		await api.flags.variants(target);
		expect(wire).toHaveBeenCalledTimes(3);
		for (const [url] of wire.mock.calls)
			expect(String(url)).toContain('/features/' + featureName + '/');
	},
);
it.each(['.', '..', 'a/b', 'constructor', 'x'.repeat(101)])(
	'rejects an invalid flag name %# before fetch',
	async (featureName) => {
		const wire = jest.spyOn(globalThis, 'fetch');
		await expect(api.flags.tags({ featureName })).rejects.toThrow(/Invalid/);
		expect(wire).not.toHaveBeenCalled();
	},
);

it.each(['oversize', 'interrupted'])(
	'does not replay after an %s throttle diagnostic',
	async (kind) => {
		const key = 'synthetic-secret-value';
		const body =
			kind === 'oversize'
				? 'monthly_quota_exhausted' + key.repeat(2000)
				: new ReadableStream({
						start(c) {
							c.error(new Error(key));
						},
					});
		const response = new Response(body, {
			status: 429,
			headers: { 'Retry-After': '0' },
		});
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response)
			.mockResolvedValueOnce(Response.json(fixture));
		const error = await api.projects
			.list({ archived: false })
			.catch((e: unknown) => e);
		expect(error).toMatchObject({ status: 429, retryAfter: 0 });
		expect(wire).toHaveBeenCalledTimes(1);
		expect(String(error) + JSON.stringify(error)).not.toContain(key);
	},
);
