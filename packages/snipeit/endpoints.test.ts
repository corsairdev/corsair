import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { snipeit } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	total: 1,
	rows: [
		{
			id: 1,
			asset_tag: 'DEVICE-1',
			name: 'Demo',
			serial: 'TEST-1',
			model: { id: 2, name: 'Laptop' },
		},
	],
};
const api = createCorsair({ plugins: [snipeit({ key, subdomain: 'demo' })] })
	.snipeit.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key, 'demo')).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'snipeit');
			const plugin = snipeit({ key: 'configured', subdomain: 'other' });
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
				accounts: { snipeit: 'snipeit-account' },
				connectLinks: false,
			}).snipeit;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.assets.list({ offset: 0, limit: 10 }),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.assets.list({ offset: 0, limit: 10 }),
				).rejects.toBeInstanceOf(AuthMissingError);
				expect(wire).not.toHaveBeenCalled();
				await account.keys.set_subdomain('demo');
				await expect(
					api.assets.list({ offset: 0, limit: 10 }),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('Authorization')).toBe(
					'Bearer ' + key,
				);
				expect(url.toString()).not.toContain(encodeURIComponent(key));
				expect(new Headers(init?.headers).get('Content-Type')).toBe(
					'application/json',
				);
			}
		} finally {
			db?.cleanup();
		}
	},
);
it.each([undefined, { get_api_key: async () => '' }])(
	'fails closed on older SDKs and other tenants',
	async (keys) => {
		const build = snipeit({ key, subdomain: 'demo' }).keyBuilder!;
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
		).resolves.toBe(JSON.stringify({ token: key, subdomain: 'demo' }));
	},
);
it.each(['123', '!?%', 'secret+/?&'])(
	'keeps status and Retry-After without echoing the URL or location (%#)',
	async (secret) => {
		const api = createCorsair({
			plugins: [snipeit({ key: secret, subdomain: 'demo' })],
		}).snipeit.api;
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
		const error = await api.assets
			.list({ offset: 0, limit: 10 })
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
	await expect(api.assets.list({ offset: 0, limit: 10 })).rejects.toThrow(
		'Invalid request',
	);
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.assets.list({ offset: 0, limit: 10 })).rejects.toThrow(
			/response/,
		);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.assets.list({ offset: 0, limit: 10 })).rejects.toThrow(
		'connection failed',
	);
	const start = performance.now();
	await expect(api.assets.list({ offset: 0, limit: 10 })).rejects.toThrow(
		'Invalid request',
	);
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.assets.byTag({ tag: '..' })).rejects.toThrow(/Invalid/);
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
	const error = await api.assets
		.list({ offset: 0, limit: 10 })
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
	await expect(api.assets.list({ offset: 0, limit: 10 })).rejects.toMatchObject(
		{ status: 302 },
	);
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const build = snipeit({ key, subdomain: 'demo' }).keyBuilder!;
	type Context = Parameters<typeof build>[0];
	await expect(
		build(
			{
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: {
					get_api_key: async () => 'stored',
					get_subdomain: async () => 'storedvalue',
				},
			} as unknown as Context,
			'endpoint',
		),
	).resolves.toBe(
		JSON.stringify({ token: 'stored', subdomain: 'storedvalue' }),
	);
	expect(wire).not.toHaveBeenCalled();
});

it('accepts an empty page and rejects an invalid item', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ total: 0, rows: [] }))
		.mockResolvedValueOnce(Response.json({ total: 0, rows: [{}] }));
	await expect(api.assets.list({})).resolves.toEqual({ total: 0, rows: [] });
	await expect(api.assets.list({})).rejects.toThrow(/response/);
	expect(wire).toHaveBeenCalledTimes(2);
});

it('rejects an untrusted host before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	for (const subdomain of [
		'demo.other',
		'demo@host',
		'user/../host',
		'demo:1234',
	])
		await expect(
			createCorsair({
				plugins: [snipeit({ key, subdomain })],
			}).snipeit.api.assets.list({}),
		).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('accepts duplicate tags and rejects an HTTP 200 failure', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture))
		.mockResolvedValueOnce(
			Response.json({ status: 'error', messages: key, payload: null }),
		);
	expect(await api.assets.byTag({ tag: 'DEVICE-1' })).toEqual(fixture);
	await expect(api.assets.get({ id: 1 })).rejects.toThrow(/response/);
});

it('never mixes a partial account with options or accepts invalid routing data', async () => {
	const build = snipeit({ key, subdomain: 'demo' }).keyBuilder!;
	type Ctx = Parameters<typeof build>[0];
	const local = { tenantId: 'default', hasExplicitAccount: false };
	for (const keys of [
		{ get_api_key: async () => key },
		{ get_subdomain: async () => 'saved' },
		{ get_api_key: async () => key, get_subdomain: async () => 'bad/../host' },
	])
		await expect(
			build({ ...local, keys } as unknown as Ctx, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
});

describe('rate limits on reads', () => {
	const read = () => api.assets.list({ offset: 0, limit: 10 });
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
	const build = snipeit({}).keyBuilder!;
	const get_api_key = jest.fn(async () => key);
	const get_subdomain = jest.fn(async () => 'demo');
	const pending = build(
		{ keys: { get_api_key, get_subdomain } } as unknown as Parameters<
			typeof build
		>[0],
		'endpoint',
	);
	expect(get_api_key).toHaveBeenCalledTimes(1);
	expect(get_subdomain).toHaveBeenCalledTimes(1);
	expect(JSON.parse(await pending)).toEqual({ token: key, subdomain: 'demo' });
});

it('encodes tag and serial punctuation and preserves deployment state without assignee data', async () => {
	const status = {
		id: 2,
		name: 'Ready to Deploy',
		status_type: 'deployable',
		status_meta: 'deployed',
	};
	const asset = {
		id: 1,
		asset_tag: 'PC+1',
		serial: 'SN+42',
		status_label: status,
		status,
	};
	const response = { ...asset, assigned_to: { id: 99 } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response))
		.mockResolvedValueOnce(Response.json({ total: 1, rows: [response] }));
	await expect(api.assets.byTag({ tag: asset.asset_tag })).resolves.toEqual(
		asset,
	);
	await expect(api.assets.bySerial({ serial: asset.serial })).resolves.toEqual({
		total: 1,
		rows: [asset],
	});
	expect(String(wire.mock.calls[0]![0])).toContain('/hardware/bytag/PC%2B1');
	expect(String(wire.mock.calls[1]![0])).toContain(
		'/hardware/byserial/SN%2B42',
	);
});
it.each(['.', '..', '  '])(
	'rejects unsafe asset lookup %j before fetch',
	async (value) => {
		const wire = jest.spyOn(globalThis, 'fetch');
		await expect(api.assets.byTag({ tag: value })).rejects.toThrow(/Invalid/);
		await expect(api.assets.bySerial({ serial: value })).rejects.toThrow(
			/Invalid/,
		);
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
		const error = await api.assets
			.list({ offset: 0, limit: 10 })
			.catch((e: unknown) => e);
		expect(error).toMatchObject({ status: 429, retryAfter: 0 });
		expect(wire).toHaveBeenCalledTimes(1);
		expect(String(error) + JSON.stringify(error)).not.toContain(key);
	},
);
