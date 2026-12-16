import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { createKeyBuilder } from './client';
import { processstreet } from './index';
import { smoke } from './smoke';

// A rejected promise can carry a non-Error value. Require an Error before
// checking its status or whether its message leaked request data.
function captureError(reason: unknown) {
	if (!(reason instanceof Error)) throw reason;
	return reason;
}

const key = 'stored+/?&';
const fixture = {
	workflows: [
		{
			id: 'aaaaaaaaaaaaaaaaaaaaaa',
			name: 'Intake',
			folderId: 'dddddddddddddddddddddd',
			status: 'Active',
		},
	],
	links: [],
};
const api = createCorsair({ plugins: [processstreet({ key })] }).processstreet
	.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key)).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'processstreet');
			const plugin = processstreet({ key: 'configured' });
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
				accounts: { processstreet: 'processstreet-account' },
				connectLinks: false,
			}).processstreet;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(api.workflows.list({})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(api.workflows.list({})).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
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
	'keeps status and Retry-After without echoing the URL or request details (%#)',
	async (secret) => {
		const api = createCorsair({ plugins: [processstreet({ key: secret })] })
			.processstreet.api;
		const echo =
			secret + ' ' + encodeURIComponent(secret) + ' 40.71281,-74.00602';
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ error: echo, message: echo },
					{ status: 429, headers: { 'Retry-After': '61' } },
				),
			);
		const error = await api.workflows.list({}).catch(captureError);
		expect(error).toMatchObject({ status: 429, retryAfter: 61000 });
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
	await expect(api.workflows.list({})).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.workflows.list({})).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.workflows.list({})).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(api.workflows.list({})).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.runs.get({ workflowRunId: '../' })).rejects.toThrow(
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
	const error = await api.workflows.list({}).catch(captureError);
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
	await expect(api.workflows.list({})).rejects.toMatchObject({ status: 302 });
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

it('honors a transient rate limit before retrying the read', async () => {
	jest.useFakeTimers();
	try {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response(null, { status: 429, headers: { 'Retry-After': '2' } }),
			)
			.mockResolvedValueOnce(Response.json(fixture));
		const pending = expect(api.workflows.list({})).resolves.toEqual(fixture);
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
	await expect(api.workflows.list({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 0,
	});
	expect(wire).toHaveBeenCalledTimes(4);
});

it.each<[string, ConstructorParameters<typeof Response>[0]]>([
	[
		'daily quota',
		JSON.stringify({ code: 'daily_limit_exceeded', message: key }),
	],
	['monthly quota', 'Requests per month exceeded'],
	['oversized diagnostic', 'x'.repeat(16385)],
	[
		'interrupted diagnostic',
		new ReadableStream({
			start(controller) {
				controller.error(new Error(key));
			},
		}),
	],
])('does not replay a 429 with %s', async (_, body) => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(body, { status: 429, headers: { 'Retry-After': '0' } }),
		)
		.mockResolvedValueOnce(Response.json(fixture));
	const error = await api.workflows.list({}).catch(captureError);
	expect(error).toMatchObject({ status: 429, retryAfter: 0 });
	expect(String(error) + JSON.stringify(error)).not.toContain(key);
	expect(wire).toHaveBeenCalledTimes(1);
});
