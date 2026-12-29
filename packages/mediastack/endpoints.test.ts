import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { createKeyBuilder } from './auth';
import { mediastack } from './index';
import { smoke } from './smoke';

// Promise rejection values can be arbitrary. Assert the public error shape
// in each test before relying on its fields.
function rejection(reason: unknown) {
	return reason;
}
const key = 'stored+/?&';
const fixture = {
	pagination: { limit: 5, offset: 10, count: 1, total: 42 },
	data: [
		{
			title: 'New solar park',
			url: 'https://example.org/news',
			published_at: '2025-01-01T13:00:00Z',
			author: null,
			image: null,
		},
	],
};
const api = createCorsair({ plugins: [mediastack({ key })] }).mediastack.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key)).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'mediastack');
			const plugin = mediastack({ key: 'configured' });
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
				accounts: { mediastack: 'mediastack-account' },
				connectLinks: false,
			}).mediastack;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.news.list({
					keywords: 'solar power',
					countries: 'us,-gb',
					limit: 5,
					offset: 10,
				}),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.news.list({
						keywords: 'solar power',
						countries: 'us,-gb',
						limit: 5,
						offset: 10,
					}),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(url.searchParams.getAll('access_key')).toEqual([key]);
			}
		} finally {
			db?.cleanup();
		}
	},
);
it.each([undefined, { get_api_key: async () => '' }])(
	'fails closed on older SDKs and other tenants',
	async (keys) => {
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
	},
);
it.each(['123', '!?%', 'secret+/?&'])(
	'keeps status and Retry-After without echoing the URL or location (%#)',
	async (secret) => {
		const api = createCorsair({ plugins: [mediastack({ key: secret })] })
			.mediastack.api;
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
		const error = await api.news
			.list({
				keywords: 'solar power',
				countries: 'us,-gb',
				limit: 5,
				offset: 10,
			})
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
it('preserves a documented reason alongside empty fields', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ key: '', note: '', error: { code: 'invalid_access_key' } },
				{ status: 400 },
			),
		);
	await expect(
		api.news.list({
			keywords: 'solar power',
			countries: 'us,-gb',
			limit: 5,
			offset: 10,
		}),
	).rejects.toThrow('invalid_access_key');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(
			api.news.list({
				keywords: 'solar power',
				countries: 'us,-gb',
				limit: 5,
				offset: 10,
			}),
		).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(
		api.news.list({
			keywords: 'solar power',
			countries: 'us,-gb',
			limit: 5,
			offset: 10,
		}),
	).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(
		api.news.list({
			keywords: 'solar power',
			countries: 'us,-gb',
			limit: 5,
			offset: 10,
		}),
	).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.news.list({ date: '2025-02-29' })).rejects.toThrow(
		/Invalid/,
	);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects a 200 error envelope even alongside result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			...fixture,
			success: false,
			error: { code: 104, type: 'usage_limit_reached', info: key },
		}),
	);
	const error = await api.news
		.list({
			keywords: 'solar power',
			countries: 'us,-gb',
			limit: 5,
			offset: 10,
		})
		.catch(rejection);
	expect(String(error)).toContain('usage_limit_reached');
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
		api.news.list({
			keywords: 'solar power',
			countries: 'us,-gb',
			limit: 5,
			offset: 10,
		}),
	).rejects.toMatchObject({ status: 302 });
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

it('encodes historical filters and accepts empty pages', async () => {
	const result = {
		pagination: { count: 0, total: 0, limit: 10, offset: 0 },
		data: [],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(result));
	expect(
		await api.news.list({
			date: '2024-02-29,2024-03-01',
			sort: 'popularity',
			only_with_image: false,
		}),
	).toEqual(result);
	const query = new URL(String(wire.mock.calls[0]![0])).searchParams;
	expect(query.get('date')).toBe('2024-02-29,2024-03-01');
	expect(query.get('only_with_image')).toBe('false');
});
it('validates page limits, search terms and date ordering', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.news.list({ limit: 101 })).rejects.toThrow(/Invalid/);
	await expect(
		api.news.list({ date: '2026-05-01,2025-05-01' }),
	).rejects.toThrow(/Invalid/);
	await expect(api.sources.search({ search: ' ' })).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});

const periods = [
	'today',
	'thisweek',
	'thismonth',
	'last7days',
	'last30days',
	'last3months',
	'yeartodate',
];
it.each(periods)('sends the named news period %s unchanged', async (date) => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	await api.news.list({ date });
	expect(new URL(String(wire.mock.calls[0]![0])).searchParams.get('date')).toBe(
		date,
	);
});
it('rejects unsupported periods and mixed ranges before fetching', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	for (const date of ['yesterday', 'today,2026-01-01', 'last7days,today'])
		await expect(api.news.list({ date })).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});

it('lists every supported period when a date fails validation', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.news.list({ date: 'yesterday' })).rejects.toThrow(
		periods.join(', '),
	);
	expect(wire).not.toHaveBeenCalled();
});
