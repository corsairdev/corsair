import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { makeFundmomentumRequest, withoutRequestData } from './client';
import { fundmomentum } from './index';
import { protectFundmomentumOutput } from './privacy';

const KEY = 'mock-fund-access';
const URL = 'https://example.com/fm-hook?tenantId=alpha&hook=closes';
const close = {
	id: 'evt_close_123_1791830000000',
	type: 'close_updated',
	api_version: '2026-10-12',
	created_at: '2026-10-12T09:00:00.000Z',
	data: {
		fund: {
			slug: 'point-nine',
			name: 'Point Nine',
			country: 'Germany',
			fundingStage: 'seed',
		},
		last_close: {
			type: 'final',
			date: '2026-09-01',
			amount_m: 33.3,
			currency: 'EUR',
		},
		previous_close: { type: 'first', date: '2026-03-01' },
	},
};

function api(key = KEY) {
	return createCorsair({
		plugins: [fundmomentum({ key, permissions: { mode: 'open' } })],
	}).fundmomentum.api;
}

afterEach(() => jest.restoreAllMocks());

it('reads a metered fund search with the literal key and credit cap', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			funds: [],
			billing: {
				credits_charged: 0,
				balance_after: 25,
				next_page_cost: 0,
				next_offset: null,
				payment_mode: 'credits',
			},
		}),
	);
	expect(
		await api().funds.search({
			stage: 'seed',
			country: 'Germany',
			max_credits: 5,
		}),
	).toMatchObject({
		billing: { credits_charged: 0, balance_after: 25 },
	});
	const [address, init] = wire.mock.calls[0] ?? [];
	expect([
		address,
		init?.method,
		new Headers(init?.headers).get('X-API-Key'),
	]).toEqual([
		'https://fundmomentum.vc/_api/v1/funds?stage=seed&country=Germany&max_credits=5',
		'GET',
		KEY,
	]);
});

it('sends the conditional changes query without a key and reads the documented 200 unchanged body', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				unchanged: true,
				etag: '"fm-close-1"',
				next_since: '2026-10-12T09:00:00.000Z',
				_meta: { billed: false },
			},
			{ headers: { 'X-Not-Modified': 'true' } },
		),
	);
	expect(
		await api('').funds.listChanges({
			since: '2026-10-12T09:00:00Z',
			change_type: ['created', 'close_updated'],
			if_none_match: '"fm-close-1"',
		}),
	).toMatchObject({ unchanged: true, etag: '"fm-close-1"' });
	const [address, init] = wire.mock.calls[0] ?? [];
	const url = new globalThis.URL(String(address));
	expect(url.pathname).toBe('/_api/v1/changes');
	expect(url.searchParams.getAll('change_type')).toEqual([
		'created,close_updated',
	]);
	expect(url.searchParams.get('if_none_match')).toBe('"fm-close-1"');
	expect(new Headers(init?.headers).has('X-API-Key')).toBe(false);
});

it('sends the documented startup matching JSON body', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ matches: [] }));
	const data = {
		description: 'Seed-stage software for hospital inventory planning',
		country: 'Germany',
		region: 'DACH' as const,
	};
	await api().funds.matchStartup(data);
	const [address, init] = wire.mock.calls[0] ?? [];
	expect([address, init?.method, JSON.parse(String(init?.body))]).toEqual([
		'https://fundmomentum.vc/_api/v1/match',
		'POST',
		data,
	]);
});

it('keeps a documented quota error and does not retry the request', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: {
					code: 'pull_quota_exceeded',
					message: 'The profile-pull allowance is exhausted.',
					error_reason: 'The account has no pulls remaining.',
					next_step: 'Wait for your allowance to reset.',
				},
			},
			{ status: 429, headers: { 'Retry-After': '1' } },
		),
	);
	await expect(
		api().limitedPartners.search({ country: 'Germany' }),
	).rejects.toMatchObject({
		status: 429,
		message: expect.stringContaining('Wait for your allowance to reset.'),
	});
	expect(wire).toHaveBeenCalledTimes(1);
});

it('rejects an empty 200 for a REST read', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	await expect(api().account.getUsage({})).rejects.toThrow(
		'answered without a JSON body',
	);
});

it('preserves numbers while scrubbing digit and punctuation keys and empty echoes', () => {
	function error(message: string) {
		return new ApiError(
			{
				method: 'POST',
				url: '/_api/v1/match',
				body: { description: '', token: '' },
			},
			{
				url: '/_api/v1/match',
				status: 400,
				ok: false,
				statusText: '',
				body: { error: { message } },
			},
			'HTTP 400',
		);
	}
	expect(
		withoutRequestData(error('Invalid startup description.'), '').message,
	).toContain('Invalid startup description.');
	for (const key of ['7942', '!!!']) {
		expect(
			withoutRequestData(error(`Credential ${key} rejected.`), key).message,
		).toContain('Credential [REDACTED] rejected.');
	}
	expect(
		protectFundmomentumOutput(
			{ credits: 7942, signing_secret: '7942' },
			'7942',
		),
	).toEqual({ credits: 7942 });
	const long = error('a'.repeat(80_000));
	const start = performance.now();
	expect(withoutRequestData(long, KEY).body).toEqual({
		error: { message: '[REDACTED]' },
	});
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10_000 : 100);
});

it('uses a stored tenant origin or the default option when the store has no origin', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({}));
	const options = { baseUrl: 'https://default.example.test' };
	const route = { method: 'GET' as const, path: '/_api/v1/usage' };
	await makeFundmomentumRequest(
		{
			key: KEY,
			options,
			tenantId: 'alpha',
			keys: { get_api_origin: async () => 'https://alpha.example.test' },
		},
		route,
	);
	await makeFundmomentumRequest(
		{
			key: KEY,
			options,
			tenantId: 'default',
			keys: { get_api_origin: async () => null },
		},
		route,
	);
	expect(wire.mock.calls.map(([url]) => url)).toEqual([
		'https://alpha.example.test/_api/v1/usage',
		'https://default.example.test/_api/v1/usage',
	]);
});

it('saves the new signing secret without returning it and uses the correct tenant store', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'fundmomentum', 'alpha');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'fundmomentum-beta',
				tenant_id: 'beta',
				integration_id: 'fundmomentum-integration',
				created_at: now,
				updated_at: now,
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [fundmomentum({ permissions: { mode: 'open' } })],
			database: db.db,
			multiTenancy: true,
			kek: Buffer.alloc(32, 77).toString('base64'),
		});
		for (const tenant of ['alpha', 'beta']) {
			const keys = corsair.withTenant(tenant).fundmomentum.keys;
			await keys.issue_new_dek();
			await keys.set_api_key(KEY);
		}
		const secret = 'fixture-signing-secret-alpha';
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ subscription_id: 'sub_12', subscription: { url: URL }, secret },
					{ status: 201 },
				),
			)
			.mockResolvedValueOnce(new Response('<html>Proxy login</html>'))
			.mockResolvedValueOnce(
				Response.json({ deleted: 'sub_12', deleted_count: 1 }),
			);
		const api = corsair.withTenant('alpha').fundmomentum.api;
		const returned = await api.subscriptions.create({
			url: URL,
			filters: { stage: 'seed', country: 'Germany' },
		});
		expect(returned).toMatchObject({ subscription_id: 'sub_12' });
		expect(JSON.stringify(returned)).not.toContain(secret);
		const [address, init] = wire.mock.calls[0] ?? [];
		const sent = JSON.parse(String(init?.body));
		const routed = new globalThis.URL(sent.url);
		const account = routed.searchParams.get('account') ?? '';
		expect(account).toMatch(/^[a-f0-9]{64}$/);
		routed.searchParams.delete('account');
		expect([address, init?.method, { ...sent, url: routed.href }]).toEqual([
			'https://fundmomentum.vc/_api/webhooks/subscribe',
			'POST',
			{ url: URL, filters: { stage: 'seed', country: 'Germany' } },
		]);
		await corsair.withTenant('beta').fundmomentum.keys.set_webhook_secrets(
			JSON.stringify({
				closes: {
					id: 'sub_13',
					url: URL.replace('alpha', 'beta'),
					secret: 'fixture-signing-secret-beta',
				},
			}),
		);
		const raw = JSON.stringify(close);
		const timestamp = Math.floor(Date.now() / 1000);
		const digest = createHmac('sha256', secret)
			.update(`${timestamp}.${raw}`)
			.digest('hex');
		const headers = { 'fm-signature': `t=${timestamp},v1=${digest}` };
		await expect(
			processWebhook(corsair, headers, raw, {
				tenantId: 'alpha',
				hook: 'closes',
				account,
			}),
		).resolves.toMatchObject({
			action: 'events.closeUpdated',
			response: { success: true },
		});
		await expect(
			processWebhook(corsair, headers, raw, {
				tenantId: 'beta',
				hook: 'closes',
			}),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		await expect(
			processWebhook(corsair, headers, raw + ' ', {
				tenantId: 'alpha',
				hook: 'closes',
				account,
			}),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		await expect(
			api.subscriptions.delete({ subscription_id: 'sub_12' }),
		).rejects.toThrow('did not confirm deletion');
		await expect(
			processWebhook(corsair, headers, raw, {
				tenantId: 'alpha',
				hook: 'closes',
				account,
			}),
		).resolves.toMatchObject({ response: { success: true } });
		await api.subscriptions.delete({ subscription_id: 'sub_12' });
		expect(wire.mock.calls[2]?.[0]).toBe(
			'https://fundmomentum.vc/_api/webhooks/delete',
		);
		await expect(
			processWebhook(corsair, headers, raw, {
				tenantId: 'alpha',
				hook: 'closes',
				account,
			}),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	} finally {
		db.cleanup();
	}
});

it('reserves a hook before registration and releases it after failure or success', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'fundmomentum', 'alpha');
		const client = () =>
			createCorsair({
				plugins: [fundmomentum({ permissions: { mode: 'open' } })],
				database: db.db,
				multiTenancy: true,
				kek: Buffer.alloc(32, 77).toString('base64'),
			}).withTenant('alpha').fundmomentum;
		const { api, keys } = client();
		await keys.issue_new_dek();
		await keys.set_api_key(KEY);
		const other = client().api;
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({}))
			.mockImplementationOnce(async () => {
				await expect(
					other.subscriptions.create({
						url: URL.replace('/fm-hook', '/other'),
					}),
				).rejects.toThrow('already in progress');
				return Response.json({
					subscription_id: 'sub_one',
					secret: 'only-secret',
				});
			})
			.mockResolvedValueOnce(
				Response.json({ subscription_id: 'sub_one', secret: null }),
			);
		await expect(api.subscriptions.create({ url: URL })).rejects.toThrow(
			'did not confirm',
		);
		await api.subscriptions.create({ url: URL });
		await other.subscriptions.create({ url: URL });
		expect(wire).toHaveBeenCalledTimes(3);
		expect(
			JSON.parse((await keys.get_webhook_secrets()) ?? '{}'),
		).toMatchObject({
			closes: { id: 'sub_one', secret: 'only-secret' },
		});
	} finally {
		db.cleanup();
	}
});

async function setupRegistrations() {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'fundmomentum', 'alpha');
		const { api, keys } = createCorsair({
			plugins: [fundmomentum({ permissions: { mode: 'open' } })],
			database: db.db,
			multiTenancy: true,
			kek: Buffer.alloc(32, 77).toString('base64'),
		}).withTenant('alpha').fundmomentum;
		await keys.issue_new_dek();
		await keys.set_api_key(KEY);
		return { db, api, keys };
	} catch (error) {
		db.cleanup();
		throw error;
	}
}

it.each([false, true])(
	'keeps the right signing secret after expiry (same hook reclaimed: %s)',
	async (reclaimed) => {
		const { db, api, keys } = await setupRegistrations();
		try {
			const now = Date.now();
			const other = reclaimed
				? URL.replace('/fm-hook', '/new')
				: URL.replace('closes', 'other');
			jest
				.spyOn(globalThis, 'fetch')
				.mockImplementationOnce(async () => {
					jest.spyOn(Date, 'now').mockReturnValue(now + 301_000);
					await api.subscriptions.create({ url: other });
					return Response.json({
						subscription_id: 'late',
						secret: 'late-secret',
					});
				})
				.mockResolvedValueOnce(
					Response.json({ subscription_id: 'next', secret: 'next-secret' }),
				);
			const first = api.subscriptions.create({ url: URL });
			if (reclaimed) await expect(first).rejects.toThrow('reservation expired');
			else
				await expect(first).resolves.toMatchObject({ subscription_id: 'late' });
			const stored = JSON.parse((await keys.get_webhook_secrets()) ?? '{}');
			expect(stored.closes.secret).toBe(
				reclaimed ? 'next-secret' : 'late-secret',
			);
			if (!reclaimed) expect(stored.other.secret).toBe('next-secret');
		} finally {
			db.cleanup();
		}
	},
);

it('preserves the provider error if account key rotation prevents cleanup', async () => {
	const { db, api, keys } = await setupRegistrations();
	try {
		jest.spyOn(globalThis, 'fetch').mockImplementationOnce(async () => {
			await keys.issue_new_dek();
			return new Response(null, {
				status: 429,
				headers: { 'Retry-After': '120' },
			});
		});
		await expect(api.subscriptions.create({ url: URL })).rejects.toMatchObject({
			status: 429,
			retryAfter: 120_000,
		});
	} finally {
		db.cleanup();
	}
});

it('keeps the replacement secret when deletion by URL is still in flight', async () => {
	const { db, api, keys } = await setupRegistrations();
	try {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ subscription_id: 'sub_old', secret: 'old-secret' }),
			)
			.mockImplementationOnce(async (_address, init) => {
				await api.subscriptions.create({ url: URL });
				const { url } = JSON.parse(String(init?.body));
				return Response.json({ deleted: url, deleted_count: 1 });
			})
			.mockResolvedValueOnce(
				Response.json({ subscription_id: 'sub_new', secret: 'new-secret' }),
			)
			.mockImplementationOnce(async (_address, init) => {
				const { url } = JSON.parse(String(init?.body));
				return Response.json({ deleted: url, deleted_count: 1 });
			});
		await api.subscriptions.create({ url: URL });
		await api.subscriptions.delete({ url: URL });
		const callback = JSON.parse(String(wire.mock.calls[2]?.[1]?.body)).url;
		expect(JSON.parse((await keys.get_webhook_secrets()) ?? '{}')).toEqual({
			closes: { id: 'sub_new', secret: 'new-secret', url: callback },
		});
		await api.subscriptions.delete({ url: URL });
		expect(JSON.parse((await keys.get_webhook_secrets()) ?? '{}')).toEqual({});
	} finally {
		db.cleanup();
	}
});

it('accepts a Hub-verified close whose stripped signature is absent', async () => {
	const corsair = createCorsair({ plugins: [fundmomentum()] });
	await expect(
		processWebhook(
			corsair,
			{},
			close,
			{},
			{ plugin: 'fundmomentum', hubVerified: true },
		),
	).resolves.toMatchObject({
		action: 'events.closeUpdated',
		response: { success: true },
	});
});

it('routes callbacks to a specifically connected account and retains simultaneous hook writes', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'fundmomentum', 'alpha');
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'fundmomentum-alpha-second',
				tenant_id: 'alpha',
				integration_id: 'fundmomentum-integration',
				created_at: new Date(),
				updated_at: new Date(),
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [fundmomentum({ permissions: { mode: 'open' } })],
			database: db.db,
			multiTenancy: true,
			multiAccount: true,
			kek: Buffer.alloc(32, 77).toString('base64'),
		});
		const bound = corsair.withTenant('alpha', {
			accounts: { fundmomentum: 'fundmomentum-alpha-second' },
		}).fundmomentum;
		await bound.keys.issue_new_dek();
		await bound.keys.set_api_key(KEY);
		const signingKeys = {
			closes: 'fixture-signing-key-a',
			second: 'fixture-signing-key-b',
		};
		const routed: globalThis.URL[] = [];
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (_address, init) => {
				const current = new globalThis.URL(JSON.parse(String(init?.body)).url);
				routed.push(current);
				const hook = current.searchParams.get(
					'hook',
				) as keyof typeof signingKeys;
				return Response.json({
					subscription_id: `sub_${hook}`,
					secret: signingKeys[hook],
				});
			});
		await Promise.all([
			bound.api.subscriptions.create({ url: URL }),
			bound.api.subscriptions.create({ url: URL.replace('closes', 'second') }),
		]);
		expect(wire).toHaveBeenCalledTimes(2);
		for (const callback of routed) {
			const hook = callback.searchParams.get(
				'hook',
			) as keyof typeof signingKeys;
			const raw = JSON.stringify(close);
			const timestamp = Math.floor(Date.now() / 1000);
			const digest = createHmac('sha256', signingKeys[hook])
				.update(`${timestamp}.${raw}`)
				.digest('hex');
			await expect(
				processWebhook(
					corsair,
					{ 'fm-signature': `t=${timestamp},v1=${digest}` },
					raw,
					Object.fromEntries(callback.searchParams),
				),
			).resolves.toMatchObject({ response: { success: true } });
		}
		wire.mockResolvedValueOnce(
			Response.json({ subscription_id: 'sub_closes', secret: null }),
		);
		await expect(
			bound.api.subscriptions.create({ url: URL }),
		).resolves.toMatchObject({ subscription_id: 'sub_closes' });
		wire.mockResolvedValueOnce(
			Response.json({ subscription_id: 'sub_lost', secret: null }),
		);
		await expect(
			bound.api.subscriptions.create({ url: URL.replace('closes', 'lost') }),
		).rejects.toThrow('without a locally saved signing secret');
	} finally {
		db.cleanup();
	}
});

it('clamps a positive fund search credit cap to the published limit', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ funds: [] }));
	await api().funds.search({ max_credits: 26 });
	expect(
		new globalThis.URL(String(wire.mock.calls[0]?.[0])).searchParams.get(
			'max_credits',
		),
	).toBe('25');
});

it('drops a private credential echoed as an error property name', () => {
	const error = new ApiError(
		{ method: 'POST', url: '/_api/webhooks/test' },
		{
			url: '/_api/webhooks/test',
			ok: false,
			status: 400,
			statusText: '',
			body: { error: { message: 'Invalid callback', [KEY]: true } },
		},
		'HTTP 400',
	);
	expect(withoutRequestData(error, KEY).body).toEqual({
		error: { message: 'Invalid callback' },
	});
});

it('rejects invalid key characters before initializing HTTP headers', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}));
	await expect(
		makeFundmomentumRequest(
			{ key: 'mock-invalid\nsecond-line', options: {} },
			{
				method: 'GET',
				path: '/_api/v1/usage',
			},
		),
	).rejects.toThrow(
		'Fund Momentum API key contains characters invalid in an HTTP header',
	);
	expect(wire).not.toHaveBeenCalled();
});

it('normalizes spaces around a pasted key before building the auth header', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}));
	await makeFundmomentumRequest(
		{ key: ' mock-valid-key ', options: {} },
		{ method: 'GET', path: '/_api/v1/usage' },
	);
	expect(new Headers(wire.mock.calls[0]?.[1]?.headers).get('X-API-Key')).toBe(
		'mock-valid-key',
	);
});
