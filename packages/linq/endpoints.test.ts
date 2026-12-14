import { resolveApiKey } from './client';

// JavaScript allows non-Error rejections. Only inspect an error after this check.
function rejection(reason: unknown) {
	if (!(reason instanceof Error)) throw reason;
	return reason;
}

import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { linq } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = { phone_numbers: [] };
const api = createCorsair({ plugins: [linq({ key })] }).linq.api;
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
			if (db) await createIntegrationAndAccount(db.db, 'linq');
			const plugin = linq({ key: 'configured' });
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
				accounts: { linq: 'linq-account' },
				connectLinks: false,
			}).linq;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(api.phoneNumbers.list({})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(api.phoneNumbers.list({})).resolves.toMatchObject(fixture);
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
		const api = createCorsair({ plugins: [linq({ key: secret })] }).linq.api;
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
		const error = await api.phoneNumbers.list({}).catch(rejection);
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
	await expect(api.phoneNumbers.list({})).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.phoneNumbers.list({})).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.phoneNumbers.list({})).rejects.toThrow('connection failed');

	await expect(api.phoneNumbers.list({})).rejects.toThrow('Invalid request');
});
it('rejects a 200 error envelope even alongside result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			...fixture,
			success: false,
			error: { code: 400, type: 'request_failed', info: key },
		}),
	);
	const error = await api.phoneNumbers.list({}).catch(rejection);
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
	await expect(api.phoneNumbers.list({})).rejects.toMatchObject({
		status: 302,
	});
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
		plugins: [linq({ key, permissions: { mode: 'readonly' } })],
	}).linq.api;
	await expect(
		readonly.messages.send({
			'Idempotency-Key': 'request-1234',
			body: {
				to: ['+12025550120'],
				message: { parts: [{ type: 'text', value: 'Order ready' }] },
			},
		}),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('does not retry an ambiguous mutation', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}, { status: 503 }));
	const open = createCorsair({
		plugins: [linq({ key, permissions: { mode: 'open' } })],
	}).linq.api;
	await expect(
		open.messages.send({
			'Idempotency-Key': 'request-1234',
			body: {
				to: ['+12025550120'],
				message: { parts: [{ type: 'text', value: 'Order ready' }] },
			},
		}),
	).rejects.toMatchObject({ status: 503 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('rejects extra fields before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const open = createCorsair({
		plugins: [linq({ key, permissions: { mode: 'open' } })],
	}).linq.api;
	const valid: Parameters<typeof open.messages.send>[0] = {
		'Idempotency-Key': 'request-1234',
		body: {
			to: ['+12025550120'],
			message: { parts: [{ type: 'text', value: 'Order ready' }] },
		},
	};
	const request = { ...valid, extra: true };
	await expect(open.messages.send(request)).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('retries temporary rate limits once when the next attempt succeeds', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({}, { status: 429, headers: { 'Retry-After': '0' } }),
		)
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.phoneNumbers.list({})).toMatchObject(fixture);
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
	const error = await api.phoneNumbers.list({}).catch(rejection);
	expect(error).toEqual(new Error('Linq connection failed or timed out'));
	expect(String(error)).not.toContain(key);
	expect(wire).toHaveBeenCalledTimes(1);
});
it('treats malformed JSON from a complete response as an invalid response', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response('{"private":"' + key));
	await expect(api.phoneNumbers.list({})).rejects.toEqual(
		new Error('Invalid Linq phoneNumbers.list response'),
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
	await expect(api.phoneNumbers.list({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 1000,
	});
	expect(wire).toHaveBeenCalledTimes(1);
});
