import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { scrubErrorText, scrubOutput } from './client';
import { feedbin, feedbinEndpointSchemas } from './index';

const key = 'mock password:part';
const email = 'reader@example.com';
const token = Buffer.from(`${email}:${key}`).toString('base64');
const origin = 'https://api.feedbin.com';
const plugin = feedbin({ key, email });
const { db, cleanup } = createTestDatabase();
const { feedbin: account } = createCorsair({
	plugins: [feedbin()],
	database: db,
	kek: Buffer.alloc(32, 7).toString('base64'),
});
const api = account.api;
beforeAll(async () => {
	await createIntegrationAndAccount(db, 'feedbin');
	await account.keys.issue_new_dek();
	await account.keys.set_api_email(email);
	await account.keys.set_api_key(key);
});
afterAll(cleanup);

type Fixture = {
	id: string;
	args: Record<string, unknown>;
	body: object | string | null;
	method: string;
	path: string;
	response: object | null;
	status: number;
	headers?: Record<string, string>;
	expected?: object | null;
};
const cases = require('./wire-cases.json') as Fixture[];
type Endpoint = (args: Record<string, unknown>) => Promise<unknown>;
function invoke(test: Fixture) {
	const [group, name] = test.id.split('.');
	const tree = api as unknown as Record<string, Record<string, Endpoint>>;
	const operation = group && name ? tree[group]?.[name] : undefined;
	if (!operation) throw new Error('Missing fixture operation');
	return operation(test.args);
}
describe('Feedbin API v2', () => {
	it('covers every exported operation', () => {
		expect(cases.map(({ id }) => id).sort()).toEqual(
			Object.keys(feedbinEndpointSchemas).sort(),
		);
	});
	it.each(cases)(
		'$id sends the documented method and decodes the response',
		async (test) => {
			const response =
				test.response === null
					? new Response(null, { status: test.status, headers: test.headers })
					: Response.json(test.response, {
							status: test.status,
							headers: test.headers,
						});
			const fetcher = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(response);
			await expect(invoke(test)).resolves.toEqual(
				test.expected ?? test.response,
			);
			const [url, sent] = fetcher.mock.lastCall ?? [];
			expect(url).toBe(origin + test.path);
			expect(sent).toMatchObject({
				method: test.method,
				redirect: 'manual',
				credentials: 'omit',
			});
			const headers = new Headers(sent?.headers);
			expect(headers.get('Authorization')).toBe('Basic ' + token);
			if (typeof test.body === 'string') {
				expect(headers.get('Content-Type')).toBe('text/xml');
				expect(sent?.body).toBe(test.body);
			} else {
				expect(
					sent?.body === undefined ? null : JSON.parse(String(sent.body)),
				).toEqual(test.body);
			}
		},
	);
	it('keeps cache validators and does not treat a 304 as an empty page', async () => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response(null, { status: 304, headers: { ETag: '"mock-tag"' } }),
			);
		await expect(
			api.entries.list({
				etag: '"mock-tag"',
				modifiedSince: 'Sat, 02 Feb 2013 15:20:46 GMT',
			}),
		).resolves.toEqual({ notModified: true, etag: '"mock-tag"' });
		const headers = new Headers(fetcher.mock.lastCall?.[1]?.headers);
		expect(headers.get('If-None-Match')).toBe('"mock-tag"');
		expect(headers.get('If-Modified-Since')).toBe(
			'Sat, 02 Feb 2013 15:20:46 GMT',
		);
	});
	it('handles subscription choices and existing subscriptions without following a redirect', async () => {
		const choices = [
			{ feed_url: 'https://example.com/news.xml', title: 'News' },
		];
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(choices, { status: 300 }))
			.mockResolvedValueOnce(
				new Response(null, {
					status: 302,
					headers: { Location: '/v2/subscriptions/42.json' },
				}),
			)
			.mockResolvedValueOnce(
				new Response(null, {
					status: 302,
					headers: {
						Location: 'https://unrelated.example/v2/subscriptions/42.json',
					},
				}),
			);
		await expect(
			api.subscriptions.create({ feed_url: 'https://example.com/' }),
		).resolves.toEqual(choices);
		await expect(
			api.subscriptions.create({ feed_url: 'https://example.com/' }),
		).resolves.toEqual({ ok: true, status: 302, id: 42 });
		await expect(
			api.subscriptions.create({ feed_url: 'https://example.com/' }),
		).resolves.toEqual({ ok: true, status: 302, responseVerified: false });
		expect(fetcher).toHaveBeenCalledTimes(3);
	});
	it('reports empty reads, bounds provider errors, and preserves numeric output data', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null))
			.mockResolvedValueOnce(
				Response.json(
					{
						message: `Rejected ${email} ${key} ${token}`,
					},
					{ status: 401 },
				),
			);
		await expect(api.subscriptions.list({})).rejects.toThrow(
			'returned an empty response body',
		);
		await expect(api.subscriptions.list({})).rejects.toThrow(
			/Rejected \[REDACTED\] \[REDACTED\] \[REDACTED\]/,
		);
		expect(scrubErrorText('Ordinary provider detail', [])).toBe(
			'Ordinary provider detail',
		);
		expect(scrubErrorText('A'.repeat(80_000), [])).toBe('[REDACTED]');
		expect(scrubOutput({ number: 123456, echo: '123456' }, ['123456'])).toEqual(
			{ number: 123456, echo: '[REDACTED]' },
		);
	});
	it.each([
		['saved@example.com', ''],
		['', 'saved password'],
	])(
		'rejects incomplete stored credentials (case %#)',
		async (savedEmail, savedPassword) => {
			const build = plugin.keyBuilder;
			if (!build) throw new Error('Missing key builder');
			// Only the two getters used by the key builder are needed in this fixture.
			const ctx = {
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: {
					get_api_email: async () => savedEmail,
					get_api_key: async () => savedPassword,
				},
			} as unknown as Parameters<typeof build>[0];
			await expect(build(ctx, 'endpoint')).rejects.toBeInstanceOf(
				AuthMissingError,
			);
		},
	);
	it.each([true, false])(
		'requires confirmed default scope for configured credentials (database: %s)',
		async (useDatabase) => {
			const db = useDatabase ? createTestDatabase() : undefined;
			try {
				if (db) await createIntegrationAndAccount(db.db, 'feedbin');
				const provider = feedbin({ email, key });
				const build = jest.spyOn(provider, 'keyBuilder');
				const client = createCorsair({
					plugins: [provider],
					multiTenancy: true,
					multiAccount: true,
					...(db
						? { database: db.db, kek: Buffer.alloc(32, 7).toString('base64') }
						: {}),
				});
				const wire = jest
					.spyOn(globalThis, 'fetch')
					.mockResolvedValue(new Response(null));
				const selected = client.withTenant('default', {
					accounts: { feedbin: 'feedbin-account' },
					connectLinks: false,
				}).feedbin;
				if (db) await selected.keys.issue_new_dek();
				await expect(selected.api.account.verify({})).rejects.toBeInstanceOf(
					AuthMissingError,
				);
				expect(wire).not.toHaveBeenCalled();

				// Detect support on the selected call, without injecting a flag into either client.
				const selectedCtx = build.mock.calls[0]?.[0];
				if (!selectedCtx) throw new Error('Expected a bound key builder call');
				const unscoped = db
					? client.withTenant('default', {
							connectLinks: false,
						}).feedbin
					: createCorsair({ plugins: [provider] }).feedbin;
				if (!Object.hasOwn(selectedCtx, 'hasExplicitAccount')) {
					// Legacy SDKs cannot safely distinguish the two empty accounts.
					await expect(unscoped.api.account.verify({})).rejects.toBeInstanceOf(
						AuthMissingError,
					);
					expect(wire).not.toHaveBeenCalled();
					return;
				}
				expect(selectedCtx).toMatchObject({ hasExplicitAccount: true });
				await expect(unscoped.api.account.verify({})).resolves.toMatchObject({
					ok: true,
				});
				expect(build.mock.calls[1]?.[0]).toMatchObject({
					hasExplicitAccount: false,
				});
				expect(wire).toHaveBeenCalledTimes(1);
				expect(
					new Headers(wire.mock.calls[0]?.[1]?.headers).get('Authorization'),
				).toBe('Basic ' + token);
				await expect(selected.api.account.verify({})).rejects.toBeInstanceOf(
					AuthMissingError,
				);
				expect(wire).toHaveBeenCalledTimes(1);
			} finally {
				db?.cleanup();
			}
		},
	);
	it('prefers stored paired credentials and never shares default credentials with a named tenant', async () => {
		const build = plugin.keyBuilder;
		if (!build) throw new Error('Missing key builder');
		type Context = Parameters<typeof build>[0];
		const empty = {
			hasExplicitAccount: false,
			tenantId: 'default',
			keys: { get_api_email: async () => '', get_api_key: async () => '' },
		};
		const saved = {
			...empty,
			hasExplicitAccount: true,
			keys: {
				get_api_email: async () => 'saved@example.com',
				get_api_key: async () => 'saved password',
			},
		};
		await expect(
			build(
				{ tenantId: 'default', keys: empty.keys } as unknown as Context,
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(build(empty as unknown as Context, 'endpoint')).resolves.toBe(
			`${email}\n${key}`,
		);
		await expect(build(saved as unknown as Context, 'endpoint')).resolves.toBe(
			'saved@example.com\nsaved password',
		);
		await expect(
			build({ ...empty, tenantId: 'named' } as unknown as Context, 'endpoint'),
		).rejects.toThrow();
	});
});
