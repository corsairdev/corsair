import { resolveApiKey } from './client';

// JavaScript allows non-Error rejections. Only inspect an error after this check.
function rejection(reason: unknown) {
	if (!(reason instanceof Error)) throw reason;
	return reason;
}

import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { assembled } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	teams: {
		'005e7108-c85c-41d1-a945-4a8dc58c4399': {
			id: '005e7108-c85c-41d1-a945-4a8dc58c4399',
			name: 'Support',
		},
	},
};
const api = createCorsair({ plugins: [assembled({ key })] }).assembled.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key)).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic ' + Buffer.from(key + ':').toString('base64'),
	);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'assembled');
			const plugin = assembled({ key: 'configured' });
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
				accounts: { assembled: 'assembled-account' },
				connectLinks: false,
			}).assembled;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(api.teams.list({})).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(api.teams.list({})).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('Authorization')).toBe(
					'Basic ' + Buffer.from(key + ':').toString('base64'),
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
		const api = createCorsair({ plugins: [assembled({ key: secret })] })
			.assembled.api;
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
		const error = await api.teams.list({}).catch(rejection);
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
	await expect(api.teams.list({})).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.teams.list({})).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.teams.list({})).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(api.teams.list({})).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.people.list({ limit: 501 })).rejects.toThrow(/Invalid/);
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
	const error = await api.teams.list({}).catch(rejection);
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
	await expect(api.teams.list({})).rejects.toMatchObject({ status: 302 });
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

it('enforces the 62-day activity window before dispatch', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ activities: {} }));
	const start_time = 1710000000;
	const last = start_time + 62 * 86400;
	for (const end_time of [start_time, start_time - 1, last + 1])
		await expect(api.activities.list({ start_time, end_time })).rejects.toThrow(
			/62 days/,
		);
	expect(wire).not.toHaveBeenCalled();
	await expect(
		api.activities.list({ start_time, end_time: last }),
	).resolves.toEqual({ activities: {} });
});
it('returns staffing status but strips contact and external account data', async () => {
	const id = '8ce1939e-cc6c-48e8-b0ef-a2326b562082';
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id,
			email: 'example@example.invalid',
			platforms: { api: 'internal' },
			staffable: false,
		}),
	);
	await expect(api.people.get({ id })).resolves.toEqual({
		id,
		staffable: false,
	});
});

it('waits for Retry-After before replaying a rate-limited read', async () => {
	jest.useFakeTimers();
	try {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ message: 'Too many requests' },
					{ status: 429, headers: { 'Retry-After': '2' } },
				),
			)
			.mockResolvedValueOnce(Response.json(fixture));
		const pending = api.teams.list({});
		await jest.advanceTimersByTimeAsync(1999);
		expect(wire).toHaveBeenCalledTimes(1);
		await jest.advanceTimersByTimeAsync(1);
		expect(await pending).toEqual(fixture);
		expect(wire).toHaveBeenCalledTimes(2);
		expect(String(wire.mock.calls[1]?.[0])).toBe(
			String(wire.mock.calls[0]?.[0]),
		);
	} finally {
		jest.useRealTimers();
	}
});
it('stops after three retries and returns the final rate limit', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(
			async () =>
				new Response(null, { status: 429, headers: { 'Retry-After': '0' } }),
		);
	await expect(api.teams.list({})).rejects.toMatchObject({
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
		await expect(api.teams.list({})).rejects.toMatchObject({
			status: 429,
			retryAfter: Number(wait) * 1000,
		});
		expect(wire).toHaveBeenCalledTimes(1);
	},
);
