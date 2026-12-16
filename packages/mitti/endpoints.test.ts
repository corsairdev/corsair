import { resolveApiKey } from './client';

// JavaScript allows non-Error rejections. Only inspect an error after this check.
function rejection(reason: unknown) {
	if (!(reason instanceof Error)) throw reason;
	return reason;
}

import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { mitti } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	assets: [
		{
			id: 'asset_123',
			code: 'DEMO-123',
			state: 'ASSET_STATE_ACTIVE',
			site: null,
			type: { type_id: 'type_123', name: 'Pump' },
		},
	],
	next_page_token: 'cursor',
};
const api = createCorsair({ plugins: [mitti({ key })] }).mitti.api;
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
			if (db) await createIntegrationAndAccount(db.db, 'mitti');
			const plugin = mitti({ key: 'configured' });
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
				accounts: { mitti: 'mitti-account' },
				connectLinks: false,
			}).mitti;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(api.assets.list({ page_size: 5 })).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(api.assets.list({ page_size: 5 })).resolves.toMatchObject(
					fixture,
				);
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
		const api = createCorsair({ plugins: [mitti({ key: secret })] }).mitti.api;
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
		const error = await api.assets.list({ page_size: 5 }).catch(rejection);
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
	await expect(api.assets.list({ page_size: 5 })).rejects.toThrow(
		'Invalid request',
	);
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.assets.list({ page_size: 5 })).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.assets.list({ page_size: 5 })).rejects.toThrow(
		'connection failed',
	);
	const start = performance.now();
	await expect(api.assets.list({ page_size: 5 })).rejects.toThrow(
		'Invalid request',
	);
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.assets.get({ id: '..' })).rejects.toThrow(/Invalid/);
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
	const error = await api.assets.list({ page_size: 5 }).catch(rejection);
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
	await expect(api.assets.list({ page_size: 5 })).rejects.toMatchObject({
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

it('passes the cursor in a JSON body with the same search criteria', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ assets: [], next_page_token: '' }));
	const page = { page_size: 100, search: 'Pump', page_token: 'abc+/?==' };
	await expect(api.assets.list(page)).resolves.toEqual({
		assets: [],
		next_page_token: '',
	});
	const [target, init] = wire.mock.calls[0]!;
	expect(new URL(String(target)).search).toBe('');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual(page);
});
it('excludes files and custom field values even when present', async () => {
	const asset = { id: 'asset_123', site: null };
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			asset: {
				...asset,
				media: [{ url: key }],
				fields: [{ string_value: key }],
				profile_image: { url: key },
			},
		}),
	);
	await expect(api.assets.get({ id: asset.id })).resolves.toEqual({ asset });
});
it('rejects oversized pages before making a request', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.types.list({ page_size: 101 })).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});

it.each([
	[{ 'Retry-After': '2', 'x-ratelimit-reset': '28' }, 2000],
	[{ 'x-ratelimit-reset': '20' }, 20000],
	[{ 'x-ratelimit-reset': '-2' }, 1000],
	[{ 'x-ratelimit-reset': '1.5' }, 1000],
] as const)(
	'waits for the effective rate limit before retrying (%#)',
	async (headers, delay) => {
		jest.useFakeTimers();
		try {
			const wire = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(
					Response.json(
						{ message: 'Too many requests' },
						{ status: 429, headers },
					),
				)
				.mockResolvedValueOnce(Response.json(fixture));
			const pending = api.assets.list({ page_size: 5 });
			await jest.advanceTimersByTimeAsync(delay - 1);
			expect(wire).toHaveBeenCalledTimes(1);
			await jest.advanceTimersByTimeAsync(1);
			expect(await pending).toEqual(fixture);
			expect(wire.mock.calls[1]?.[1]?.body).toBe(
				JSON.stringify({ page_size: 5 }),
			);
			expect(wire).toHaveBeenCalledTimes(2);
			expect(String(wire.mock.calls[1]?.[0])).toBe(
				String(wire.mock.calls[0]?.[0]),
			);
		} finally {
			jest.useRealTimers();
		}
	},
);
it('stops after three retries and returns the final rate limit', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(
			async () =>
				new Response(null, { status: 429, headers: { 'Retry-After': '0' } }),
		);
	await expect(api.assets.list({ page_size: 5 })).rejects.toMatchObject({
		status: 429,
		retryAfter: 0,
	});
	expect(wire).toHaveBeenCalledTimes(4);
});
it.each([
	['Daily limit reached', '0'],
	['Too many requests', '90'],
	['x'.repeat(17000), '0'],
])(
	'does not retry exhausted, long or unclassified limits (%#)',
	async (message, wait) => {
		const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response(message, {
				status: 429,
				headers: { 'Retry-After': wait },
			}),
		);
		await expect(api.assets.list({ page_size: 5 })).rejects.toMatchObject({
			status: 429,
			retryAfter: Number(wait) * 1000,
		});
		expect(wire).toHaveBeenCalledTimes(1);
	},
);

it('returns the reset delay without waiting beyond the retry budget', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 429,
			headers: { 'x-ratelimit-reset': '45' },
		}),
	);
	await expect(api.assets.list({ page_size: 5 })).rejects.toMatchObject({
		status: 429,
		retryAfter: 45000,
	});
	expect(wire).toHaveBeenCalledTimes(1);
});
