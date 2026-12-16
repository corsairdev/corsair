import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { createKeyBuilder } from './auth';
import { apitemplate } from './index';
import { smoke } from './smoke';

// Promise rejection values can be arbitrary. Assert the public error shape
// in each test before relying on its fields.
function rejection(reason: unknown) {
	return reason;
}
const key = 'stored+/?&';
const fixture = {
	status: 'success',
	api_quota: 1000,
	api_remaining: 900,
	api_used: '100.00',
};
const api = createCorsair({
	plugins: [apitemplate({ key, permissions: { mode: 'open' } })],
}).apitemplate.api;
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
			if (db) await createIntegrationAndAccount(db.db, 'apitemplate');
			const plugin = apitemplate({ key: 'configured' });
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
				accounts: { apitemplate: 'apitemplate-account' },
				connectLinks: false,
			}).apitemplate;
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
				expect(new Headers(init?.headers).get('X-API-KEY')).toBe('' + key);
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
	const build = createKeyBuilder(key);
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
});
it.each(['123', '!?%', 'secret+/?&'])(
	'keeps status and Retry-After without echoing the URL or location (%#)',
	async (secret) => {
		const api = createCorsair({ plugins: [apitemplate({ key: secret })] })
			.apitemplate.api;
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
		const error = await api.account.get({}).catch(rejection);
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
it('cancels oversized diagnostics without exposing transport errors', async () => {
	const cancel = jest.fn();
	const stream = new ReadableStream<Uint8Array>({
		start(controller) {
			controller.enqueue(new Uint8Array(16385));
		},
		cancel,
	});
	jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response(stream, { status: 400 }));
	await expect(api.account.get({})).rejects.toThrow('connection failed');
	await expect(api.account.get({})).rejects.toThrow('Invalid request');
	expect(cancel).toHaveBeenCalledTimes(1);
});
it('distinguishes an interrupted response from malformed JSON', async () => {
	const stream = new ReadableStream<Uint8Array>({
		start(controller) {
			controller.error(new Error(key));
		},
	});
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(stream));
	await expect(api.account.get({})).rejects.toThrow(
		'connection failed or timed out',
	);
});
it('retries a short read throttle once but never an exhausted quota', async () => {
	const throttle = (message: string) =>
		Response.json(
			{ message },
			{ status: 429, headers: { 'Retry-After': '0' } },
		);
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(throttle('Too many requests'))
		.mockResolvedValueOnce(Response.json(fixture))
		.mockResolvedValueOnce(throttle('Monthly quota exceeded'))
		.mockResolvedValueOnce(throttle('Too many requests'))
		.mockResolvedValueOnce(throttle('Too many requests'));
	await expect(api.account.get({})).resolves.toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(2);
	await expect(api.account.get({})).rejects.toMatchObject({ status: 429 });
	expect(wire).toHaveBeenCalledTimes(3);
	await expect(api.account.get({})).rejects.toMatchObject({ status: 429 });
	expect(wire).toHaveBeenCalledTimes(5);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.pdf.fromHtml({ body: 'test', expiration: 0 }),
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
	const error = await api.account.get({}).catch(rejection);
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
	const build = createKeyBuilder(key);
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

it('does not replay an ambiguous submission', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 503 }));
	await expect(
		api.pdf.fromTemplate({
			data: { company_name: 'Acme', amount: '$500' },
			expiration: 60,
			template_id: '004271e0ee394',
		}),
	).rejects.toMatchObject({ status: 503 });
	expect(wire).toHaveBeenCalledTimes(1);
});

it('requires approval before any destructive request by default', async () => {
	const client = createCorsair({ plugins: [apitemplate({ key })] }).apitemplate
		.api;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected HTTP request'));
	await expect(
		client.pdf.fromTemplate({
			data: { company_name: 'Acme', amount: '$500' },
			expiration: 60,
			template_id: '004271e0ee394',
		}),
	).rejects.toThrow(/permission policy|approval/i);
	await expect(
		client.images.generate({
			overrides: [{ name: 'title', text: 'Hello' }],
			expiration: 60,
			template_id: '12577b29420496',
		}),
	).rejects.toThrow(/permission policy|approval/i);
	await expect(
		client.pdf.fromHtml({ body: '<h1>Receipt</h1>', expiration: 60 }),
	).rejects.toThrow(/permission policy|approval/i);
	await expect(
		client.pdf.fromMarkdown({ body: '# Receipt', expiration: 60 }),
	).rejects.toThrow(/permission policy|approval/i);
	await expect(
		client.pdf.fromUrl({ url: 'https://example.org', expiration: 60 }),
	).rejects.toThrow(/permission policy|approval/i);
	await expect(
		client.pdf.merge({
			urls: ['https://example.org/one.pdf', 'https://example.org/two.pdf'],
			expiration: 60,
		}),
	).rejects.toThrow(/permission policy|approval/i);
	expect(wire).not.toHaveBeenCalled();
});

it('rejects template data and overrides that would lose JSON keys', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const data = JSON.parse('{"__proto__":"value"}');
	const template = { template_id: 'invoice', expiration: 60 };
	await expect(api.pdf.fromTemplate({ ...template, data })).rejects.toThrow(
		/unsupported JSON key/,
	);
	await expect(
		api.pdf.fromMarkdown({
			body: 'Hello',
			expiration: 60,
			data: { nested: data },
		}),
	).rejects.toThrow(/unsupported JSON key/);
	await expect(
		api.images.generate({
			...template,
			overrides: [{ name: 'title', ...data }],
		}),
	).rejects.toThrow(/unsupported JSON key/);
	expect(wire).not.toHaveBeenCalled();
});
it.each(['DEFAULT', 'SERVER_ERROR'])(
	'honors %s retries only for reads',
	async (name) => {
		const handler = jest.fn(async () => ({
			maxRetries: 1,
			headersRetryAfterMs: 1,
		}));
		const client = createCorsair({
			plugins: [
				apitemplate({
					key,
					permissions: { mode: 'open' },
					errorHandlers: { [name]: { match: () => true, handler } },
				}),
			],
		}).apitemplate.api;
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 503 }))
			.mockResolvedValueOnce(new Response(null, { status: 503 }))
			.mockResolvedValueOnce(Response.json(fixture));
		await expect(
			client.pdf.fromTemplate({
				template_id: 'invoice',
				expiration: 60,
				data: {},
			}),
		).rejects.toMatchObject({ status: 503 });
		expect(wire).toHaveBeenCalledTimes(1);
		expect(handler).toHaveBeenCalledTimes(1);
		await expect(client.account.get({})).resolves.toMatchObject(fixture);
		expect(wire).toHaveBeenCalledTimes(3);
		expect(handler).toHaveBeenCalledTimes(2);
	},
);

it('checks shared objects once before rejecting unknown fields', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const read = jest.fn(() => 1);
	const leaf = Object.defineProperty({}, 'value', {
		get: read,
		enumerable: true,
	});
	let extra: object = leaf;
	for (let i = 0; i < 8; i++) extra = { left: extra, right: extra };
	const args = { url: 'https://example.org', expiration: 60, extra };
	await expect(api.pdf.fromUrl(args)).rejects.toThrow(/unknown fields/);
	expect(read).toHaveBeenCalledTimes(1);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects a cycle before a render', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const extra: Record<string, unknown> = {};
	extra.self = extra;
	const args = { url: 'https://example.org', expiration: 60, extra };
	await expect(api.pdf.fromUrl(args)).rejects.toThrow(/unsupported JSON key/);
	expect(wire).not.toHaveBeenCalled();
});
