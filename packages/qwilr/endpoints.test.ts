import { resolveApiKey } from './client.js';

// JavaScript allows non-Error rejections. Only inspect an error after this check.
function rejection(reason: unknown) {
	if (!(reason instanceof Error)) throw reason;
	return reason;
}

import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { qwilr } from './index.js';
import { smoke } from './smoke.js';

const key = 'stored+/?&';
const fixture = { data: [], nextCursor: null };
const api = createCorsair({ plugins: [qwilr({ key })] }).qwilr.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key)).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'qwilr');
			const plugin = qwilr({ key: 'configured' });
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
				accounts: { qwilr: 'qwilr-account' },
				connectLinks: false,
			}).qwilr;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.pages.list({
					limit: 10,
					status: ['draft', 'live'],
					expand: ['metadata'],
				}),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.pages.list({
						limit: 10,
						status: ['draft', 'live'],
						expand: ['metadata'],
					}),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('Authorization')).toBe(
					'Bearer ' + key,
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
		const api = createCorsair({ plugins: [qwilr({ key: secret })] }).qwilr.api;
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
		const error = await api.pages
			.list({ limit: 10, status: ['draft', 'live'], expand: ['metadata'] })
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
		api.pages.list({
			limit: 10,
			status: ['draft', 'live'],
			expand: ['metadata'],
		}),
	).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(
			api.pages.list({
				limit: 10,
				status: ['draft', 'live'],
				expand: ['metadata'],
			}),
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
		api.pages.list({
			limit: 10,
			status: ['draft', 'live'],
			expand: ['metadata'],
		}),
	).rejects.toThrow('connection failed');

	await expect(
		api.pages.list({
			limit: 10,
			status: ['draft', 'live'],
			expand: ['metadata'],
		}),
	).rejects.toThrow('Invalid request');
	expect(cancel).toHaveBeenCalledTimes(1);
	expect(reads).toBe(1);
	expect(wire).toHaveBeenCalledTimes(2);
});

it('retries a temporary throttle but respects a long backoff', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response('', { status: 429, headers: { 'Retry-After': '0' } }),
		)
		.mockResolvedValueOnce(
			new Response('', { status: 429, headers: { 'Retry-After': '99' } }),
		);
	await expect(
		api.pages.list({
			limit: 10,
			status: ['draft', 'live'],
			expand: ['metadata'],
		}),
	).rejects.toMatchObject({ status: 429, retryAfter: 99000 });
	expect(wire).toHaveBeenCalledTimes(2);
});

it('separates stream failures after headers from malformed JSON without exposing vendor data', async () => {
	const interrupted = (status: number) =>
		new Response(
			new ReadableStream<Uint8Array>({
				start(controller) {
					controller.error(new Error(key));
				},
			}),
			{ status },
		);
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(interrupted(200))
		.mockResolvedValueOnce(new Response('{'))
		.mockResolvedValueOnce(interrupted(401));
	await expect(api.pages.list({})).rejects.toMatchObject({
		message: 'Qwilr connection failed or timed out',
	});
	await expect(api.pages.list({})).rejects.toThrow(/Invalid Qwilr.*response/);
	await expect(api.pages.list({})).rejects.toMatchObject({ status: 401 });
	expect(wire).toHaveBeenCalledTimes(3);
});
