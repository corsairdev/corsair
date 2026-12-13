import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { createKeyBuilder } from './client';
import { namsor } from './index';
import { smoke } from './smoke';

// Rejections can carry arbitrary values. Accept both HTTP errors and timeout
// exceptions before checking for leaked data.
function captureError(reason: unknown) {
	if (!(reason instanceof Error || reason instanceof DOMException))
		throw reason;
	return reason;
}

const key = 'stored+/?&';
const fixture = {
	softwareNameAndVersion: 'NamSorAPIv2.0.14B01',
	softwareVersion: [2, 0, 14],
};
const api = createCorsair({ plugins: [namsor({ key })] }).namsor.api;
const openApi = createCorsair({
	plugins: [namsor({ permissions: { mode: 'open' }, key })],
}).namsor.api;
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
			if (db) await createIntegrationAndAccount(db.db, 'namsor');
			const plugin = namsor({ key: 'configured' });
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
				accounts: { namsor: 'namsor-account' },
				connectLinks: false,
			}).namsor;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(api.service.version({})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(api.service.version({})).resolves.toMatchObject(fixture);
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
	'keeps status and Retry-After without echoing the URL or request data (%#)',
	async (secret) => {
		const api = createCorsair({ plugins: [namsor({ key: secret })] }).namsor
			.api;
		const echo =
			secret + ' ' + encodeURIComponent(secret) + ' private@example.org';
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ error: echo, message: echo },
					{ status: 429, headers: { 'Retry-After': '17' } },
				),
			);
		const error = await api.service.version({}).catch(captureError);
		expect(error).toMatchObject({ status: 429, retryAfter: 17000 });
		for (const value of [
			secret,
			encodeURIComponent(secret),
			'private@example.org',
		])
			expect(String(error) + JSON.stringify(error)).not.toContain(value);
		expect(wire).toHaveBeenCalledTimes(1);
	},
);
it('reports a bad request even with empty fields', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ key: '', note: '', error: 'invalid request' },
				{ status: 400 },
			),
		);
	await expect(api.service.version({})).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.service.version({})).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.service.version({})).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(api.service.version({})).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.names.split({ name: '..' })).rejects.toThrow(/Invalid/);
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
	const error = await api.service.version({}).catch(captureError);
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
	await expect(api.service.version({})).rejects.toMatchObject({ status: 302 });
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

it('bounds billed batches and requires a country on each geo entry', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		openApi.names.splitBatch({
			personalNames: Array(101).fill({ name: 'John Smith' }),
		}),
	).rejects.toThrow(/Invalid/);
	await expect(
		openApi.names.splitGeoBatch({
			personalNames: [{ name: 'John Smith', countryIso2: 'USA' }],
		}),
	).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});

it('requires approval for names.splitBatch by default before HTTP', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.names.splitBatch({ personalNames: [{ name: 'John Smith' }] }),
	).rejects.toThrow(/permission policy|approval/i);
	expect(wire).not.toHaveBeenCalled();
});

it('requires approval for names.splitGeoBatch by default before HTTP', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.names.splitGeoBatch({
			personalNames: [{ name: 'Ricardo Dar\u00edn', countryIso2: 'AR' }],
		}),
	).rejects.toThrow(/permission policy|approval/i);
	expect(wire).not.toHaveBeenCalled();
});

it('preserves explicit permission settings', () => {
	const permissions = {
		mode: 'readonly',
		overrides: { 'names.splitBatch': 'deny' },
		accounts: { restricted: 'strict' },
	} as const;
	expect(namsor({ permissions }).options?.permissions).toEqual(permissions);
});

it('preserves the timeout classification without transport details', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new DOMException(key, 'TimeoutError'));
	await expect(api.service.version({})).rejects.toMatchObject({
		name: 'TimeoutError',
		message: 'Namsor request timed out',
	});
});

it('preserves a timeout while reading the response without exposing transport details', async () => {
	const body = new ReadableStream({
		start(controller) {
			controller.error(new DOMException(key, 'TimeoutError'));
		},
	});
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
	const error = await api.service.version({}).catch(captureError);
	expect(error).toMatchObject({ name: 'TimeoutError' });
	expect(String(error) + JSON.stringify(error)).not.toContain(key);
});
