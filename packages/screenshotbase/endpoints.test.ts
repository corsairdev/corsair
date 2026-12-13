import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { screenshotbase } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	quotas: { month: { total: 300, used: 72, remaining: 228 } },
	plan: { name: 'free', status: 'active' },
};
const api = createCorsair({
	plugins: [screenshotbase({ key, permissions: { mode: 'open' } })],
}).screenshotbase.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key)).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(new Headers(init?.headers).get('apikey')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'screenshotbase');
			const plugin = screenshotbase({ key: 'configured' });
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
				accounts: { screenshotbase: 'screenshotbase-account' },
				connectLinks: false,
			}).screenshotbase;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(api.account.quota({})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(api.account.quota({})).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('apikey')).toBe('' + key);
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
		const build = screenshotbase({ key }).keyBuilder!;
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
		const api = createCorsair({ plugins: [screenshotbase({ key: secret })] })
			.screenshotbase.api;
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
		const error = await api.account.quota({}).catch((e: unknown) => e);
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
	await expect(api.account.quota({})).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.account.quota({})).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.account.quota({})).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(api.account.quota({})).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.jobs.list({ limit: 101 })).rejects.toThrow(/Invalid/);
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
	const error = await api.account.quota({}).catch((e: unknown) => e);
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
	await expect(api.account.quota({})).rejects.toMatchObject({ status: 302 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const build = screenshotbase({ key }).keyBuilder!;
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
it('returns a failed job without exposing provider messages', async () => {
	const failed = {
		...{
			job_id: '631442883836252160',
			status: 'queued',
			format: 'png',
			sandbox: false,
			quota: { charged: 1, refunded: 0 },
			links: {
				self: 'https://api.screenshotbase.com/v1/jobs/631442883836252160',
				result: null,
			},
		},
		status: 'failed',
		error: { status: 424, code: 'target_unreachable', message: key },
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(failed));
	expect((await api.jobs.get({ job_id: failed.job_id })).error).toEqual({
		status: 424,
		code: 'target_unreachable',
	});
});
it('refuses embedded credentials and invalid idempotency keys', async () => {
	const args = {
		url: 'https://example.org/',
		idempotencyKey: 'bad key',
		format: 'png' as const,
	};
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.jobs.createHosted(args)).rejects.toThrow(/Invalid/);
	await expect(
		api.jobs.createHosted({
			...args,
			idempotencyKey: 'good',
			url: 'https://user@example.org',
		}),
	).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});

it('rejects malformed URLs without exposing input or contacting the provider', async () => {
	const url = 'https://[private-input';
	const wire = jest.spyOn(globalThis, 'fetch');
	const error = await api.jobs
		.createHosted({ url, format: 'png', idempotencyKey: 'test' })
		.catch((reason: unknown) => reason);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).toContain('Invalid');
	expect(String(error) + JSON.stringify(error)).not.toContain('private-input');
	expect(wire).not.toHaveBeenCalled();
});

it.each(['height', 'pages'])(
	'preserves PDF truncation by %s in get and list',
	async (pdf_truncated) => {
		const job = {
			job_id: '631442883836252160',
			status: 'completed',
			format: 'pdf',
			sandbox: true,
			quota: {},
			links: {},
			result: { pdf_truncated },
		};
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(job))
			.mockResolvedValueOnce(Response.json({ data: [job], has_more: false }));
		expect((await api.jobs.get({ job_id: job.job_id })).result).toEqual(
			job.result,
		);
		expect((await api.jobs.list({})).data[0]?.result).toEqual(job.result);
	},
);
