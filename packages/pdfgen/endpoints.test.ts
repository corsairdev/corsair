import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { pdfgen } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	data: { id: 'clx123', plan: 'starter', usage: { used: 42, limit: 1000 } },
};
const api = createCorsair({
	plugins: [pdfgen({ key, permissions: { mode: 'open' } })],
}).pdfgen.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key)).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'pdfgen');
			const plugin = pdfgen({ key: 'configured' });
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
				accounts: { pdfgen: 'pdfgen-account' },
				connectLinks: false,
			}).pdfgen;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(api.account.get({})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(api.account.get({})).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
				expect(url.toString()).not.toContain(encodeURIComponent(key));
			}
		} finally {
			db?.cleanup();
		}
	},
);
it.each([
	undefined,
	{ get_api_key: async () => null },
	{ get_api_key: async () => '' },
])('fails closed on older SDKs and other tenants', async (keys) => {
	const build = pdfgen({ key }).keyBuilder!;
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
});
it.each(['123', '!?%', 'secret+/?&'])(
	'keeps status and Retry-After without echoing the URL or location (%#)',
	async (secret) => {
		const api = createCorsair({ plugins: [pdfgen({ key: secret })] }).pdfgen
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
		const error = await api.account.get({}).catch((e: unknown) => e);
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
it('keeps the HTTP reason without echoing provider text', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ key: '', note: '', error: 'invalid request' },
				{ status: 400 },
			),
		);
	await expect(api.account.get({})).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.account.get({})).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.account.get({})).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(api.account.get({})).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.pdf.fromPrompt({
			prompt: 'short',
			export_type: 'url',
			expiry_time: 15,
		}),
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
	const error = await api.account.get({}).catch((e: unknown) => e);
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
	await expect(api.account.get({})).rejects.toMatchObject({ status: 302 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const build = pdfgen({ key }).keyBuilder!;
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

it('does not replay an ambiguous submission', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 503 }));
	await expect(
		api.pdf.fromTemplate({
			template_id: 'clx123',
			data: { title: 'Invoice' },
			export_type: 'url',
			expiry_time: 60,
			format: 'Letter',
		}),
	).rejects.toMatchObject({ status: 503 });
	expect(wire).toHaveBeenCalledTimes(1);
});

it('rejects ambiguous render sources before spending credits', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const args = {
		markdown: 'Report',
		html: '<p>Report</p>',
		export_type: 'url' as const,
		expiry_time: 10,
	};
	await expect(api.pdf.fromHtml(args)).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});

it('requires approval before spending credits by default', async () => {
	const client = createCorsair({ plugins: [pdfgen({ key })] });
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ url: 'https://example.org/doc.pdf' }),
		);
	await expect(
		client.pdfgen.api.pdf.fromMarkdown({
			markdown: 'Report',
			export_type: 'url',
			expiry_time: 10,
		}),
	).rejects.toThrow(/permission policy|approval/i);
	expect(wire).not.toHaveBeenCalled();
});
it('keeps indentation and final line breaks on an authorized render', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ url: 'https://example.org/doc.pdf' }),
		);
	const markdown = '    code\n';
	await api.pdf.fromMarkdown({ markdown, export_type: 'url', expiry_time: 10 });
	expect(JSON.parse(String(wire.mock.calls[0]![1]?.body)).markdown).toBe(
		markdown,
	);
});
