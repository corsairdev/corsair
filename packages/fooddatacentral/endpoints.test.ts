import { resolveApiKey } from './client';

// JavaScript allows non-Error rejections. Only inspect an error after this check.
function rejection(reason: unknown) {
	if (!(reason instanceof Error)) throw reason;
	return reason;
}

import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { fooddatacentral } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	totalHits: 1,
	currentPage: 1,
	totalPages: 1,
	foods: [
		{
			fdcId: 123,
			description: 'Cheddar cheese',
			foodNutrients: [{ nutrientName: 'Protein', value: 23, unitName: 'G' }],
		},
	],
};
const api = createCorsair({ plugins: [fooddatacentral({ key })] })
	.fooddatacentral.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key)).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'fooddatacentral');
			const plugin = fooddatacentral({ key: 'configured' });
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
				accounts: { fooddatacentral: 'fooddatacentral-account' },
				connectLinks: false,
			}).fooddatacentral;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.foods.search({ query: 'cheddar cheese', pageSize: 5 }),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.foods.search({ query: 'cheddar cheese', pageSize: 5 }),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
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
		const api = createCorsair({ plugins: [fooddatacentral({ key: secret })] })
			.fooddatacentral.api;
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
		const error = await api.foods
			.search({ query: 'cheddar cheese', pageSize: 5 })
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
				{ key: '', note: '', error: 'invalid request' },
				{ status: 400 },
			),
		);
	await expect(
		api.foods.search({ query: 'cheddar cheese', pageSize: 5 }),
	).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(
			api.foods.search({ query: 'cheddar cheese', pageSize: 5 }),
		).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(
		api.foods.search({ query: 'cheddar cheese', pageSize: 5 }),
	).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(
		api.foods.search({ query: 'cheddar cheese', pageSize: 5 }),
	).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.foods.search({ query: 'rice', pageSize: 201 }),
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
	const error = await api.foods
		.search({ query: 'cheddar cheese', pageSize: 5 })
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
		api.foods.search({ query: 'cheddar cheese', pageSize: 5 }),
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

it('keeps repeated data type filters and empty pages', async () => {
	const page = { totalHits: 0, totalPages: 0, currentPage: 1, foods: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(page));
	expect(
		await api.foods.search({
			query: 'sample',
			dataType: ['Foundation', 'SR Legacy'],
		}),
	).toEqual(page);
	expect(
		new URL(String(wire.mock.calls[0]![0])).searchParams.getAll('dataType'),
	).toEqual(['Foundation', 'SR Legacy']);
});
it('rejects oversized food and nutrient batches before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.foods.getMany({ fdcIds: Array.from({ length: 21 }, (_, i) => i + 1) }),
	).rejects.toThrow(/Invalid/);
	await expect(
		api.foods.get({
			fdcId: 11,
			nutrients: Array.from({ length: 26 }, (_, i) => i + 1),
		}),
	).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('preserves a food when a nutrient filter matches nothing', async () => {
	const food = { fdcId: 123, description: 'Sample', foodNutrients: [] };
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(food));
	expect(await api.foods.get({ fdcId: 123, nutrients: [203] })).toEqual(food);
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
		const pending = api.foods.search({ query: 'cheddar cheese', pageSize: 5 });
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
	await expect(
		api.foods.search({ query: 'cheddar cheese', pageSize: 5 }),
	).rejects.toMatchObject({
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
		await expect(
			api.foods.search({ query: 'cheddar cheese', pageSize: 5 }),
		).rejects.toMatchObject({
			status: 429,
			retryAfter: Number(wait) * 1000,
		});
		expect(wire).toHaveBeenCalledTimes(1);
	},
);
