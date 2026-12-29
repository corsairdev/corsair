import { resolveApiKey } from './client';

// JavaScript allows non-Error rejections. Only inspect an error after this check.
function rejection(reason: unknown) {
	if (!(reason instanceof Error)) throw reason;
	return reason;
}

import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { plivo } from './index';
import { smoke } from './smoke';

const key = 'stored123';
const fixture = { objects: [] } as const;
const api = createCorsair({
	plugins: [plivo({ secret: 'second', key, permissions: { mode: 'open' } })],
}).plivo.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key, 'second')).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic ' + Buffer.from(key + ':second').toString('base64'),
	);
	expect(url.pathname).toContain('/Account/' + key + '/');
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'plivo');
			const plugin = plivo({ secret: 'second', key: 'configured' });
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
				accounts: { plivo: 'plivo-account' },
				connectLinks: false,
			}).plivo;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.messages.list({ limit: 1, offset: 1 }),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.messages.list({ limit: 1, offset: 1 }),
				).rejects.toBeInstanceOf(AuthMissingError);
				await account.keys.set_api_secret('second');
				await expect(
					api.messages.list({ limit: 1, offset: 1 }),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('Authorization')).toBe(
					'Basic ' + Buffer.from(key + ':second').toString('base64'),
				);
				expect(url.pathname).toContain('/Account/' + key + '/');
			}
		} finally {
			db?.cleanup();
		}
	},
);
it.each([undefined, { get_api_key: async () => null }])(
	'fails closed on older SDKs and other tenants',
	async (keys) => {
		const scope = { tenantId: 'default', keys };
		for (const ctx of [
			scope,
			{ ...scope, hasExplicitAccount: true },
			{ ...scope, hasExplicitAccount: false, tenantId: 'other' },
		]) {
			await expect(resolveApiKey(ctx, key, 'second')).rejects.toBeInstanceOf(
				AuthMissingError,
			);
		}
		await expect(
			resolveApiKey({ ...scope, hasExplicitAccount: false }, key, 'second'),
		).resolves.toBe(Buffer.from(key + ':second').toString('base64'));
	},
);
it.each(['123', '!?%', 'secret+/?&'])(
	'keeps status and Retry-After without echoing the URL or location (%#)',
	async (secret) => {
		const api = createCorsair({ plugins: [plivo({ secret, key: 'account' })] })
			.plivo.api;
		const echo =
			secret + ' ' + encodeURIComponent(secret) + ' 40.71281,-74.00602';
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ error: echo, message: 'Monthly quota exceeded ' + echo },
					{ status: 429, headers: { 'Retry-After': '17' } },
				),
			);
		const error = await api.messages
			.list({ limit: 1, offset: 1 })
			.catch(rejection);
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
	await expect(api.messages.list({ limit: 1, offset: 1 })).rejects.toThrow(
		'Invalid request',
	);
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.messages.list({ limit: 1, offset: 1 })).rejects.toThrow(
			/response/,
		);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.messages.list({ limit: 1, offset: 1 })).rejects.toThrow(
		'connection failed',
	);
	const start = performance.now();
	await expect(api.messages.list({ limit: 1, offset: 1 })).rejects.toThrow(
		'Invalid request',
	);
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('does not follow a redirect carrying account credentials', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 302,
			headers: { location: 'https://example.org' },
		}),
	);
	await expect(
		api.messages.list({ limit: 1, offset: 1 }),
	).rejects.toMatchObject({ status: 302 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');

	await expect(
		resolveApiKey(
			{
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: {
					get_api_key: async () => 'stored',
					get_api_secret: async () => 'saved',
				},
			},
			key,
		),
	).resolves.toBe(Buffer.from('stored:saved').toString('base64'));
	expect(wire).not.toHaveBeenCalled();
});

it('blocks writes before transport in readonly mode', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const readonly = createCorsair({
		plugins: [
			plivo({ secret: 'second', key, permissions: { mode: 'readonly' } }),
		],
	}).plivo.api;
	await expect(
		readonly.applications.create({
			body: {
				app_name: 'app_name_1',
				answer_url: 'https://example.com/updates',
			},
		}),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('rejects unexpected write fields before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const valid: Parameters<typeof api.applications.create>[0] = {
		body: { app_name: 'app_name_1', answer_url: 'https://example.com/updates' },
	};
	const args = { ...valid, unexpectedField: true };
	await expect(api.applications.create(args)).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects a malformed success and never replays an ambiguous write', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}))
		.mockRejectedValueOnce(new Error(key));
	await expect(
		api.applications.create({
			body: {
				app_name: 'app_name_1',
				answer_url: 'https://example.com/updates',
			},
		}),
	).rejects.toThrow(/response/);
	await expect(
		api.applications.create({
			body: {
				app_name: 'app_name_1',
				answer_url: 'https://example.com/updates',
			},
		}),
	).rejects.toThrow(/connection failed/);
	expect(wire).toHaveBeenCalledTimes(2);
});

it('retries a short throttle and stops on an exhausted quota', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response('', { status: 429, headers: { 'Retry-After': '0' } }),
		)
		.mockResolvedValueOnce(Response.json(fixture))
		.mockResolvedValueOnce(
			new Response('quota exhausted', {
				status: 429,
				headers: { 'Retry-After': '0' },
			}),
		);
	expect(await api.messages.list({ limit: 1, offset: 1 })).toEqual(fixture);
	await expect(
		api.messages.list({ limit: 1, offset: 1 }),
	).rejects.toMatchObject({ status: 429 });
	expect(wire).toHaveBeenCalledTimes(3);
});

it('fills each missing default field without overriding stored values', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'plivo');
		const account = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 4).toString('base64'),
			plugins: [plivo({ key: 'configured', secret: 'second' })],
		}).plivo;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(fixture));
		await account.api.messages.list({ limit: 1, offset: 1 });
		const [target, init] = wire.mock.calls[0]!;
		expect(new URL(String(target)).protocol).toBe('https:');
		expect(new Headers(init?.headers).get('Authorization')).toBe(
			'Basic ' + Buffer.from(key + ':second').toString('base64'),
		);
	} finally {
		cleanup();
	}
});
