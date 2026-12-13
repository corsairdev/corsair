import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { typecast } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	plan: 'free',
	credits: { plan_credits: 100, used_credits: 20 },
	limits: { concurrency_limit: 1 },
	professional_clone_generations: {},
};
const api = createCorsair({ plugins: [typecast({ key })] }).typecast.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key)).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(new Headers(init?.headers).get('X-API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'typecast');
			const plugin = typecast({ key: 'configured' });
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
				accounts: { typecast: 'typecast-account' },
				connectLinks: false,
			}).typecast;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(api.account.subscription({})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(api.account.subscription({})).resolves.toMatchObject(
					fixture,
				);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('X-API-KEY')).toBe('' + key);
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
		const build = typecast({ key }).keyBuilder!;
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
		).resolves.toBe(key);
	},
);
it.each(['123', '!?%', 'secret+/?&'])(
	'keeps status and Retry-After without echoing the URL or location (%#)',
	async (secret) => {
		const api = createCorsair({ plugins: [typecast({ key: secret })] }).typecast
			.api;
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
		const error = await api.account.subscription({}).catch((e: unknown) => e);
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
	await expect(api.account.subscription({})).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.account.subscription({})).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.account.subscription({})).rejects.toThrow(
		'connection failed',
	);
	const start = performance.now();
	await expect(api.account.subscription({})).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.voices.get({ voice_id: '..' })).rejects.toThrow(/Invalid/);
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
	const error = await api.account.subscription({}).catch((e: unknown) => e);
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
	await expect(api.account.subscription({})).rejects.toMatchObject({
		status: 302,
	});
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const build = typecast({ key }).keyBuilder!;
	type Context = Parameters<typeof build>[0];
	await expect(
		build(
			{
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: { get_api_key: async () => 'stored' },
			} as unknown as Context,
			'endpoint',
		),
	).resolves.toBe('stored');
	expect(wire).not.toHaveBeenCalled();
});
it('enforces recommendation limits before sending text', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.voices.recommend({ query: 'hi', count: 11 }),
	).rejects.toThrow(/Invalid/);
	await expect(
		api.voices.recommend({ query: 'a'.repeat(501) }),
	).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it.each([
	['completed', null],
	['failed', 'Audio too short'],
])('preserves %s voice state and failure details', async (status, error) => {
	const voice = {
		voice_id: 'tc_demo',
		name: 'Example',
		model: 'ssfm-v30',
		source: 'instant',
		status,
		error,
		created_at: '2026-01-01T00:00:00Z',
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(voice))
		.mockResolvedValueOnce(Response.json([voice]));
	expect(await api.customVoices.get({ voice_id: 'tc_demo' })).toEqual(voice);
	expect(await api.customVoices.list({})).toEqual([voice]);
});
it('retains preview links and explicit nulls on both voice routes', async () => {
	const voice = {
		voice_id: 'tc_demo',
		voice_name: { eng: 'Example', kor: '예시' },
		voice_type: 'original',
		models: [],
		preview_url: 'https://example.org/demo.mp3',
	};
	const voiceWithoutPreview = { ...voice, preview_url: null };
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(voice))
		.mockResolvedValueOnce(Response.json([voice, voiceWithoutPreview]));
	expect(await api.voices.get({ voice_id: 'tc_demo' })).toEqual(voice);
	expect(await api.voices.list({})).toEqual([voice, voiceWithoutPreview]);
});
it('still rejects an error without voice metadata', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ error: 'unavailable' }));
	await expect(api.customVoices.get({ voice_id: 'tc_demo' })).rejects.toThrow(
		/response/,
	);
});
