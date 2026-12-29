import { resolveApiKey } from './client';

// JavaScript allows non-Error rejections. Only inspect an error after this check.
function rejection(reason: unknown) {
	if (!(reason instanceof Error)) throw reason;
	return reason;
}

import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { miru } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	object: 'list',
	limit: 10,
	offset: 0,
	has_more: false,
	data: [{ object: 'device', id: 'dvc_123', name: 'Sample', status: 'online' }],
};
const api = createCorsair({ plugins: [miru({ key })] }).miru.api;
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
	expect(new Headers(init?.headers).get('Miru-Version')).toBe(
		'2026-11-16.lassen',
	);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'miru');
			const plugin = miru({ key: 'configured' });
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
				accounts: { miru: 'miru-account' },
				connectLinks: false,
			}).miru;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.devices.list({
					offset: 0,
					limit: 10,
					status: ['online', 'offline'],
				}),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.devices.list({
						offset: 0,
						limit: 10,
						status: ['online', 'offline'],
					}),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
				expect(new Headers(init?.headers).get('Miru-Version')).toBe(
					'2026-11-16.lassen',
				);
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
		const api = createCorsair({ plugins: [miru({ key: secret })] }).miru.api;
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
		const error = await api.devices
			.list({ offset: 0, limit: 10, status: ['online', 'offline'] })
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
		api.devices.list({ offset: 0, limit: 10, status: ['online', 'offline'] }),
	).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(
			api.devices.list({ offset: 0, limit: 10, status: ['online', 'offline'] }),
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
		api.devices.list({ offset: 0, limit: 10, status: ['online', 'offline'] }),
	).rejects.toThrow('connection failed');

	await expect(
		api.devices.list({ offset: 0, limit: 10, status: ['online', 'offline'] }),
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
		api.devices.list({ offset: 0, limit: 10, status: ['online', 'offline'] }),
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
	const error = await api.devices
		.list({ offset: 0, limit: 10, status: ['online', 'offline'] })
		.catch(rejection);
	expect(String(error)).toContain('connection failed');
	expect(String(error)).not.toContain('private');
	expect(String(error)).not.toContain(key);
	await expect(
		api.devices.list({ offset: 0, limit: 10, status: ['online', 'offline'] }),
	).rejects.toThrow(/Invalid Miru .* response/);
	await expect(
		api.devices.list({ offset: 0, limit: 10, status: ['online', 'offline'] }),
	).rejects.toMatchObject({ status: 429, retryAfter: 12000 });
	expect(wire).toHaveBeenCalledTimes(3);
});
