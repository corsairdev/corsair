import { performance } from 'node:perf_hooks';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { getxapiEndpointMeta } from './endpoints/catalog';
import { GetxapiManifestSchema, getxapiManifest } from './endpoints/manifest';
import type { GetxapiContext, GetxapiOperationId } from './index';
import {
	createGetxapiOperation,
	GETXAPI_OPERATION_IDS,
	getGetxapiOutputSchema,
	getxapi,
} from './index';
import type { Echo } from './privacy';
import { collectEcho, scrubText } from './privacy';
import fixtures from './wire-fixtures.json';

const key = 'mock-getxapi-auth';
const ctx = { key } as GetxapiContext;
const webhookId = '8f14e45f-ceea-467a-9f2b-1c3d4e5f6a7b';

it('covers all included routes and marks the monitoring mutations destructive', () => {
	expect(GetxapiManifestSchema.safeParse(getxapiManifest).success).toBe(true);
	expect(fixtures.map((fixture) => fixture.id)).toEqual([
		...GETXAPI_OPERATION_IDS,
	]);
	expect(getxapiEndpointMeta['monitors.create'].riskLevel).toBe('destructive');
	expect(getxapiEndpointMeta['monitors.update'].riskLevel).toBe('destructive');
	expect(getxapiEndpointMeta['webhooks.delete'].riskLevel).toBe('destructive');
});

it.each(fixtures)(
	'$id sends the documented wire request',
	async ({ id, method, url, body, args, status, response }) => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(response, { status }));
		const result = await createGetxapiOperation(id as GetxapiOperationId)(
			ctx,
			args as never,
		);
		expect(fetch).toHaveBeenCalledTimes(1);
		const [actual, init] = fetch.mock.calls[0] ?? [];
		expect(init?.method).toBe(method);
		const target = new URL(String(actual));
		target.searchParams.sort();
		expect(target.toString()).toBe(url);
		expect(new Headers(init?.headers).get('Authorization')).toBe(
			`Bearer ${key}`,
		);
		if (body) {
			expect(new Headers(init?.headers).get('Content-Type')).toBe(
				'application/json',
			);
			expect(JSON.parse(String(init?.body))).toEqual(body);
		} else expect(init?.body).toBeUndefined();
		expect(getGetxapiOutputSchema(id).safeParse(response).success).toBe(true);
		expect(result).toBeDefined();
	},
);

it('uses the documented next_cursor when paging', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ tweets: [], has_more: true, next_cursor: 'DAABCgABG' }),
		)
		.mockResolvedValueOnce(Response.json({ tweets: [], has_more: false }));
	const search = createGetxapiOperation('posts.search');
	const first = await search(ctx, { q: 'from:nasa', product: 'Latest' });
	expect(first.has_more).toBe(true);
	expect(first.next_cursor).toBe('DAABCgABG');
	await expect(
		search(ctx, {
			q: 'from:nasa',
			product: 'Latest',
			cursor: first.next_cursor ?? undefined,
		}),
	).resolves.toMatchObject({ has_more: false });
	expect(fetch.mock.calls.map(([url]) => url)).toEqual([
		'https://api.getxapi.com/twitter/tweet/advanced_search?q=from%3Anasa&product=Latest',
		'https://api.getxapi.com/twitter/tweet/advanced_search?q=from%3Anasa&product=Latest&cursor=DAABCgABG',
	]);
});

it('attaches a monitor to an existing webhook with the documented JSON body', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			monitor_id: 'b7e2c910-4f38-4a5d-9c81-2e6a7f0d3b45',
			webhook_id: webhookId,
			status: 'active',
		}),
	);
	const args = {
		userName: 'elonmusk',
		webhook_id: webhookId,
		tier: 'fast' as const,
	};
	await expect(
		createGetxapiOperation('monitors.create')(ctx, args),
	).resolves.toMatchObject({ status: 'active' });
	const [url, options] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://api.getxapi.com/twitter/monitor/add');
	expect(options?.method).toBe('POST');
	expect(JSON.parse(String(options?.body))).toEqual(args);
});

it('sends a DELETE with webhook_id in the query string', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ status: 'deleted' }));
	await createGetxapiOperation('webhooks.delete')(ctx, {
		webhook_id: webhookId,
	});
	expect(fetch).toHaveBeenCalledWith(
		`https://api.getxapi.com/twitter/monitor/webhook/delete?webhook_id=${webhookId}`,
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('preserves the monitoring API 429 reason and retry delay without waiting through the window', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: 'Webhook rate limit exceeded. Please try again later.',
				retry_after: 42,
			},
			{ status: 429, headers: { 'Retry-After': '42' } },
		),
	);
	await expect(
		createGetxapiOperation('webhooks.list')(ctx, {}),
	).rejects.toMatchObject({
		status: 429,
		retryAfter: 42_000,
		message: expect.stringContaining(
			'Webhook rate limit exceeded. Please try again later.',
		),
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('rejects an empty read response and keeps an accepted write from replaying', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null))
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	await expect(createGetxapiOperation('account.get')(ctx, {})).rejects.toThrow(
		'returned an empty response body',
	);
	await expect(
		createGetxapiOperation('webhooks.delete')(ctx, { webhook_id: webhookId }),
	).resolves.toEqual({ ok: true, status: 200 });
});

it('keeps a numeric account balance equal to the credential and removes credential fields', async () => {
	const data = {
		credits_remaining: 42,
		signing_secret: '42',
		query: { apiKey: '42' },
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(data));
	await expect(
		createGetxapiOperation('account.get')({ ...ctx, key: '42' }, {}),
	).resolves.toEqual({ credits_remaining: 42 });
});

it('ignores empty echo values, redacts short credentials, and bounds long diagnostics', () => {
	const echoes: Echo[] = [];
	for (const [name, value] of [
		['password', ''],
		['title', ''],
		['title', ' '],
		['password', '--..'],
		['apiKey', '4850'],
	]) {
		collectEcho(value, {}, name ?? '', echoes);
	}
	expect(scrubText('Invalid credentials --.. and 4850', echoes)).toBe(
		'Invalid credentials [REDACTED] and [REDACTED]',
	);
	const start = performance.now();
	expect(scrubText('A'.repeat(80_000), echoes)).toBe('[REDACTED]');
	expect(performance.now() - start).toBeLessThan(1_000);
});

it('prefers the connection key and falls back on the default tenant', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'getxapi', 'default');
		const corsair = createCorsair({
			plugins: [getxapi({ key })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ credits_remaining: 5 }))
			.mockResolvedValueOnce(Response.json({ credits_remaining: 2 }));
		await corsair.getxapi.api.account.get({});
		await corsair.getxapi.keys.issue_new_dek();
		await corsair.getxapi.keys.set_api_key('stored-mock-getxapi');
		await corsair.getxapi.api.account.get({});
		expect(
			fetch.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('Authorization'),
			),
		).toEqual([`Bearer ${key}`, 'Bearer stored-mock-getxapi']);
	} finally {
		db.cleanup();
	}
});

it('rejects packed batch entries and accepts X URLs as a single post id', async () => {
	const posts = createGetxapiOperation('posts.getMany');
	const users = createGetxapiOperation('users.getMany');
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ status: 'success', data: { tweets: [], not_found: [] } }),
		);
	await expect(posts(ctx, { tweet_ids: ['1,2'] })).rejects.toThrow('tweet_ids');
	await expect(users(ctx, { user_ids: ['3,4'] })).rejects.toThrow('user_ids');
	await expect(
		posts(ctx, {
			tweet_ids: ['https://x.com/space/status/1815432109876543210'],
		}),
	).resolves.toBeDefined();
	expect(
		new URL(String(fetch.mock.calls[0]?.[0])).searchParams.get('tweet_ids'),
	).toBe('1815432109876543210');
});

it('rejects unusable inputs and separates an unrecognized 2xx body from a delivery result', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ delivered: 'false', http_status: 401 }),
		);
	await expect(
		createGetxapiOperation('articles.get')(ctx, { article_id: '101' } as never),
	).rejects.toThrow('id');
	const monitor_id = 'b7e2c910-4f38-4a5d-9c81-2e6a7f0d3b45';
	await expect(
		createGetxapiOperation('monitors.update')(ctx, { monitor_id }),
	).rejects.toThrow('action');
	await expect(
		createGetxapiOperation('webhooks.sendTest')(ctx, {
			webhook_id: '8f14e45f-ceea-467a-9f2b-1c3d4e5f6a7b',
		}),
	).resolves.toEqual({
		ok: true,
		status: 200,
		body: { delivered: 'false', http_status: 401 },
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('redacts oversized request echoes and preserves HTTP error status on malformed UTF-16', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ error: 'Bad x%EF%BF%BD query' }, { status: 400 }),
		);
	const malformed = 'query-x' + String.fromCharCode(0xd800);
	await expect(
		createGetxapiOperation('posts.search')(ctx, {
			q: malformed,
			product: 'Latest',
		}),
	).rejects.toMatchObject({ status: 400 });
	const echoes: Echo[] = [];
	collectEcho('A'.repeat(250_000), {}, 'screenshot', echoes);
	expect(scrubText('Bad AAAAAA screenshot', echoes)).toBe('[REDACTED]');
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('redacts both URI and form spellings of a personal search value', () => {
	const echoes: Echo[] = [];
	collectEcho("o'connor@example.test", {}, 'q', echoes);
	expect(
		scrubText(
			"Invalid o'connor%40example.test and o%27connor%40example.test",
			echoes,
		),
	).toBe('Invalid [REDACTED] and [REDACTED]');
});
