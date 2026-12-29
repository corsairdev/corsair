import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { z } from 'zod';
import { openalexEndpointSchemas } from './endpoints';
import {
	openalex,
	openalexEndpointInputSchemas,
	openalexEndpointOutputSchemas,
} from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	id: 'https://openalex.org/W2741809807',
	display_name: 'climate change',
	cited_by_count: 123,
};
const api = createCorsair({ plugins: [openalex({ key })] }).openalex.api;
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
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'openalex');
			const plugin = openalex({ key: 'configured' });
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
				accounts: { openalex: 'openalex-account' },
				connectLinks: false,
			}).openalex;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(api.works.get({ id: 'W2741809807' })).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.works.get({ id: 'W2741809807' }),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('Authorization')).toBe(
					'Bearer ' + key,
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
		// These fixtures deliberately omit SDK state to test missing storage and legacy account selection.
		const build = openalex({ key }).keyBuilder!;
		type Context = Parameters<typeof build>[0];
		const scope = { tenantId: 'default', keys };
		for (const ctx of [
			scope,
			{ ...scope, hasExplicitAccount: true },
			{ ...scope, hasExplicitAccount: false, tenantId: 'other' },
		]) {
			await expect(
				build(ctx as unknown as Context, 'endpoint'),
			).rejects.toBeInstanceOf(AuthMissingError);
		}
		await expect(
			build(
				{ ...scope, hasExplicitAccount: false } as unknown as Context,
				'endpoint',
			),
		).resolves.toBe(key);
	},
);
it.each(['123', '!?%', 'secret+/?&'])(
	'keeps status and Retry-After without echoing the URL or location (%#)',
	async (secret) => {
		const api = createCorsair({ plugins: [openalex({ key: secret })] }).openalex
			.api;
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
		const error = await api.works
			.get({ id: 'W2741809807' })
			.catch((e: unknown) => e);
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
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				key: '',
				note: '',
				error: 'Invalid query parameters error.',
				message: 'Value for param publication_year must be a number.',
			},
			{ status: 400 },
		),
	);
	await expect(api.works.get({ id: 'W2741809807' })).rejects.toThrow(
		'Invalid query parameters error.',
	);
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.works.get({ id: 'W2741809807' })).rejects.toThrow(
			/response/,
		);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.works.get({ id: 'W2741809807' })).rejects.toThrow(
		'connection failed',
	);
	const start = performance.now();
	await expect(api.works.get({ id: 'W2741809807' })).rejects.toThrow(
		'Invalid request',
	);
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.works.get({ id: '../anything' })).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});

it('follows opaque cursors and respects the basic paging window', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				meta: { count: 1, next_cursor: 'a+b/=' },
				results: [fixture],
			}),
		)
		.mockResolvedValueOnce(
			Response.json({ meta: { count: 1, next_cursor: null }, results: [] }),
		);
	const api = createCorsair({ plugins: [openalex({ key: '123' })] }).openalex
		.api;
	const first = await api.works.list({ cursor: '*' });
	expect(first.results[0]?.cited_by_count).toBe(123);
	const last = await api.works.list({ cursor: first.meta.next_cursor! });
	expect(last.meta.next_cursor).toBeNull();
	expect(String(wire.mock.calls[1]?.[0])).toBe(
		'https://api.openalex.org/works?cursor=a%2Bb%2F%3D',
	);
	await expect(api.works.list({ page: 101, per_page: 100 })).rejects.toThrow(
		'cursor',
	);
	await expect(api.works.list({ page: 1, cursor: '*' })).rejects.toThrow(
		'cursor',
	);
});

it('preserves required work IDs and typed results in public schema maps', () => {
	type GetInput = z.input<(typeof openalexEndpointInputSchemas)['works.get']>;
	// @ts-expect-error A list input cannot stand in for a get input.
	const missingId: GetInput = {};
	expect(
		openalexEndpointSchemas['works.get'].input.safeParse(missingId).success,
	).toBe(false);
	const args: GetInput = { id: 'W2741809807' };
	expect(openalexEndpointInputSchemas['works.get'].parse(args)).toEqual(args);
	const data = {
		meta: { count: 1 },
		results: [{ ...fixture, title: 'Example' }],
	};
	const page = openalexEndpointOutputSchemas['works.list'].parse(data);
	const title: string | null | undefined = page.results[0]?.title;
	expect(title).toBe('Example');
	expect(
		openalexEndpointSchemas['works.list'].output.parse(data).results[0]?.id,
	).toBe(fixture.id);
});
