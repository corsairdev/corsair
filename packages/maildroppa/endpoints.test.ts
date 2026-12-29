import { resolveApiKey } from './client';

// JavaScript allows non-Error rejections. Only inspect an error after this check.
function rejection(reason: unknown) {
	if (!(reason instanceof Error)) throw reason;
	return reason;
}

import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { maildroppa } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	items: [],
	pageNumber: 1,
	pageSize: 1,
	totalItems: 1,
	totalPages: 1,
};
const api = createCorsair({ plugins: [maildroppa({ key })] }).maildroppa.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key)).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'maildroppa');
			const plugin = maildroppa({ key: 'configured' });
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
				accounts: { maildroppa: 'maildroppa-account' },
				connectLinks: false,
			}).maildroppa;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.subscribers.list({ pageNumber: 1, pageSize: 1 }),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.subscribers.list({ pageNumber: 1, pageSize: 1 }),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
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
		const scope = { tenantId: 'default', keys };
		for (const ctx of [
			scope,
			{ ...scope, hasExplicitAccount: true },
			{ ...scope, hasExplicitAccount: false, tenantId: 'other' },
		]) {
			await expect(resolveApiKey(ctx, key)).rejects.toBeInstanceOf(
				AuthMissingError,
			);
		}
		await expect(
			resolveApiKey({ ...scope, hasExplicitAccount: false }, key),
		).resolves.toBe(key);
	},
);
it.each(['123', '!?%', 'secret+/?&'])(
	'keeps status and Retry-After without echoing the URL or location (%#)',
	async (secret) => {
		const api = createCorsair({ plugins: [maildroppa({ key: secret })] })
			.maildroppa.api;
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
		const error = await api.subscribers
			.list({ pageNumber: 1, pageSize: 1 })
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
		api.subscribers.list({ pageNumber: 1, pageSize: 1 }),
	).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(
			api.subscribers.list({ pageNumber: 1, pageSize: 1 }),
		).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(
		api.subscribers.list({ pageNumber: 1, pageSize: 1 }),
	).rejects.toThrow('connection failed');

	await expect(
		api.subscribers.list({ pageNumber: 1, pageSize: 1 }),
	).rejects.toThrow('Invalid request');
});
it('rejects a 200 error envelope even alongside result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			...fixture,
			success: false,
			error: { code: 400, type: 'request_failed', info: key },
		}),
	);
	const error = await api.subscribers
		.list({ pageNumber: 1, pageSize: 1 })
		.catch(rejection);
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
	await expect(
		api.subscribers.list({ pageNumber: 1, pageSize: 1 }),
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
				keys: { get_api_key: async () => 'stored' },
			},
			key,
		),
	).resolves.toBe('stored');
	expect(wire).not.toHaveBeenCalled();
});

it('blocks writes before transport in readonly mode', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const readonly = createCorsair({
		plugins: [maildroppa({ key, permissions: { mode: 'readonly' } })],
	}).maildroppa.api;
	await expect(
		readonly.tags.create({ body: { name: 'Weekly updates' } }),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('does not retry an ambiguous mutation', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}, { status: 503 }));
	const open = createCorsair({
		plugins: [maildroppa({ key, permissions: { mode: 'open' } })],
	}).maildroppa.api;
	await expect(
		open.tags.create({ body: { name: 'Weekly updates' } }),
	).rejects.toMatchObject({ status: 503 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('rejects extra fields before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const open = createCorsair({
		plugins: [maildroppa({ key, permissions: { mode: 'open' } })],
	}).maildroppa.api;
	const valid: Parameters<typeof open.tags.create>[0] = {
		body: { name: 'Weekly updates' },
	};
	const request = { ...valid, extra: true };
	await expect(open.tags.create(request)).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('retries temporary rate limits once when the next attempt succeeds', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({}, { status: 429, headers: { 'Retry-After': '0' } }),
		)
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.subscribers.list({ pageNumber: 1, pageSize: 1 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(2);
});

it('reports a failed response stream after successful headers without leaking the cause', async () => {
	const broken = new ReadableStream<Uint8Array>({
		start(controller) {
			controller.error(new TypeError('disconnected ' + key));
		},
	});
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(broken));
	const error = await api.subscribers.list({}).catch(rejection);
	expect(error).toEqual(new Error('Maildroppa connection failed or timed out'));
	expect(String(error)).not.toContain(key);
	expect(wire).toHaveBeenCalledTimes(1);
});
it('treats malformed JSON from a complete response as an invalid response', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response('{"private":"' + key));
	await expect(api.subscribers.list({})).rejects.toEqual(
		new Error('Invalid Maildroppa subscribers.list response'),
	);
});
it('retains HTTP status and backoff if the error body is interrupted', async () => {
	const broken = new ReadableStream<Uint8Array>({
		start(controller) {
			controller.error(new Error(key));
		},
	});
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(broken, { status: 429, headers: { 'Retry-After': '1' } }),
		);
	await expect(api.subscribers.list({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 1000,
	});
	expect(wire).toHaveBeenCalledTimes(1);
});
