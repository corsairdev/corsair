import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { resolveApiKey } from './client';
import { eledopdf } from './index';
import { smoke } from './smoke';

// Promises can reject with any value. Require an Error before checking redaction.
function rejection(reason: unknown) {
	if (!(reason instanceof Error)) throw reason;
	return reason;
}

const key = 'stored+/?&';
const fixture = {
	templates: [{ id: 'invoice', name: 'Invoice', version: 1 }],
	total: 1,
};
const api = createCorsair({
	plugins: [eledopdf({ key, permissions: { mode: 'open' } })],
}).eledopdf.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key)).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(new Headers(init?.headers).get('Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'eledopdf');
			const plugin = eledopdf({ key: 'configured' });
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
				accounts: { eledopdf: 'eledopdf-account' },
				connectLinks: false,
			}).eledopdf;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.templates.list({ scope: 'Mine', page: 1, limit: 10 }),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.templates.list({ scope: 'Mine', page: 1, limit: 10 }),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('Api-Key')).toBe('' + key);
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
});
it.each(['123', '!?%', 'secret+/?&'])(
	'keeps status and Retry-After without echoing the URL or location (%#)',
	async (secret) => {
		const api = createCorsair({ plugins: [eledopdf({ key: secret })] }).eledopdf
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
		const error = await api.templates
			.list({ scope: 'Mine', page: 1, limit: 10 })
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
it('keeps the HTTP reason without echoing provider text', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ key: '', note: '', error: 'invalid request' },
				{ status: 400 },
			),
		);
	await expect(
		api.templates.list({ scope: 'Mine', page: 1, limit: 10 }),
	).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(
			api.templates.list({ scope: 'Mine', page: 1, limit: 10 }),
		).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(
		api.templates.list({ scope: 'Mine', page: 1, limit: 10 }),
	).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(
		api.templates.list({ scope: 'Mine', page: 1, limit: 10 }),
	).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.templates.getSchema({ template_id: '..' })).rejects.toThrow(
		/Invalid/,
	);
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
	const error = await api.templates
		.list({ scope: 'Mine', page: 1, limit: 10 })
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
		api.templates.list({ scope: 'Mine', page: 1, limit: 10 }),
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

it('cancels an oversized PDF and reports the limit without replaying generation', async () => {
	const cancel = jest.fn(async () => {
		throw new Error(key);
	});
	// Reuse a single buffer to cross the limit by one byte without a large allocation.
	const chunk = new Uint8Array(1024 * 1024);
	chunk.set(Buffer.from('%PDF-'));
	const stream = new ReadableStream<Uint8Array>({
		start(controller) {
			for (let i = 0; i < 25; i++) controller.enqueue(chunk);
			controller.enqueue(new Uint8Array(1));
		},
		cancel,
	});
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(stream, {
				headers: { 'Content-Type': 'application/pdf; version=1.7' },
			}),
		);
	await expect(
		api.documents.generate({ templateId: 'invoice', file: null }),
	).rejects.toThrow(
		/^Eledo PDF exceeds the 25 MiB download limit\. Generation may already have used quota\.$/,
	);
	expect(cancel).toHaveBeenCalledTimes(1);
	expect(wire).toHaveBeenCalledTimes(1);
	expect(wire.mock.calls[0]?.[1]?.method).toBe('POST');
});

it('does not replay an ambiguous submission', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 503 }));
	await expect(
		api.documents.generate({ templateId: 'invoice', file: { name: 'Demo' } }),
	).rejects.toMatchObject({ status: 503 });
	expect(wire).toHaveBeenCalledTimes(1);
});

it('omits the version segment for the current schema', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ schema: [] }));
	await api.templates.getSchema({ template_id: 'invoice' });
	expect(String(wire.mock.calls[0]![0])).toBe(
		'https://eledo.online/api/RESTv1/Schema/invoice',
	);
});
it('rejects mislabeled data and Create File errors', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response('error', { headers: { 'Content-Type': 'application/pdf' } }),
		)
		.mockResolvedValueOnce(
			Response.json({ url: 'https://example.org', errors: ['invalid'] }),
		);
	await expect(
		api.documents.generate({ templateId: 'invoice', file: null }),
	).rejects.toThrow(/response/);
	await expect(
		api.documents.createFile({ templateId: 'invoice', file: null }),
	).rejects.toThrow(/response/);
});

it('requires approval before any destructive request by default', async () => {
	const client = createCorsair({ plugins: [eledopdf({ key })] }).eledopdf.api;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected HTTP request'));
	await expect(
		client.documents.generate({
			templateId: 'invoice',
			file: { name: 'Demo' },
		}),
	).rejects.toThrow(/permission policy|approval/i);
	await expect(
		client.documents.createFile({
			templateId: 'invoice',
			file: null,
			temporary: true,
		}),
	).rejects.toThrow(/permission policy|approval/i);
	expect(wire).not.toHaveBeenCalled();
});
