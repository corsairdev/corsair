import { createCorsair } from 'corsair/core';
import { desearch } from '../index';

const fakeKey = '<DESEARCH_API_KEY>';
const api = createCorsair({ plugins: [desearch({ key: fakeKey })] }).desearch
	.api;
let fetchMock: jest.SpyInstance<
	ReturnType<typeof fetch>,
	Parameters<typeof fetch>
>;

beforeEach(() => {
	fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected request'));
});

afterEach(() => jest.restoreAllMocks());

it('searches the web using the given result offset', async () => {
	const data = [
		{
			title: 'Corsair',
			snippet: 'Plugin framework',
			link: 'https://corsair.dev',
			highlights: null,
		},
	];
	fetchMock.mockResolvedValueOnce(Response.json({ data }));

	await expect(
		api.search.web({ query: 'corsair & plugins', start: 10 }),
	).resolves.toEqual({ data });
	const [request, options] = fetchMock.mock.calls[0]!;
	const url = new URL(String(request));
	expect(url.origin).toBe('https://api.desearch.ai');
	expect(url.pathname).toBe('/web');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		query: 'corsair & plugins',
		start: '10',
	});
	expect(options?.method).toBe('GET');
	expect(new Headers(options?.headers).get('Authorization')).toBe(fakeKey);
	expect(options?.redirect).toBe('error');
});

it('runs ranked search with a cited summary and returns usage information', async () => {
	const input = {
		query: 'corsair plugins',
		summary: true,
		count: 10,
		include_domains: ['corsair.dev'],
	} as const;
	const body = {
		results: [
			{ url: 'https://corsair.dev', title: 'Corsair', published_date: null },
		],
		summary: {
			text: 'Corsair has plugins.',
			citations: [{ index: 1, url: 'https://corsair.dev', title: 'Corsair' }],
		},
		meta: {},
		cost_usd: 0.01,
		usage_count: 1,
		service: 'search',
		currency: 'USD',
	};
	fetchMock.mockResolvedValueOnce(Response.json(body));

	await expect(
		api.search.ranked({
			...input,
			include_domains: [...input.include_domains],
		}),
	).resolves.toEqual(body);
	const [request, options] = fetchMock.mock.calls[0]!;
	expect(String(request)).toBe('https://api.desearch.ai/search');
	expect(options?.method).toBe('POST');
	expect(new Headers(options?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(options?.body))).toEqual(input);
});

it.each([
	['text', 'text/plain', 'Corsair\nA plugin framework'],
	['markdown', 'text/markdown', '# Corsair\n\nA plugin framework'],
	['html', 'text/html', '<h1>Corsair</h1>'],
] as const)(
	'extracts the exact %s response',
	async (format, contentType, content) => {
		const url = 'https://corsair.dev/docs?a=1&b=2';
		fetchMock.mockResolvedValueOnce(
			new Response(content, { headers: { 'Content-Type': contentType } }),
		);

		await expect(
			api.extract.page({ url, format, js: true, full_page: false, wait: 200 }),
		).resolves.toBe(content);
		const [request, options] = fetchMock.mock.calls[0]!;
		const target = new URL(String(request));
		expect(target.pathname).toBe('/web/extract');
		expect(Object.fromEntries(target.searchParams)).toEqual({
			url,
			format,
			js: 'true',
			full_page: 'false',
			wait: '200',
		});
		expect(options?.method).toBe('GET');
	},
);

it('round-trips the X cursor unchanged and returns an empty final page', async () => {
	const cursor = 'opaque+page/2=';
	const post = {
		id: '1',
		text: 'An example post',
		created_at: 'Wed Dec 02 09:00:00 +0000 2026',
		reply_count: 0,
		retweet_count: 0,
		like_count: 0,
		quote_count: 0,
		bookmark_count: 0,
		user: { username: 'example', is_blue_verified: null },
	};
	fetchMock
		.mockResolvedValueOnce(
			Response.json([post], { headers: { 'x-desearch-next-cursor': cursor } }),
		)
		.mockResolvedValueOnce(Response.json([]));

	const input = { query: '#corsair', sort: 'Latest' as const, verified: false };
	const page = await api.search.x(input);
	expect(page).toEqual({ posts: [post], nextCursor: cursor });
	await expect(
		api.search.x({ ...input, cursor: page.nextCursor }),
	).resolves.toEqual({ posts: [] });
	const [first, second] = fetchMock.mock.calls.map(
		([request]) => new URL(String(request)),
	);
	expect(first?.pathname).toBe('/twitter');
	expect(first?.searchParams.has('cursor')).toBe(false);
	expect(Object.fromEntries(second!.searchParams)).toEqual({
		query: '#corsair',
		sort: 'Latest',
		verified: 'false',
		cursor,
	});
});

it('rejects an invalid result offset or extraction URL before fetching', async () => {
	await expect(
		api.search.web({ query: 'corsair', start: 101 }),
	).rejects.toThrow();
	await expect(api.extract.page({ url: 'file:///example' })).rejects.toThrow();
	expect(fetchMock).not.toHaveBeenCalled();
});

it('keeps a malformed response out of the error message', async () => {
	fetchMock.mockResolvedValueOnce(
		new Response('{"data":[<DESEARCH_API_KEY>]}'),
	);
	await expect(api.search.web({ query: 'corsair' })).rejects.toThrow(
		'Desearch returned an invalid response',
	);
});

it('preserves rate-limit status and delay without replaying the request', async () => {
	fetchMock.mockResolvedValueOnce(
		new Response('Rate limited', {
			status: 429,
			headers: { 'retry-after': '2' },
		}),
	);

	await expect(api.search.ranked({ query: 'corsair' })).rejects.toMatchObject({
		status: 429,
		retryAfter: 2000,
	});
	expect(fetchMock).toHaveBeenCalledTimes(1);
});
