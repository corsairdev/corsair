import { resolveApiKey } from './client';

// JavaScript allows non-Error rejections. Only inspect an error after this check.
function rejection(reason: unknown) {
	if (!(reason instanceof Error)) throw reason;
	return reason;
}

import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { creem } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	items: [],
	pagination: {
		total_records: 1,
		total_pages: 1,
		current_page: 1,
		next_page: 1,
		prev_page: 1,
	},
};
const api = createCorsair({
	plugins: [creem({ key, permissions: { mode: 'open' } })],
}).creem.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key)).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(new Headers(init?.headers).get('x-api-key')).toBe(key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'creem');
			const plugin = creem({ key: 'configured' });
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
				accounts: { creem: 'creem-account' },
				connectLinks: false,
			}).creem;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.products.search({ page_number: 1, page_size: 10 }),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.products.search({ page_number: 1, page_size: 10 }),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('x-api-key')).toBe(key);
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
		const api = createCorsair({ plugins: [creem({ key: secret })] }).creem.api;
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
		const error = await api.products
			.search({ page_number: 1, page_size: 10 })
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
		api.products.search({ page_number: 1, page_size: 10 }),
	).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(
			api.products.search({ page_number: 1, page_size: 10 }),
		).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const cancel = jest.fn();
	const stream = new ReadableStream<Uint8Array>({
		start(controller) {
			controller.enqueue(new Uint8Array(16384));
			controller.enqueue(new Uint8Array(1));
			controller.enqueue(new Uint8Array(32));
			controller.close();
		},
		cancel,
	});
	jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response(stream, { status: 400 }));
	await expect(
		api.products.search({ page_number: 1, page_size: 10 }),
	).rejects.toThrow('connection failed');
	await expect(
		api.products.search({ page_number: 1, page_size: 10 }),
	).rejects.toThrow('Invalid request');
	expect(cancel).toHaveBeenCalledTimes(1);
});
it('does not follow a redirect carrying account credentials', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 302,
			headers: { location: 'https://example.org' },
		}),
	);
	await expect(
		api.products.search({ page_number: 1, page_size: 10 }),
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
		plugins: [creem({ key, permissions: { mode: 'readonly' } })],
	}).creem.api;
	await expect(
		readonly.products.create({
			'Idempotency-Key': 'example-request-42',
			body: {
				name: 'Guide',
				description: 'Field guide',
				price: 1200,
				currency: 'USD',
				billing_type: 'onetime',
				tax_category: 'digital-goods-service',
			},
		}),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('rejects unexpected write fields before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const valid: Parameters<typeof api.products.create>[0] = {
		'Idempotency-Key': 'example-request-42',
		body: {
			name: 'Guide',
			description: 'Field guide',
			price: 1200,
			currency: 'USD',
			billing_type: 'onetime',
			tax_category: 'digital-goods-service',
		},
	};
	const args = { ...valid, unexpectedField: true };
	await expect(api.products.create(args)).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects a malformed success and never replays an ambiguous write', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}))
		.mockRejectedValueOnce(new Error(key));
	await expect(
		api.products.create({
			'Idempotency-Key': 'example-request-42',
			body: {
				name: 'Guide',
				description: 'Field guide',
				price: 1200,
				currency: 'USD',
				billing_type: 'onetime',
				tax_category: 'digital-goods-service',
			},
		}),
	).rejects.toThrow(/response/);
	await expect(
		api.products.create({
			'Idempotency-Key': 'example-request-42',
			body: {
				name: 'Guide',
				description: 'Field guide',
				price: 1200,
				currency: 'USD',
				billing_type: 'onetime',
				tax_category: 'digital-goods-service',
			},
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
	expect(await api.products.search({ page_number: 1, page_size: 10 })).toEqual(
		fixture,
	);
	await expect(
		api.products.search({ page_number: 1, page_size: 10 }),
	).rejects.toMatchObject({ status: 429 });
	expect(wire).toHaveBeenCalledTimes(3);
});

it.each(['', ' ', '\t'])(
	'routes sandbox credentials to the test origin only (%#)',
	async (padding) => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(fixture));
		const test = createCorsair({
			plugins: [creem({ key: padding + 'creem_test_' + key + padding })],
		});
		await test.creem.api.products.search({});
		expect(new Headers(wire.mock.calls[0]?.[1]?.headers).get('x-api-key')).toBe(
			'creem_test_' + key,
		);
		expect(new URL(String(wire.mock.calls[0]?.[0])).origin).toBe(
			'https://test-api.creem.io',
		);
	},
);
it('stores a signing secret only on request and never returns it', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'creem');
		const account = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 2).toString('base64'),
			plugins: [creem({ permissions: { mode: 'open' } })],
		}).creem;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		const signing = Buffer.alloc(32, 4).toString('hex');
		const expected = {
			id: 'example_1',
			mode: 'test',
			object: 'object_1',
			store_id: 'store_1',
			name: 'Example',
			url: 'https://example.com/updates',
			delivery_mode: 'http',
			status: 'enabled',
			events: [],
		};
		const value = { ...expected, secret: signing };
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json(value))
			.mockResolvedValueOnce(Response.json(value));
		expect(
			await account.api.webhooks.create({
				body: {
					url: 'https://example.com/hooks/creem',
					events: ['checkout.completed'],
					name: 'Checkouts',
				},
			}),
		).toEqual(expected);
		expect(await account.keys.get_webhook_signature()).toBeFalsy();
		expect(
			await account.api.webhooks.create({
				...{
					body: {
						url: 'https://example.com/hooks/creem',
						events: ['checkout.completed'],
						name: 'Checkouts',
					},
				},
				replaceSigningSecret: true,
			}),
		).toEqual(expected);
		expect(await account.keys.get_webhook_signature()).toBe(signing);
		expect(JSON.parse(String(wire.mock.calls[1]?.[1]?.body))).toEqual(
			{
				body: {
					url: 'https://example.com/hooks/creem',
					events: ['checkout.completed'],
					name: 'Checkouts',
				},
			}.body,
		);
	} finally {
		cleanup();
	}
});

it('distinguishes a broken response stream from malformed JSON without leaking details', async () => {
	const broken = () =>
		new ReadableStream<Uint8Array>({
			start(controller) {
				controller.error(new Error(key));
			},
		});
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(broken()))
		.mockResolvedValueOnce(new Response('{'))
		.mockResolvedValueOnce(new Response(broken(), { status: 401 }));
	await expect(api.products.search({})).rejects.toThrow(
		/^Creem connection failed or timed out$/,
	);
	await expect(api.products.search({})).rejects.toThrow(
		/Invalid Creem .* response/,
	);
	await expect(api.products.search({})).rejects.toMatchObject({ status: 401 });
	expect(wire).toHaveBeenCalledTimes(3);
});

it('checks account encryption before registering a webhook that returns a secret once', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'creem');
		const account = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 2).toString('base64'),
			plugins: [creem({ key, permissions: { mode: 'open' } })],
		}).creem;
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({}));
		await expect(
			account.api.webhooks.create({
				body: { url: 'https://example.com/hook' },
				replaceSigningSecret: true,
			}),
		).rejects.toThrow(/encryption/);
		expect(wire).not.toHaveBeenCalled();
	} finally {
		cleanup();
	}
});

it.each(['expired', 'incomplete', 'error'] as const)(
	'returns a subscription matching the %s filter',
	async (status) => {
		const subscription = {
			...{
				id: 'example_1',
				mode: 'test',
				object: 'object_1',
				product: 'prod_1',
				customer: 'cust_1',
				collection_method: 'charge_automatically',
				created_at: '2026-01-02T00:00:00Z',
				updated_at: '2026-01-02T00:00:00Z',
			},
			status,
		};
		const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json({
				items: [subscription],
				pagination: {
					total_records: 1,
					total_pages: 1,
					current_page: 1,
					next_page: 1,
					prev_page: 1,
				},
			}),
		);
		const result = await api.subscriptions.search({ status: [status] });
		expect(result.items).toEqual([subscription]);
		expect(
			new URL(String(wire.mock.calls[0]?.[0])).searchParams.getAll('status'),
		).toEqual([status]);
	},
);

it.each([true, false])(
	'handles unrecognized webhook metadata with storage opt-in %s',
	async (replaceSigningSecret) => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'creem');
			const account = createCorsair({
				database: db,
				kek: Buffer.alloc(32, 2).toString('base64'),
				plugins: [creem({ permissions: { mode: 'open' } })],
			}).creem;
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			const signing = Buffer.alloc(32, 9).toString('hex');
			const wire = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(
					Response.json({ id: 'wh_123', secret: signing, status: 'unknown' }),
				);
			const error = await account.api.webhooks
				.create({
					body: { url: 'https://example.org/hooks' },
					replaceSigningSecret,
				})
				.catch(rejection);
			expect(String(error)).not.toContain(signing);
			expect(wire).toHaveBeenCalledTimes(1);
			if (replaceSigningSecret) {
				expect(await account.keys.get_webhook_signature()).toBe(signing);
				expect(String(error)).toMatch(
					/webhook created.*secret stored.*invalid/i,
				);
			} else {
				expect(await account.keys.get_webhook_signature()).toBeFalsy();
				expect(String(error)).toMatch(/Invalid .*webhooks.create response/);
			}
		} finally {
			cleanup();
		}
	},
);

it('reconciles a webhook if the account update silently writes no rows', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'creem');
		const account = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 2).toString('base64'),
			plugins: [creem({ permissions: { mode: 'open' } })],
		}).creem;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		// Simulate a concurrent disconnect at write time without throwing a database error.
		const sql =
			'CREATE TRIGGER skip_config BEFORE UPDATE OF config ON corsair_accounts BEGIN SELECT RAISE(IGNORE); END';
		await db.executeQuery({
			sql,
			parameters: [],
			queryId: { queryId: 'skip-config' },
			query: { kind: 'RawNode', sqlFragments: [sql], parameters: [] },
		});
		const secret = Buffer.alloc(32, 9).toString('hex');
		const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json({
				id: 'wh_123',
				mode: 'test',
				object: 'webhook',
				store_id: 'store_1',
				name: 'Example',
				url: 'https://example.org/hooks',
				delivery_mode: 'http',
				status: 'enabled',
				events: [],
				secret,
			}),
		);
		const error = await account.api.webhooks
			.create({
				body: { url: 'https://example.org/hooks' },
				replaceSigningSecret: true,
			})
			.catch(rejection);
		expect(wire).toHaveBeenCalledTimes(1);
		expect(String(error)).not.toContain(secret);
		expect(await account.keys.get_webhook_signature()).toBeFalsy();
		expect(String(error)).toMatch(/webhook created.*wh_123.*storage failed/i);
	} finally {
		cleanup();
	}
});
it.each(['chargeback', 'chargedBack'])(
	'preserves a %s on the transaction page',
	async (status) => {
		const transaction = {
			id: 'tr_1',
			mode: 'test',
			object: 'transaction',
			amount: 100,
			currency: 'USD',
			type: 'payment',
			status,
			created_at: 1,
		};
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ ...fixture, items: [transaction] }),
			);
		expect((await api.transactions.search({})).items).toEqual([transaction]);
	},
);
it.each([{ id: 'ft_1' }, { external_id: 'old' }])(
	'only allows feature deletion on named product upserts (%#)',
	async (selector) => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({}));
		const features = [{ ...selector, deleted: true as const }];
		const body = {
			name: 'Guide',
			description: 'Guide',
			currency: 'USD' as const,
			billing_type: 'onetime' as const,
			price: 1200,
			features,
		};
		await expect(api.products.create({ body })).rejects.toThrow(/input/);
		await expect(
			api.products.create({
				body: { external_id: 'guide', features: [{ deleted: true }] },
			}),
		).rejects.toThrow(/input/);
		expect(wire).not.toHaveBeenCalled();
		const upsert = { external_id: 'guide', features };
		await expect(api.products.create({ body: upsert })).rejects.toThrow(
			/response/,
		);
		expect(JSON.parse(String(wire.mock.calls[0]?.[1]?.body))).toEqual(upsert);
	},
);

it.each(['.', '..', ' feature '])(
	'sends the exact feature external ID %j in JSON while protecting the product path',
	async (external_id) => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({}))
			.mockResolvedValueOnce(Response.json({}));
		const body = { features: [{ external_id, deleted: true as const }] };
		const upsert = { ...body, external_id: 'guide' };
		await expect(api.products.update({ id: '..', body })).rejects.toThrow(
			/input/,
		);
		await expect(
			api.products.update({
				id: 'prod_1',
				body: { features: [{ external_id: '', deleted: true }] },
			}),
		).rejects.toThrow(/input/);
		expect(wire).not.toHaveBeenCalled();
		await expect(api.products.update({ id: 'prod_1', body })).rejects.toThrow(
			/response/,
		);
		await expect(api.products.create({ body: upsert })).rejects.toThrow(
			/response/,
		);
		expect(
			wire.mock.calls.map(([, init]) => JSON.parse(String(init?.body))),
		).toEqual([body, upsert]);
	},
);
