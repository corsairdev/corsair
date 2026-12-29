import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { createKeyBuilder } from './client';
import { audd } from './index';
import { smoke } from './smoke';

// A rejected promise can carry a non-Error value. Require an Error before
// checking its status or whether its message leaked request data.
function captureError(reason: unknown) {
	if (!(reason instanceof Error)) throw reason;
	return reason;
}

const key = 'stored+/?&';
const fixture = {
	status: 'success',
	result: [{ radio_id: 3249, stream_running: true }],
};
const api = createCorsair({ plugins: [audd({ key })] }).audd.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key)).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	if (!(init?.body instanceof FormData))
		throw new Error('Expected multipart form data');
	expect(init.body.getAll('api_token')).toEqual([key]);
	expect(url.search).toBe('');
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'audd');
			const plugin = audd({ key: 'configured' });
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
				accounts: { audd: 'audd-account' },
				connectLinks: false,
			}).audd;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(api.streams.list({})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(api.streams.list({})).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				if (!(init?.body instanceof FormData))
					throw new Error('Expected multipart form data');
				expect(init.body.getAll('api_token')).toEqual([key]);
				expect(url.search).toBe('');
			}
		} finally {
			db?.cleanup();
		}
	},
);
it.each([undefined, { get_api_key: async () => '' }])(
	'fails closed on older SDKs and other tenants',
	async (keys) => {
		const build = createKeyBuilder({ key });
		const scope = { tenantId: 'default', keys };
		for (const ctx of [
			scope,
			{ ...scope, hasExplicitAccount: true },
			{ ...scope, hasExplicitAccount: false, tenantId: 'other' },
		]) {
			await expect(build(ctx, 'endpoint')).rejects.toBeInstanceOf(
				AuthMissingError,
			);
		}
		await expect(
			build({ ...scope, hasExplicitAccount: false }, 'endpoint'),
		).resolves.toBe(key);
	},
);
it.each(['123', '!?%', 'secret+/?&'])(
	'keeps status and Retry-After without echoing the URL or location (%#)',
	async (secret) => {
		const api = createCorsair({ plugins: [audd({ key: secret })] }).audd.api;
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
		const error = await api.streams.list({}).catch(captureError);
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
	await expect(api.streams.list({})).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.streams.list({})).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.streams.list({})).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(api.streams.list({})).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.music.recognize({ url: 'https://example.org/song', market: 'USA' }),
	).rejects.toThrow(/Invalid/);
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
	const error = await api.streams.list({}).catch(captureError);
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
	await expect(api.streams.list({})).rejects.toMatchObject({ status: 302 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const build = createKeyBuilder({ key });
	await expect(
		build(
			{
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: { get_api_key: async () => 'stored' },
			},
			'endpoint',
		),
	).resolves.toBe('stored');
	expect(wire).not.toHaveBeenCalled();
});
it('distinguishes no match from a failed lookup and ignores echoed credentials', async () => {
	const args = { url: 'https://example.org/clip.mp3' };
	const miss = { status: 'success', result: null };
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(miss))
		.mockResolvedValueOnce(
			Response.json({
				status: 'error',
				error: { error_code: 600, error_message: key },
			}),
		);
	expect(await api.music.recognize(args)).toEqual(miss);
	await expect(api.music.recognize(args)).rejects.toThrow(
		'AudD API response: Invalid audio URL',
	);
});
it('does not return stream credentials', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			...fixture,
			result: [{ ...fixture.result[0], url: key, longpoll_category: key }],
		}),
	);
	expect(await api.streams.list({})).toEqual(fixture);
});

it('rejects malformed URLs without exposing input or contacting the provider', async () => {
	const url = 'https://[private-input';
	const wire = jest.spyOn(globalThis, 'fetch');
	const error = await api.music.recognize({ url }).catch(captureError);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).toContain('Invalid');
	expect(String(error) + JSON.stringify(error)).not.toContain('private-input');
	expect(wire).not.toHaveBeenCalled();
});
