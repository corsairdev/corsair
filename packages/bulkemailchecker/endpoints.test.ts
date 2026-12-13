import {
	AuthMissingError,
	createCorsair,
	ReadonlyForbiddenError,
	runReadonly,
} from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { resolveApiKey } from './client';
import { bulkemailchecker } from './index';
import { smoke } from './smoke';

// Promise rejections can be arbitrary values. Check the error before inspecting it.
function rejectedError(reason: unknown) {
	if (!(reason instanceof Error)) throw reason;
	return reason;
}

const key = 'stored+/?&';
const fixture = {
	status: 'passed',
	event: 'mailbox_exists',
	details: 'The address provided passed all tests.',
	email: 'test+signup@example.com',
	emailSuggested: '',
	isDisposable: false,
	execution: '0.03',
	creditsRemaining: 99,
	hourlyQuotaRemaining: 2498,
	mxEnrichment: {
		mxIp: '192.0.2.1',
		mxCity: '',
		mxHostname: 'mx.example.com',
		mxAsn: 15169,
	},
};
const api = createCorsair({
	plugins: [bulkemailchecker({ key, permissions: { mode: 'open' } })],
}).bulkemailchecker.api;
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
			if (db) await createIntegrationAndAccount(db.db, 'bulkemailchecker');
			const plugin = bulkemailchecker({
				key: 'configured',
				permissions: { mode: 'open' },
			});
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
				accounts: { bulkemailchecker: 'bulkemailchecker-account' },
				connectLinks: false,
			}).bulkemailchecker;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.emails.verify({
					email: 'test+signup@example.com',
					label: 'Signup & checkout',
				}),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.emails.verify({
						email: 'test+signup@example.com',
						label: 'Signup & checkout',
					}),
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
	'keeps status and Retry-After without echoing the URL or request data (%#)',
	async (secret) => {
		const api = createCorsair({
			plugins: [
				bulkemailchecker({ key: secret, permissions: { mode: 'open' } }),
			],
		}).bulkemailchecker.api;
		const echo =
			secret + ' ' + encodeURIComponent(secret) + ' private@example.org';
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ error: echo, message: echo },
					{ status: 429, headers: { 'Retry-After': '61' } },
				),
			);
		const error = await api.emails
			.verify({ email: 'test+signup@example.com', label: 'Signup & checkout' })
			.catch(rejectedError);
		expect(error).toMatchObject({ status: 429, retryAfter: 61000 });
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
	await expect(
		api.emails.verify({
			email: 'test+signup@example.com',
			label: 'Signup & checkout',
		}),
	).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(
			api.emails.verify({
				email: 'test+signup@example.com',
				label: 'Signup & checkout',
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
		api.emails.verify({
			email: 'test+signup@example.com',
			label: 'Signup & checkout',
		}),
	).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(
		api.emails.verify({
			email: 'test+signup@example.com',
			label: 'Signup & checkout',
		}),
	).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.emails.verify({ email: 'invalid' })).rejects.toThrow(
		/Invalid/,
	);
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
	const error = await api.emails
		.verify({ email: 'test+signup@example.com', label: 'Signup & checkout' })
		.catch(rejectedError);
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
		api.emails.verify({
			email: 'test+signup@example.com',
			label: 'Signup & checkout',
		}),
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

it.each([
	['failed', 'mailbox_does_not_exist'],
	['unknown', 'is_greylisting'],
])('retains %s checks and numeric credit totals', async (status, event) => {
	const email = 'test@example.com';
	const response = {
		status,
		event,
		email,
		creditsRemaining: 123,
		emailSuggested: '',
		mxEnrichment: null,
	};
	const client = createCorsair({
		plugins: [bulkemailchecker({ key: '123', permissions: { mode: 'open' } })],
	});
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	await expect(
		client.bulkemailchecker.api.emails.verify({ email }),
	).resolves.toEqual(response);
});

it('honors a transient rate limit before trying the lookup again', async () => {
	jest.useFakeTimers();
	try {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response(null, { status: 429, headers: { 'Retry-After': '2' } }),
			)
			.mockResolvedValueOnce(Response.json(fixture));
		const pending = expect(
			api.emails.verify({ email: 'demo@example.org' }),
		).resolves.toEqual(fixture);
		await jest.advanceTimersByTimeAsync(1999);
		expect(wire).toHaveBeenCalledTimes(1);
		await jest.advanceTimersByTimeAsync(1);
		await pending;
		expect(wire).toHaveBeenCalledTimes(2);
	} finally {
		jest.useRealTimers();
	}
});
it('caps retries of refused requests', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(
			async () =>
				new Response(null, { status: 429, headers: { 'Retry-After': '0' } }),
		);
	await expect(
		api.emails.verify({ email: 'demo@example.org' }),
	).rejects.toMatchObject({ status: 429, retryAfter: 0 });
	expect(wire).toHaveBeenCalledTimes(4);
});

it('requests approval by default before a failed verification can change the blacklist', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		// The SDK test database does not create the approval table.
		await db.schema
			.createTable('corsair_permissions')
			.ifNotExists()
			.addColumn('id', 'text', (c) => c.primaryKey())
			.addColumn('created_at', 'integer')
			.addColumn('updated_at', 'integer')
			.addColumn('token', 'text')
			.addColumn('plugin', 'text')
			.addColumn('endpoint', 'text')
			.addColumn('args', 'text')
			.addColumn('tenant_id', 'text')
			.addColumn('status', 'text')
			.addColumn('expires_at', 'text')
			.execute();
		// Keep the temporary permission token out of test logs.
		jest.spyOn(console, 'log').mockImplementation(() => {});
		await createIntegrationAndAccount(db, 'bulkemailchecker');
		const client = createCorsair({
			plugins: [bulkemailchecker({ key })],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		const wire = jest.spyOn(globalThis, 'fetch');
		await expect(
			client.bulkemailchecker.api.emails.verify({ email: fixture.email }),
		).rejects.toMatchObject({
			name: 'PermissionRequiredError',
			reason: 'pending',
		});
		expect(wire).not.toHaveBeenCalled();
	} finally {
		cleanup();
	}
});
it.each(['strict', 'readonly'] as const)(
	'blocks verification in %s mode without approval storage',
	async (mode) => {
		const client = createCorsair({
			plugins: [bulkemailchecker({ key, permissions: { mode } })],
		});
		const wire = jest.spyOn(globalThis, 'fetch');
		await expect(
			client.bulkemailchecker.api.emails.verify({
				email: fixture.email,
				label: 'Signup',
			}),
		).rejects.toMatchObject({
			name: 'PermissionRequiredError',
			reason: 'policy',
		});
		expect(wire).not.toHaveBeenCalled();
	},
);
it('blocks verification in a read-only scope even when the plugin is open', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		runReadonly(() => api.emails.verify({ email: fixture.email })),
	).rejects.toBeInstanceOf(ReadonlyForbiddenError);
	expect(wire).not.toHaveBeenCalled();
});
