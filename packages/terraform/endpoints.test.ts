import { resolveApiKey } from './client';

// JavaScript allows non-Error rejections. Only inspect an error after this check.
function rejection(reason: unknown) {
	if (!(reason instanceof Error)) throw reason;
	return reason;
}

import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { terraform } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	data: [
		{ type: 'organizations', id: 'example', attributes: { name: 'example' } },
	],
	meta: { pagination: { 'current-page': 1, 'next-page': null } },
};
const api = createCorsair({ plugins: [terraform({ key })] }).terraform.api;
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
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/vnd.api+json',
	);
	expect(new Headers(init?.headers).get('Accept')).toBe(
		'application/vnd.api+json',
	);
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'terraform');
			const plugin = terraform({ key: 'configured' });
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
				accounts: { terraform: 'terraform-account' },
				connectLinks: false,
			}).terraform;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.organizations.list({ page: 1, pageSize: 20 }),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.organizations.list({ page: 1, pageSize: 20 }),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('Authorization')).toBe(
					'Bearer ' + key,
				);
				expect(url.toString()).not.toContain(encodeURIComponent(key));
				expect(new Headers(init?.headers).get('Content-Type')).toBe(
					'application/vnd.api+json',
				);
				expect(new Headers(init?.headers).get('Accept')).toBe(
					'application/vnd.api+json',
				);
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
		const api = createCorsair({ plugins: [terraform({ key: secret })] })
			.terraform.api;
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
		const error = await api.organizations
			.list({ page: 1, pageSize: 20 })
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
		api.organizations.list({ page: 1, pageSize: 20 }),
	).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(
			api.organizations.list({ page: 1, pageSize: 20 }),
		).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(
		api.organizations.list({ page: 1, pageSize: 20 }),
	).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(
		api.organizations.list({ page: 1, pageSize: 20 }),
	).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.workspaces.byName({ organization: '..', name: 'test' }),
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
	const error = await api.organizations
		.list({ page: 1, pageSize: 20 })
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
		api.organizations.list({ page: 1, pageSize: 20 }),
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

it('returns plan counts without exposing log links or attached data', async () => {
	const plan = {
		type: 'plans',
		id: 'plan-example',
		attributes: {
			status: 'finished',
			'resource-additions': 1,
			'has-changes': true,
		},
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				...plan,
				attributes: { ...plan.attributes, 'log-read-url': key },
			},
			included: [{ secret: key }],
		}),
	);
	expect(await api.plans.get({ planId: plan.id })).toEqual({ data: plan });
});
it('keeps organization run pagination without requiring totals', async () => {
	const result = {
		data: [],
		meta: { pagination: { 'current-page': 3, 'next-page': 4 } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(result));
	expect(
		await api.runs.byOrganization({ organization: 'example', page: 3 }),
	).toEqual(result);
	await expect(
		api.projects.list({ organization: 'example', pageSize: 101 }),
	).rejects.toThrow(/Invalid/);
	expect(wire).toHaveBeenCalledTimes(1);
});
it('rejects JSON API error documents with private detail', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ data: [], errors: [{ detail: key }] }),
		);
	await expect(api.organizations.list({})).rejects.toThrow(/API response/);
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
		const pending = api.organizations.list({ page: 1, pageSize: 20 });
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
		api.organizations.list({ page: 1, pageSize: 20 }),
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
			api.organizations.list({ page: 1, pageSize: 20 }),
		).rejects.toMatchObject({
			status: 429,
			retryAfter: Number(wait) * 1000,
		});
		expect(wire).toHaveBeenCalledTimes(1);
	},
);
