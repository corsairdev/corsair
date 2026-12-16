import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { resolveApiKey } from './client';
import { holidayapi } from './index';
import { smoke } from './smoke';

// Promises can reject with any value. Require an Error before checking redaction.
function rejection(reason: unknown) {
	if (!(reason instanceof Error)) throw reason;
	return reason;
}

const key = 'stored+/?&';
const fixture = { status: 200, languages: [{ code: 'en', name: 'English' }] };
const api = createCorsair({ plugins: [holidayapi({ key })] }).holidayapi.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key)).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(url.searchParams.getAll('key')).toEqual([key]);
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'holidayapi');
			const plugin = holidayapi({ key: 'configured' });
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
				accounts: { holidayapi: 'holidayapi-account' },
				connectLinks: false,
			}).holidayapi;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.languages.list({ language: 'en' }),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.languages.list({ language: 'en' }),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(url.searchParams.getAll('key')).toEqual([key]);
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
		const api = createCorsair({ plugins: [holidayapi({ key: secret })] })
			.holidayapi.api;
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
		const error = await api.languages.list({ language: 'en' }).catch(rejection);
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
				{ key: '', note: '', error: { code: 'invalid_access_key' } },
				{ status: 400 },
			),
		);
	await expect(api.languages.list({ language: 'en' })).rejects.toThrow(
		'invalid_access_key',
	);
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.languages.list({ language: 'en' })).rejects.toThrow(
			/response/,
		);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.languages.list({ language: 'en' })).rejects.toThrow(
		'connection failed',
	);
	const start = performance.now();
	await expect(api.languages.list({ language: 'en' })).rejects.toThrow(
		'Invalid request',
	);
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.workdays.offset({ start: '2025-01-01', days: 0, country: 'US' }),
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
	const error = await api.languages.list({ language: 'en' }).catch(rejection);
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
	await expect(api.languages.list({ language: 'en' })).rejects.toMatchObject({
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

it('rejects invalid calendar combinations and conflicting directions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	for (const item of [
		{ day: 1 },
		{ month: 2, day: 29 },
		{ previous: true },
		{ month: 2, day: 1, previous: true, upcoming: true },
	])
		await expect(
			api.holidays.list({ country: 'GB', year: 2025, ...item }),
		).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('accepts an empty result on leap day', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ status: 200, holidays: [] }));
	expect(
		(
			await api.holidays.list({
				country: 'US,GB',
				year: 2024,
				month: 2,
				day: 29,
			})
		).holidays,
	).toEqual([]);
});

it('retains empty and populated weekend lists', async () => {
	const countries = [
		{ name: 'A', code: 'AA', weekend: [] },
		{ name: 'B', code: 'BB', weekend: [{ name: 'Friday', numeric: 5 }] },
	];
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ status: 200, countries }));
	expect((await api.countries.list({})).countries).toEqual(countries);
});
it('accepts the flat workday fields in the return property table', async () => {
	const workday = {
		date: '2025-01-03',
		weekday: { name: 'Friday', numeric: '5' },
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ status: 200, ...workday }));
	expect(
		await api.workdays.offset({ country: 'US', start: '2025-01-06', days: -1 }),
	).toEqual({ status: 200, workday });
});

it('returns informational warnings alongside successful responses', async () => {
	const payload = { status: 200, holidays: [], warning: 'Partial coverage' };
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(payload));
	expect(await api.holidays.list({ country: 'GB', year: 2026 })).toEqual(
		payload,
	);
});
