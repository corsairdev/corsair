import { resolveApiKey } from './client';

// JavaScript allows non-Error rejections. Only inspect an error after this check.
function rejection(reason: unknown) {
	if (!(reason instanceof Error)) throw reason;
	return reason;
}

import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { nylas } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = { data: [] } as const;
const api = createCorsair({
	plugins: [nylas({ key, permissions: { mode: 'open' } })],
}).nylas.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key, 'grant_1')).toMatchObject(fixture);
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
			if (db) await createIntegrationAndAccount(db.db, 'nylas');
			const plugin = nylas({ key: 'configured' });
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
				accounts: { nylas: 'nylas-account' },
				connectLinks: false,
			}).nylas;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.messages.list({ grant_id: 'grant_1', limit: 1 }),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.messages.list({ grant_id: 'grant_1', limit: 1 }),
				).resolves.toMatchObject(fixture);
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
		const api = createCorsair({ plugins: [nylas({ key: secret })] }).nylas.api;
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
		const error = await api.messages
			.list({ grant_id: 'grant_1', limit: 1 })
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
		api.messages.list({ grant_id: 'grant_1', limit: 1 }),
	).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(
			api.messages.list({ grant_id: 'grant_1', limit: 1 }),
		).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(
		api.messages.list({ grant_id: 'grant_1', limit: 1 }),
	).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(
		api.messages.list({ grant_id: 'grant_1', limit: 1 }),
	).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('does not follow a redirect carrying account credentials', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 302,
			headers: { location: 'https://example.org' },
		}),
	);
	await expect(
		api.messages.list({ grant_id: 'grant_1', limit: 1 }),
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

it('blocks writes before transport in readonly mode', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const readonly = createCorsair({
		plugins: [nylas({ key, permissions: { mode: 'readonly' } })],
	}).nylas.api;
	await expect(
		readonly.drafts.create({
			grant_id: 'grant_1',
			body: { subject: 'Meeting', body: 'Confirm the meeting time.' },
		}),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('rejects unexpected write fields before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const valid: Parameters<typeof api.drafts.create>[0] = {
		grant_id: 'grant_1',
		body: { subject: 'Meeting', body: 'Confirm the meeting time.' },
	};
	const args = { ...valid, unexpectedField: true };
	await expect(api.drafts.create(args)).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects a malformed success and never replays an ambiguous write', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}))
		.mockRejectedValueOnce(new Error(key));
	await expect(
		api.drafts.create({
			grant_id: 'grant_1',
			body: { subject: 'Meeting', body: 'Confirm the meeting time.' },
		}),
	).rejects.toThrow(/response/);
	await expect(
		api.drafts.create({
			grant_id: 'grant_1',
			body: { subject: 'Meeting', body: 'Confirm the meeting time.' },
		}),
	).rejects.toThrow(/connection failed/);
	expect(wire).toHaveBeenCalledTimes(2);
});

it('retries a short throttle and stops on an exhausted quota', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response('', { status: 429, headers: { 'Retry-After': '0' } }),
		)
		.mockResolvedValueOnce(Response.json(fixture))
		.mockResolvedValueOnce(
			new Response('quota exhausted', {
				status: 429,
				headers: { 'Retry-After': '0' },
			}),
		);
	expect(await api.messages.list({ grant_id: 'grant_1', limit: 1 })).toEqual(
		fixture,
	);
	await expect(
		api.messages.list({ grant_id: 'grant_1', limit: 1 }),
	).rejects.toMatchObject({ status: 429 });
	expect(wire).toHaveBeenCalledTimes(3);
});

it('selects the EU API and encodes the grant in each request', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	const app = createCorsair({ plugins: [nylas({ key, region: 'eu' })] });
	await app.nylas.api.messages.list({ grant_id: 'a/b', limit: 1 });
	expect(String(wire.mock.calls[0]?.[0])).toBe(
		'https://api.eu.nylas.com/v3/grants/a%2Fb/messages?limit=1',
	);
});

it('uses configured default credentials and region before account keys are issued', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'nylas');
		const app = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
			plugins: [nylas({ region: 'eu', key })],
		}).nylas;
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(fixture));
		await app.api.messages.list({ grant_id: 'me' });
		expect(new URL(String(wire.mock.calls[0]?.[0])).hostname).toBe(
			'api.eu.nylas.com',
		);
	} finally {
		cleanup();
	}
});
