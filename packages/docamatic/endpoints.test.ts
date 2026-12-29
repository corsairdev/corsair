import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { createKeyBuilder } from './client';
import { docamatic } from './index';
import { smoke } from './smoke';

// A rejected promise can carry a non-Error value. Require an Error before
// checking its status or whether its message leaked request data.
function captureError(reason: unknown) {
	if (!(reason instanceof Error)) throw reason;
	return reason;
}

const key = 'stored+/?&';
const fixture = {
	production: { limit: 1000, used: 250, remaining: 750 },
	test: { limit: 1000, used: 0, remaining: 1000 },
};
const api = createCorsair({
	plugins: [docamatic({ key, permissions: { mode: 'open' } })],
}).docamatic.api;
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
			if (db) await createIntegrationAndAccount(db.db, 'docamatic');
			const plugin = docamatic({ key: 'configured' });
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
				accounts: { docamatic: 'docamatic-account' },
				connectLinks: false,
			}).docamatic;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(api.credits.get({})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(api.credits.get({})).resolves.toMatchObject(fixture);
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
it.each([
	undefined,
	{ get_api_key: async () => null },
	{ get_api_key: async () => '' },
])('fails closed on older SDKs and other tenants', async (keys) => {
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
});
it.each(['123', '!?%', 'secret+/?&'])(
	'keeps status and Retry-After without echoing the URL or location (%#)',
	async (secret) => {
		const api = createCorsair({ plugins: [docamatic({ key: secret })] })
			.docamatic.api;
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
		const error = await api.credits.get({}).catch(captureError);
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
	await expect(api.credits.get({})).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.credits.get({})).rejects.toThrow(/response/);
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
	await expect(api.credits.get({})).rejects.toThrow('connection failed');
	await expect(api.credits.get({})).rejects.toThrow('Invalid request');
	expect(cancel).toHaveBeenCalledTimes(1);
});
it('distinguishes an interrupted response from malformed JSON', async () => {
	const stream = new ReadableStream<Uint8Array>({
		start(controller) {
			controller.error(new Error(key));
		},
	});
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(stream));
	await expect(api.credits.get({})).rejects.toThrow(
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
	await expect(api.credits.get({})).resolves.toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(2);
	await expect(api.credits.get({})).rejects.toMatchObject({ status: 429 });
	expect(wire).toHaveBeenCalledTimes(3);
	await expect(api.credits.get({})).rejects.toMatchObject({ status: 429 });
	expect(wire).toHaveBeenCalledTimes(5);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.documents.merge({ files: [] })).rejects.toThrow(/Invalid/);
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
	const error = await api.credits.get({}).catch(captureError);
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
	await expect(api.credits.get({})).rejects.toMatchObject({ status: 302 });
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

it('does not replay an ambiguous submission', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 503 }));
	await expect(
		api.documents.generate({
			source: '<h1>Invoice</h1>',
			media: 'print',
			format: 'A4',
			margin_top: 2,
			test: true,
		}),
	).rejects.toMatchObject({ status: 503 });
	expect(wire).toHaveBeenCalledTimes(1);
});

it('requires approval before any destructive request by default', async () => {
	const client = createCorsair({ plugins: [docamatic({ key })] }).docamatic.api;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected HTTP request'));
	await expect(
		client.documents.generate({
			source: '<h1>Invoice</h1>',
			media: 'print',
			format: 'A4',
			margin_top: 2,
			test: true,
		}),
	).rejects.toThrow(/permission policy|approval/i);
	await expect(
		client.images.generate({
			source: 'https://example.org',
			file_type: 'png',
			full_page: true,
			test: true,
		}),
	).rejects.toThrow(/permission policy|approval/i);
	await expect(
		client.templates.generate({
			template: 'conference_badge',
			file_type: 'pdf',
			data: { first_name: 'Alex', attendee_type: 'Speaker' },
			test: true,
		}),
	).rejects.toThrow(/permission policy|approval/i);
	await expect(
		client.documents.writeText({
			source: 'https://example.org/form.pdf',
			text: [{ text_value: 'Draft', text_x: 18, text_y: 100, font_size: 24 }],
			test: true,
		}),
	).rejects.toThrow(/permission policy|approval/i);
	await expect(
		client.documents.merge({
			files: [
				'https://example.org/first.pdf',
				'https://example.org/second.pdf',
			],
			test: true,
		}),
	).rejects.toThrow(/permission policy|approval/i);
	expect(wire).not.toHaveBeenCalled();
});
