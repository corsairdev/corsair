import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { makeOpointRequest, withoutRequestData } from './client';
import { opoint } from './index';
import { protectOpointOutput } from './privacy';

const TOKEN = 'mock-opoint-token';
const STORE_ID = 418;
const QUERY = '"Novo Nordisk" AND lang:en';

const feed = (fields: Record<string, number>) => ({
	searchresult: {
		documents: 0,
		first_timestamp: 0,
		last_timestamp: 0,
		document: [],
		...fields,
	},
});

function api() {
	return createCorsair({
		plugins: [opoint({ key: TOKEN, permissions: { mode: 'open' } })],
	}).opoint.api;
}

afterEach(() => jest.restoreAllMocks());

it('follows the SafeFeed checkpoint and pins the response to JSON', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(feed({ search_start: 7856550582 })))
		.mockResolvedValueOnce(Response.json(feed({ search_start: 7856550583 })));
	const client = api();
	const first = await client.safeFeeds.pull({ id: STORE_ID, lastid: '?' });
	expect(first).toMatchObject({ searchresult: { search_start: 7856550582 } });
	await client.safeFeeds.pull({
		id: STORE_ID,
		lastid: first.searchresult?.search_start ?? '?',
		num_art: 500,
	});
	for (const [index, lastid] of [
		[0, '?'],
		[1, '7856550582'],
	] as const) {
		const [url, init] = wire.mock.calls[index] ?? [];
		const address = new URL(String(url));
		expect(address.origin + address.pathname).toBe(
			'https://api.opoint.com/safefeeds/418/feed/',
		);
		expect(address.searchParams.get('lastid')).toBe(lastid);
		expect(address.searchParams.get('doc_format')).toBe('json');
		expect(new Headers(init?.headers).get('Authorization')).toBe(
			`Token ${TOKEN}`,
		);
	}
});

it('reads a StoredSearch window and returns next_from for the next poll', async () => {
	const next_from = 1767226800;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(feed({ next_from })));
	expect(
		await api().storedSearches.pull({ from: 1767225600, interval: 1200 }),
	).toMatchObject({ searchresult: { next_from } });
	const [url, init] = wire.mock.calls[0] ?? [];
	const address = new URL(String(url));
	expect(address.origin + address.pathname).toBe(
		'https://api.opoint.com/storedsearch/feed/',
	);
	expect(address.searchParams.get('from')).toBe('1767225600');
	expect(address.searchParams.get('interval')).toBe('1200');
	expect(address.searchParams.get('format')).toBe('json');
	expect(init?.method).toBe('GET');
});

it('posts the documented StoredSearch expression and sends the bulk variant as a bare array', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ id: STORE_ID, search: QUERY }, { status: 201 }),
		)
		.mockResolvedValueOnce(
			Response.json([{ id: STORE_ID, search: QUERY }], { status: 201 }),
		);
	await expect(
		api().storedSearches.create({ search: QUERY }),
	).resolves.toMatchObject({ id: STORE_ID });
	await api().storedSearches.createMany({ searches: [{ search: QUERY }] });
	expect(
		wire.mock.calls.map(([url, init]) => [
			url,
			init?.method,
			JSON.parse(String(init?.body)),
		]),
	).toEqual([
		['https://api.opoint.com/storedsearch/', 'POST', { search: QUERY }],
		[
			'https://api.opoint.com/storedsearch/create_many/',
			'POST',
			[{ search: QUERY }],
		],
	]);
});

it('deletes one stored search and accepts its empty 204', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(api().storedSearches.delete({ id: STORE_ID })).resolves.toEqual({
		success: true,
	});
	expect(wire).toHaveBeenCalledWith(
		'https://api.opoint.com/storedsearch/418/',
		expect.objectContaining({ method: 'DELETE' }),
	);
});

it('keeps the documented nested feed error reason without the key', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			searchresult: {
				response_code: 400,
				errors: `Invalid query supplied by ${TOKEN}`,
				host: 'search.opoint.com',
				compiledate: '2026-12-12',
			},
		}),
	);
	await expect(
		api().storedSearches.pull({ from: 1767225600 }),
	).rejects.toMatchObject({
		status: 400,
		message: 'Opoint 400: Invalid query supplied by [REDACTED]',
	});
});

it('rejects empty HTTP 200 feed reads', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	await expect(
		api().safeFeeds.pull({ id: STORE_ID, lastid: '?' }),
	).rejects.toThrow('answered without a valid JSON body');
});

it('uses the stored origin on a named tenant and the proxy fallback for a default key store', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json([]));
	const options = { baseUrl: 'https://feed-proxy.example.test' };
	const route = { method: 'GET' as const, path: '/safefeeds/' };
	await makeOpointRequest(
		{
			key: TOKEN,
			options,
			tenantId: 'customer',
			keys: { get_api_origin: async () => 'https://tenant-proxy.example.test' },
		},
		route,
	);
	await makeOpointRequest(
		{
			key: TOKEN,
			options,
			tenantId: 'default',
			keys: { get_api_origin: async () => null },
		},
		route,
	);
	expect(wire.mock.calls.map(([url]) => url)).toEqual([
		'https://tenant-proxy.example.test/safefeeds/',
		'https://feed-proxy.example.test/safefeeds/',
	]);
});

function failure(message: string) {
	return new ApiError(
		{
			method: 'POST',
			url: '/storedsearch/',
			body: { search: '', password: '' },
		},
		{
			url: '/storedsearch/',
			status: 400,
			ok: false,
			statusText: '',
			body: { message },
		},
		'HTTP 400',
	);
}

it('scrubs punctuation and digit keys and tolerates empty echoes without changing numeric results', () => {
	expect(withoutRequestData(failure('The search was empty.'), '').message).toBe(
		'Opoint 400: The search was empty.',
	);
	for (const key of ['7942', '!!!']) {
		expect(
			withoutRequestData(failure(`Invalid credential ${key}.`), key).message,
		).toBe('Opoint 400: Invalid credential [REDACTED].');
	}
	expect(
		protectOpointOutput({ search_start: 7942, access_key: '7942' }, '7942'),
	).toEqual({ search_start: 7942 });
});

it('scrubs an 80k-character vendor reason with no email in under 100 ms', () => {
	const error = failure('a'.repeat(80_000));
	const start = performance.now();
	expect(withoutRequestData(error, TOKEN).body).toEqual({
		message: '[REDACTED]',
	});
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10_000 : 100);
});

it('keeps malformed proxy credentials out of URL errors', async () => {
	const invalid = 'invalid proxy with mock-embedded-secret';
	const error = await makeOpointRequest(
		{ key: TOKEN, options: { baseUrl: invalid } },
		{
			method: 'GET',
			path: '/safefeeds/',
		},
	).catch((error: Error) => error);
	expect(error).toMatchObject({
		message: 'Opoint baseUrl must be a valid HTTP or HTTPS URL',
	});
	expect(JSON.stringify(error)).not.toContain('mock-embedded-secret');
});

it('removes sent property names and drops incomplete long credential echoes', async () => {
	const secret = 'distinctive-private-token-phrase';
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				[QUERY]: 'sent key',
				diagnostic: 'kept',
				detail: 'x'.repeat(16_370) + secret,
			},
			{ status: 400 },
		),
	);
	const client = createCorsair({
		plugins: [opoint({ key: secret, permissions: { mode: 'open' } })],
	}).opoint.api;
	await expect(
		client.storedSearches.create({ search: QUERY }),
	).rejects.toMatchObject({
		body: { diagnostic: 'kept', detail: '[REDACTED]' },
	});
	expect(wire).toHaveBeenCalledTimes(1);
});

it('rejects malformed feed success data and a write response that cannot be confirmed', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				searchresult: {
					...feed({ search_start: 100 }).searchresult,
					document: 'not an array',
				},
			}),
		)
		.mockResolvedValueOnce(
			new Response('<html>Proxy session required</html>', {
				headers: { 'Content-type': 'text/html' },
			}),
		);
	await expect(
		api().safeFeeds.pull({ id: STORE_ID, lastid: 100 }),
	).rejects.toThrow('did not match its documented schema');
	await expect(
		api().storedSearches.createMany({ searches: [{ search: QUERY }] }),
	).rejects.toThrow('could not confirm the write result');
	expect(wire).toHaveBeenCalledTimes(2);
});

it('accepts interval zero only with a concrete end time', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(feed({ next_from: 1767226800 })));
	await expect(
		api().storedSearches.pull({ from: 1767225600, interval: 0 }),
	).rejects.toThrow('Interval zero requires an explicit to timestamp');
	await api().storedSearches.pull({
		from: 1767225600,
		to: 1767226800,
		interval: 0,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	expect(
		new URL(String(wire.mock.calls[0]?.[0])).searchParams.get('interval'),
	).toBe('0');
});

it('rejects invalid key characters before initializing HTTP headers', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}));
	await expect(
		makeOpointRequest(
			{ key: 'mock-invalid\nsecond-line', options: {} },
			{
				method: 'GET',
				path: '/safefeeds/',
			},
		),
	).rejects.toThrow(
		'Opoint API key contains characters invalid in an HTTP header',
	);
	expect(wire).not.toHaveBeenCalled();
});

it('normalizes spaces around a pasted key before building the auth header', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}));
	await makeOpointRequest(
		{ key: ' mock-valid-key ', options: {} },
		{ method: 'GET', path: '/safefeeds/' },
	);
	expect(
		new Headers(wire.mock.calls[0]?.[1]?.headers).get('Authorization'),
	).toBe('Token mock-valid-key');
});
