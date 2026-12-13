import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { kanbantool } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	id: 1,
	name: 'Operator',
	boards: [{ id: 2, name: 'Operations' }],
};
const api = createCorsair({
	plugins: [kanbantool({ key, subdomain: 'example' })],
}).kanbantool.api;
const openApi = createCorsair({
	plugins: [
		kanbantool({ permissions: { mode: 'open' }, key, subdomain: 'example' }),
	],
}).kanbantool.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key, 'example')).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(url.hostname).toBe('example.kanbantool.com');
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'kanbantool');
			const plugin = kanbantool({ key: 'configured', subdomain: 'fallback' });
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
				accounts: { kanbantool: 'kanbantool-account' },
				connectLinks: false,
			}).kanbantool;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(api.users.current({})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(api.users.current({})).rejects.toBeInstanceOf(
					AuthMissingError,
				);
				await account.keys.set_subdomain('example');
				await expect(api.users.current({})).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('Authorization')).toBe(
					'Bearer ' + key,
				);
				expect(url.toString()).not.toContain(encodeURIComponent(key));
				expect(url.hostname).toBe('example.kanbantool.com');
			}
		} finally {
			db?.cleanup();
		}
	},
);
it.each([undefined, { get_api_key: async () => '' }])(
	'fails closed on older SDKs and other tenants',
	async (keys) => {
		const build = kanbantool({ key, subdomain: 'example' }).keyBuilder!;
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
		).resolves.toBe(JSON.stringify({ key, subdomain: 'example' }));
	},
);
it.each(['123', '!?%', 'secret+/?&'])(
	'keeps status and Retry-After without echoing the URL or request details (%#)',
	async (secret) => {
		const api = createCorsair({
			plugins: [kanbantool({ key: secret, subdomain: 'example' })],
		}).kanbantool.api;
		const echo =
			secret + ' ' + encodeURIComponent(secret) + ' 40.71281,-74.00602';
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ error: echo, message: echo },
					{ status: 429, headers: { 'Retry-After': '17' } },
				),
			);
		const error = await api.users.current({}).catch((e: unknown) => e);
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
	await expect(api.users.current({})).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.users.current({})).rejects.toThrow(/response/);
	}
});
it('cancels the error body without reading it and hides transport exceptions', async () => {
	const response = new Response('x'.repeat(80000), { status: 400 });
	const cancel = jest.spyOn(response.body!, 'cancel');
	const reader = jest.spyOn(response.body!, 'getReader');
	jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(response);
	await expect(api.users.current({})).rejects.toThrow('connection failed');

	await expect(api.users.current({})).rejects.toThrow('Invalid request');
	expect(cancel).toHaveBeenCalledTimes(1);
	expect(reader).not.toHaveBeenCalled();
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.tasks.get({ taskId: 0 })).rejects.toThrow(/Invalid/);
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
	const error = await api.users.current({}).catch((e: unknown) => e);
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
	await expect(api.users.current({})).rejects.toMatchObject({ status: 302 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const build = kanbantool({ key, subdomain: 'example' }).keyBuilder!;
	type Context = Parameters<typeof build>[0];
	await expect(
		build(
			{
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: {
					get_api_key: async () => 'stored',
					get_subdomain: async () => 'stored-domain',
				},
			} as unknown as Context,
			'endpoint',
		),
	).resolves.toBe(
		JSON.stringify({ key: 'stored', subdomain: 'stored-domain' }),
	);
	expect(wire).not.toHaveBeenCalled();
});
it('never replays a comment after an ambiguous transport failure', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error('lost'));
	await expect(
		openApi.comments.create({ taskId: 7, content: 'Reviewed' }),
	).rejects.toThrow('connection failed');
	expect(wire).toHaveBeenCalledTimes(1);
});
it('rejects partial credentials and unsafe subdomains even with a configured default', async () => {
	const build = kanbantool({ key, subdomain: 'default' }).keyBuilder!;
	type Context = Parameters<typeof build>[0];
	for (const [token, domain] of [
		['stored', ''],
		['', 'stored'],
		['stored', 'foo.invalid'],
		['stored', 'user@host'],
		['stored', '../'],
	]) {
		const keys = {
			get_api_key: async () => token,
			get_subdomain: async () => domain,
		};
		await expect(
			build(
				{
					keys,
					tenantId: 'default',
					hasExplicitAccount: false,
				} as unknown as Context,
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	}
});

it('requires approval for tasks.create by default before HTTP', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.tasks.create({ board_id: 2, name: 'Check inventory' }),
	).rejects.toThrow(/permission policy|approval/i);
	expect(wire).not.toHaveBeenCalled();
});

it('requires approval for comments.create by default before HTTP', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.comments.create({ taskId: 7, content: 'Reviewed' }),
	).rejects.toThrow(/permission policy|approval/i);
	expect(wire).not.toHaveBeenCalled();
});

it('preserves explicit permission settings', () => {
	const permissions = {
		mode: 'readonly',
		overrides: { 'tasks.create': 'deny' },
		accounts: { restricted: 'strict' },
	} as const;
	expect(kanbantool({ permissions }).options?.permissions).toEqual(permissions);
});

it('requires a changelog cursor before HTTP', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.boards.listChanges({ boardId: 2, limit: 5 }),
	).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});

it('honors Retry-After on a temporary rate limit', async () => {
	jest.useFakeTimers();
	try {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response(null, { status: 429, headers: { 'Retry-After': '2' } }),
			)
			.mockResolvedValueOnce(Response.json(fixture));
		const result = api.users.current({});
		await jest.advanceTimersByTimeAsync(1999);
		expect(wire).toHaveBeenCalledTimes(1);
		await jest.advanceTimersByTimeAsync(1);
		await expect(result).resolves.toMatchObject(fixture);
		expect(wire).toHaveBeenCalledTimes(2);
	} finally {
		jest.useRealTimers();
	}
});

it('stops after three rate-limit retries', async () => {
	jest.useFakeTimers();
	try {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => new Response(null, { status: 429 }));
		const failure = expect(api.users.current({})).rejects.toMatchObject({
			status: 429,
		});
		await jest.advanceTimersByTimeAsync(7000);
		await failure;
		expect(wire).toHaveBeenCalledTimes(4);
	} finally {
		jest.useRealTimers();
	}
});

it.each(['daily limit reached', 'monthly quota exceeded'])(
	'does not retry %s',
	async (error) => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ error },
					{ status: 429, headers: { 'Retry-After': '2' } },
				),
			);
		await expect(api.users.current({})).rejects.toMatchObject({
			status: 429,
			retryAfter: 2000,
		});
		expect(wire).toHaveBeenCalledTimes(1);
	},
);
