import { resolveApiKey } from './client';

// JavaScript allows non-Error rejections. Only inspect an error after this check.
function rejection(reason: unknown) {
	if (!(reason instanceof Error)) throw reason;
	return reason;
}

import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { appwrite } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	total: 1,
	databases: [
		{ $id: 'item_1', name: 'Sample', enabled: true, status: 'active' },
	],
};
const api = createCorsair({
	plugins: [appwrite({ region: 'fra', projectId: 'demo', key })],
}).appwrite.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key, 'demo', 'fra')).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(new Headers(init?.headers).get('X-Appwrite-Key')).toBe(key);
	expect(new Headers(init?.headers).get('X-Appwrite-Project')).toBe('demo');
	expect(url.toString()).not.toContain(encodeURIComponent(key));
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'appwrite');
			const plugin = appwrite({
				region: 'fra',
				projectId: 'demo',
				key: 'configured',
			});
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
				accounts: { appwrite: 'appwrite-account' },
				connectLinks: false,
			}).appwrite;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.databases.list({ queries: ['{"method":"limit","values":[10]}'] }),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.databases.list({ queries: ['{"method":"limit","values":[10]}'] }),
				).rejects.toBeInstanceOf(AuthMissingError);
				await account.keys.set_project_id('demo');
				await account.keys.set_region('fra');
				await expect(
					api.databases.list({ queries: ['{"method":"limit","values":[10]}'] }),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('X-Appwrite-Key')).toBe(key);
				expect(new Headers(init?.headers).get('X-Appwrite-Project')).toBe(
					'demo',
				);
				expect(url.toString()).not.toContain(encodeURIComponent(key));
			}
		} finally {
			db?.cleanup();
		}
	},
);
it.each(['123', '!?%', 'secret+/?&'])(
	'keeps status and Retry-After without echoing the URL or location (%#)',
	async (secret) => {
		const api = createCorsair({
			plugins: [appwrite({ region: 'fra', projectId: 'demo', key: secret })],
		}).appwrite.api;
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
		const error = await api.databases
			.list({ queries: ['{"method":"limit","values":[10]}'] })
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
	await expect(
		api.databases.list({ queries: ['{"method":"limit","values":[10]}'] }),
	).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(
			api.databases.list({ queries: ['{"method":"limit","values":[10]}'] }),
		).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const cancel = jest.fn();
	let reads = 0;
	const body = new ReadableStream<Uint8Array>(
		{
			pull(controller) {
				if (++reads > 1) throw new Error('Read past the diagnostic limit');
				controller.enqueue(new Uint8Array(16385));
			},
			cancel,
		},
		{ highWaterMark: 0 },
	);
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response(body, { status: 400 }));
	await expect(
		api.databases.list({ queries: ['{"method":"limit","values":[10]}'] }),
	).rejects.toThrow('connection failed');

	await expect(
		api.databases.list({ queries: ['{"method":"limit","values":[10]}'] }),
	).rejects.toThrow('Invalid request');
	expect(cancel).toHaveBeenCalledTimes(1);
	expect(reads).toBe(1);
	expect(wire).toHaveBeenCalledTimes(2);
});
it('does not follow a redirect carrying account credentials', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 302,
			headers: { location: 'https://example.org' },
		}),
	);
	await expect(
		api.databases.list({ queries: ['{"method":"limit","values":[10]}'] }),
	).rejects.toMatchObject({ status: 302 });
	expect(wire).toHaveBeenCalledTimes(1);
});

it('restricts credentials to the selected scope and a single Cloud region', async () => {
	const config = { key, region: 'fra', projectId: 'demo' };
	for (const ctx of [
		{ tenantId: 'default' },
		{ tenantId: 'other', hasExplicitAccount: false },
		{ tenantId: 'default', hasExplicitAccount: true },
	]) {
		await expect(resolveApiKey(ctx, config)).rejects.toBeInstanceOf(
			AuthMissingError,
		);
	}
	const ctx = { tenantId: 'default', hasExplicitAccount: false };
	await expect(
		resolveApiKey(ctx, { ...config, region: 'example.com/path' }),
	).rejects.toBeInstanceOf(AuthMissingError);
	const saved = await resolveApiKey(
		{
			...ctx,
			keys: {
				get_api_key: async () => 'saved',
				get_region: async () => 'nyc',
				get_project_id: async () => 'stored',
			},
		},
		config,
	);
	expect(JSON.parse(saved)).toEqual({
		key: 'saved',
		region: 'nyc',
		projectId: 'stored',
	});
});

it('distinguishes a failed response stream from malformed JSON without leaking diagnostics', async () => {
	const broken = (status: number) =>
		new Response(
			new ReadableStream({
				start(controller) {
					controller.error(new Error('private failed stream ' + key));
				},
			}),
			{ status, headers: { 'Retry-After': '12' } },
		);
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(broken(200))
		.mockResolvedValueOnce(new Response('{'))
		.mockResolvedValueOnce(broken(429));
	const error = await api.databases
		.list({ queries: ['{"method":"limit","values":[10]}'] })
		.catch(rejection);
	expect(String(error)).toContain('connection failed');
	expect(String(error)).not.toContain('private');
	expect(String(error)).not.toContain(key);
	await expect(
		api.databases.list({ queries: ['{"method":"limit","values":[10]}'] }),
	).rejects.toThrow(/Invalid Appwrite .* response/);
	await expect(
		api.databases.list({ queries: ['{"method":"limit","values":[10]}'] }),
	).rejects.toMatchObject({ status: 429, retryAfter: 12000 });
	expect(wire).toHaveBeenCalledTimes(3);
});
