import { performance } from 'node:perf_hooks';
import { createCorsair, PermissionRequiredError } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { twitterdataEndpointMeta } from './endpoints/catalog';
import {
	TwitterdataManifestSchema,
	twitterdataManifest,
} from './endpoints/manifest';
import type { TwitterdataContext, TwitterdataOperationId } from './index';
import {
	createTwitterdataOperation,
	getTwitterdataOutputSchema,
	TWITTERDATA_OPERATION_IDS,
	twitterdata,
} from './index';
import type { Echo } from './privacy';
import { collectEcho, scrubText } from './privacy';
import fixtures from './wire-fixtures.json';

const key = 'mock-twitterdata-auth';
const ctx = { key } as TwitterdataContext;
const response = (
	body: unknown,
	status = 200,
	headers?: Record<string, string>,
) => Response.json(body, { status, headers });

it('covers each public API-key route', () => {
	expect(TwitterdataManifestSchema.safeParse(twitterdataManifest).success).toBe(
		true,
	);
	expect(fixtures.map(({ id }) => id)).toEqual([...TWITTERDATA_OPERATION_IDS]);
	expect(twitterdataEndpointMeta['users.get'].riskLevel).toBe('read');
	expect(twitterdataEndpointMeta['posts.getMany'].riskLevel).toBe(
		'destructive',
	);
});

it.each(fixtures)(
	'$id sends the documented query and parses the response',
	async ({ id, url, args, response: body }) => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response(body));
		const output = await createTwitterdataOperation(
			id as TwitterdataOperationId,
		)(ctx, args as never);
		expect(fetch).toHaveBeenCalledTimes(1);
		const [actual, init] = fetch.mock.calls[0] ?? [];
		expect(String(actual)).toBe(url);
		expect(init?.method).toBe('GET');
		expect(new Headers(init?.headers).get('Authorization')).toBe(
			`Bearer ${key}`,
		);
		expect(init?.body).toBeUndefined();
		expect(getTwitterdataOutputSchema(id).safeParse(output).success).toBe(true);
	},
);

it('follows the published meta.next_cursor on a second page', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response({
				data: [],
				meta: {
					has_more: true,
					next_cursor: 'C_1700340',
					limit: 20,
					credits_used: 100,
				},
			}),
		)
		.mockResolvedValueOnce(
			response({
				data: [],
				meta: { has_more: false, limit: 20, credits_used: 100 },
			}),
		);
	const search = createTwitterdataOperation('posts.search');
	const first = await search(ctx, { query: 'from:openai', limit: 20 });
	expect(first.meta?.next_cursor).toBe('C_1700340');
	await expect(
		search(ctx, {
			query: 'from:openai',
			limit: 20,
			cursor: first.meta?.next_cursor ?? undefined,
		}),
	).resolves.toMatchObject({ meta: { has_more: false } });
	expect(fetch.mock.calls.map(([url]) => url)).toEqual([
		'https://api.twitterdata.io/v1/tweets/search?query=from%3Aopenai&limit=20',
		'https://api.twitterdata.io/v1/tweets/search?query=from%3Aopenai&limit=20&cursor=C_1700340',
	]);
});

it('joins two tweet IDs into one comma-separated field', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response({ data: [], meta: { credits_used: 15 } }));
	await createTwitterdataOperation('posts.getMany')(ctx, {
		tweet_ids: ['1815432109876543210', '1815432109876543211'],
	});
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://api.twitterdata.io/v1/tweets?tweet_ids=1815432109876543210%2C1815432109876543211',
	);
});

it('rejects duplicate IDs and ambiguous selectors before fetch', async () => {
	await expect(
		createTwitterdataOperation('posts.getMany')(ctx, {
			tweet_ids: ['1815432109876543210', '1815432109876543210'],
		}),
	).rejects.toThrow('must contain unique values');
	await expect(
		createTwitterdataOperation('analytics.getOverview')(ctx, {
			username: 'openai',
			user_id: '16292113',
		}),
	).rejects.toThrow('exactly one');
	await expect(
		createTwitterdataOperation('analytics.getOverview')(ctx, {}),
	).rejects.toThrow(/username.*user_id/);
});

it('rejects a bodyless success and returns the numeric balance intact on the next call', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	fetch.mockResolvedValueOnce(new Response(null));
	const credits = createTwitterdataOperation('account.getCredits');
	await expect(credits(ctx, {})).rejects.toThrow(
		'returned an empty response body',
	);
	fetch.mockResolvedValueOnce(
		response({
			data: { credit_balance: 1000, api_key: '1000' },
			meta: { credits_used: 0 },
		}),
	);
	await expect(credits({ ...ctx, key: '1000' }, {})).resolves.toEqual({
		data: { credit_balance: 1000 },
		meta: { credits_used: 0 },
	});
});

it('uses the published nested error fields and strips echoed values', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response(
			{
				error: {
					code: 'invalid_request',
					message: 'Invalid username openai with --..',
				},
				request_id: 'req_045',
			},
			400,
		),
	);
	await expect(
		createTwitterdataOperation('users.get')(
			{ ...ctx, key: '--..' },
			{ username: 'openai' },
		),
	).rejects.toMatchObject({
		status: 400,
		message: expect.stringContaining(
			'invalid_request: Invalid username [REDACTED] with [REDACTED]',
		),
	});
});

it('honors a short Retry-After value on 429', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	fetch.mockResolvedValueOnce(
		response(
			{
				error: {
					code: 'rate_limit',
					message: 'Account request rate limit exceeded',
				},
			},
			429,
			{ 'Retry-After': '0' },
		),
	);
	fetch.mockResolvedValueOnce(
		response({ data: { credit_balance: 1000 }, meta: { credits_used: 0 } }),
	);
	await expect(
		createTwitterdataOperation('account.getCredits')(ctx, {}),
	).resolves.toMatchObject({ data: { credit_balance: 1000 } });
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('ignores empty fields, masks digit and punctuation credentials and bounds long diagnostics', () => {
	const echoes: Echo[] = [];
	for (const [name, value] of [
		['password', ''],
		['search', ''],
		['firstName', ' '],
		['password', '--..'],
		['apiKey', '9856'],
	]) {
		collectEcho(value, {}, name ?? '', echoes);
	}
	expect(scrubText('Invalid query --.. and 9856', echoes)).toBe(
		'Invalid query [REDACTED] and [REDACTED]',
	);
	const start = performance.now();
	expect(scrubText('A'.repeat(80_000), echoes)).toBe('[REDACTED]');
	expect(performance.now() - start).toBeLessThan(1_000);
});

it('uses a stored key ahead of the default-tenant option', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'twitterdata', 'default');
		const corsair = createCorsair({
			plugins: [twitterdata({ key })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				response({ data: { credit_balance: 1000 }, meta: { credits_used: 0 } }),
			)
			.mockResolvedValueOnce(
				response({ data: { credit_balance: 1000 }, meta: { credits_used: 0 } }),
			);
		await corsair.twitterdata.api.account.getCredits({});
		await corsair.twitterdata.keys.issue_new_dek();
		await corsair.twitterdata.keys.set_api_key('stored-mock-twitterdata');
		await corsair.twitterdata.api.account.getCredits({});
		expect(
			fetch.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('Authorization'),
			),
		).toEqual([`Bearer ${key}`, 'Bearer stored-mock-twitterdata']);
	} finally {
		db.cleanup();
	}
});

it('returns the documented ranking asset without disclosing credentials', async () => {
	const token = {
		name: 'Mock Asset',
		symbol: 'MOCK',
		image: 'https://example.com/asset.png',
	};
	const payload = {
		data: [
			{
				rank: 1,
				user: { user_id: '16292113', username: 'example' },
				token: { ...token, access_token: 'synthetic-credential' },
			},
		],
		meta: { credits_used: 5, has_more: false, limit: 20, offset: 0 },
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(payload));
	const result = await createTwitterdataOperation('analytics.listRankings')(
		ctx,
		{
			category: 'data',
			time_range: '7d',
			limit: 20,
			offset: 0,
		},
	);
	expect(result.data?.[0]?.token).toEqual(token);
	expect(JSON.stringify(result)).not.toContain('synthetic-credential');
});

it('blocks per-item batches before fetch in the default permission mode', async () => {
	const db = createTestDatabase();
	const log = jest.spyOn(console, 'log').mockImplementation(() => {});
	try {
		await createIntegrationAndAccount(db.db, 'twitterdata', 'default');
		await db.db.schema
			.createTable('corsair_permissions')
			.addColumn('id', 'text', (column) => column.primaryKey())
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
		const corsair = createCorsair({
			plugins: [twitterdata({ key })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			corsair.twitterdata.api.posts.getMany({
				tweet_ids: ['1815432109876543210', '1815432109876543211'],
			}),
		).rejects.toBeInstanceOf(PermissionRequiredError);
		expect(fetch).not.toHaveBeenCalled();
		await expect(
			db.db.selectFrom('corsair_permissions').select('status').execute(),
		).resolves.toEqual([{ status: 'pending' }]);
	} finally {
		log.mockRestore();
		db.cleanup();
	}
});
