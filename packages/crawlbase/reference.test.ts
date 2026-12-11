// Hand-written wire tests: literal URLs, headers and bodies, with response
// bodies from Crawlbase's documentation (https://crawlbase.com/docs) and, where
// the docs show none, the live answers recorded on 2026-12-08 (token replaced).
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { crawlbase } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const KEY = 'TestTok3nAbCdEfGh12345678';
const api = createCorsair({ plugins: [crawlbase({ key: KEY })] }).crawlbase.api;

afterEach(() => jest.restoreAllMocks());

type Seen = {
	url: URL;
	method?: string;
	headers: Headers;
	body?: RequestInit['body'];
};

/** Answers the next fetch calls in order and records what was sent. */
function respond(...responses: Response[]) {
	const seen: Seen[] = [];
	const spy = noFetch();
	for (const response of responses) {
		spy.mockImplementationOnce(async (input, init) => {
			const request = input instanceof Request ? input : undefined;
			seen.push({
				url: new URL(request ? request.url : String(input)),
				method: init?.method ?? request?.method,
				headers: new Headers(init?.headers ?? request?.headers),
				body: init?.body ?? (request ? await request.text() : undefined),
			});
			return response;
		});
	}
	return seen;
}

/** Fails any fetch a test did not script, so nothing reaches the network. */
function noFetch() {
	return jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
		throw new Error('unexpected request');
	});
}

/** The one request a test made. */
function only(seen: Seen[]): Seen {
	expect(seen).toHaveLength(1);
	const [call] = seen;
	if (!call) throw new Error('no request was sent');
	return call;
}

function query(seen: Seen[]) {
	return Object.fromEntries(only(seen).url.searchParams.entries());
}

/** The error a call rejected with. */
async function rejection(promise: Promise<unknown>): Promise<ApiError> {
	try {
		await promise;
	} catch (error) {
		return error as ApiError;
	}
	throw new Error('expected the call to fail');
}

/** A body as storage.getMany sends it: gzip, then base64. */
async function gzipBase64(text: string): Promise<string> {
	const stream = new Blob([text])
		.stream()
		.pipeThrough(new CompressionStream('gzip'));
	const bytes = new Uint8Array(await new Response(stream).arrayBuffer());
	return btoa(String.fromCharCode(...bytes));
}

// https://crawlbase.com/docs/crawling-api#response : "HTML response".
it('crawls a page as HTML with the token in the query and the metadata from headers', async () => {
	const html =
		'<!doctype html><html>\n  <head>...</head>\n  <body>... (full page HTML) ...</body>\n</html>';
	const seen = respond(
		new Response(html, {
			headers: {
				'Content-Type': 'text/html',
				url: 'https://github.com/crawlbase',
				original_status: '200',
				cb_status: '200',
				'X-Domain-Complexity': 'standard',
			},
		}),
	);
	await expect(
		api.pages.get({ url: 'https://github.com/crawlbase', format: 'html' }),
	).resolves.toEqual({
		contentType: 'text/html',
		text: html,
		cbStatus: 200,
		originalStatus: 200,
		url: 'https://github.com/crawlbase',
		rid: null,
		domainComplexity: 'standard',
		screenshotUrl: null,
		originalHeaders: null,
		originalSetCookie: null,
		storedAt: null,
		remaining: null,
	});
	expect(only(seen).method).toBe('GET');
	expect(only(seen).url.origin + only(seen).url.pathname).toBe(
		'https://api.crawlbase.com/',
	);
	expect(query(seen)).toEqual({
		url: 'https://github.com/crawlbase',
		format: 'html',
		token: KEY,
	});
});

// https://crawlbase.com/docs/crawling-api#response : "Markdown response".
it('returns a Markdown page as text', async () => {
	const seen = respond(
		new Response('# crawlbase\n... (markdown text of the page) ...', {
			headers: {
				'Content-Type': 'text/markdown; charset=utf-8',
				'X-Markdown-Flavor': 'GitHub Flavored Markdown (GFM)',
				'X-Markdown-Features': 'tables,lists',
				'X-Markdown-Base-URL': 'github.com',
				'X-Markdown-Generator': 'ProxyCrawl-API',
				url: 'https://github.com/crawlbase',
				original_status: '200',
				cb_status: '200',
			},
		}),
	);
	const page = await api.pages.get({
		url: 'https://github.com/crawlbase',
		format: 'md',
		md_readability: true,
	});
	expect(page).toMatchObject({
		contentType: 'text/markdown; charset=utf-8',
		text: '# crawlbase\n... (markdown text of the page) ...',
		cbStatus: 200,
		originalStatus: 200,
		url: 'https://github.com/crawlbase',
	});
	expect(query(seen)).toMatchObject({ format: 'md', md_readability: 'true' });
});

// Crawlbase passes the target's Content-Type through; 0xE9 is "é" in windows-1252.
it('decodes a page in the charset its Content-Type names', async () => {
	respond(
		new Response(new Uint8Array([0x63, 0x61, 0x66, 0xe9]), {
			headers: {
				'Content-Type': 'text/html; charset=windows-1252',
				original_status: '200',
				cb_status: '200',
			},
		}),
	);
	const page = await api.pages.get({ url: 'https://github.com/crawlbase' });
	expect(page).toMatchObject({ text: 'café' });
});

it('raises a format=json answer that is not valid JSON instead of returning it as text', async () => {
	respond(
		new Response('{"original_status": 200, "pc_status": 200, "body": "<html', {
			headers: { 'Content-Type': 'application/json; charset=utf-8' },
		}),
	);
	await expect(
		api.pages.get({ url: 'https://github.com/crawlbase', format: 'json' }),
	).rejects.toThrow(
		'Crawlbase pages.get sent a format=json answer that is not valid JSON',
	);
});

// https://crawlbase.com/docs/crawling-api#response : "JSON response". With
// store=true the envelope also carries storage_url, which Crawlbase builds
// with the account token (seen live 2026-12-08).
it('returns the format=json envelope without the storage_url that holds the token', async () => {
	const envelope = {
		original_status: 200,
		pc_status: 200,
		cb_status: 200,
		url: 'https://github.com/crawlbase',
		storage_url: `https://api.crawlbase.com/storage?token=${KEY}&rid=74c07b86b26fb911bbb9c2ee`,
		domain_complexity: 'standard',
		body: '<!doctype html><html>... (full page HTML) ...</html>',
	};
	respond(Response.json(envelope));
	const page = await api.pages.get({
		url: 'https://github.com/crawlbase',
		format: 'json',
		store: true,
	});
	expect(page).toMatchObject({
		contentType: 'application/json',
		json: {
			original_status: 200,
			pc_status: 200,
			cb_status: 200,
			url: 'https://github.com/crawlbase',
			domain_complexity: 'standard',
			body: '<!doctype html><html>... (full page HTML) ...</html>',
		},
		cbStatus: 200,
		originalStatus: 200,
		url: 'https://github.com/crawlbase',
		rid: '74c07b86b26fb911bbb9c2ee',
		domainComplexity: 'standard',
	});
	expect(page.json).not.toHaveProperty('storage_url');
	expect(JSON.stringify(page)).not.toContain(KEY);
});

// Live 2026-12-08: an html page crawled with store=true has no rid header,
// only storage_url (with the account token) next to the usual metadata.
it('reads the rid of a stored HTML page out of storage_url and drops the token', async () => {
	respond(
		new Response('<!DOCTYPE html>\n<html lang="en-us"></html>', {
			headers: {
				'Content-Type': 'text/html',
				pc_status: '200',
				cb_status: '200',
				original_status: '200',
				url: 'https://books.toscrape.com/',
				'x-domain-complexity': 'standard',
				storage_url: `https://api.crawlbase.com/storage?token=${KEY}&rid=fbd7e0bf45292aff67bbf902`,
			},
		}),
	);
	const page = await api.pages.get({
		url: 'https://books.toscrape.com/',
		store: true,
	});
	expect(page.rid).toBe('fbd7e0bf45292aff67bbf902');
	expect(JSON.stringify(page)).not.toContain(KEY);
});

// https://crawlbase.com/docs/crawling-api#request-parameters : get_headers
// returns the target's headers "prefixed as original_header_*".
it("returns the target's headers without their original_header_ prefix", async () => {
	respond(
		new Response('<html></html>', {
			headers: {
				'Content-Type': 'text/html',
				cb_status: '200',
				original_status: '200',
				url: 'https://github.com/crawlbase',
				original_header_x_frame_options: 'deny',
				original_set_cookie: 'logged_in=no; Path=/',
			},
		}),
	);
	const page = await api.pages.get({
		url: 'https://github.com/crawlbase',
		get_headers: true,
		get_cookies: true,
	});
	expect(page.originalHeaders).toEqual({ x_frame_options: 'deny' });
	expect(page.originalSetCookie).toBe('logged_in=no; Path=/');
});

// https://crawlbase.com/docs/crawling-api#request-parameters : pdf=true
// returns "the PDF file as the response body (Content-Type: application/pdf)".
it('returns pdf=true as a file', async () => {
	respond(
		new Response(new Uint8Array([37, 80, 68, 70, 45, 49, 46, 55]), {
			headers: {
				'Content-Type': 'application/pdf',
				'Content-Disposition': 'inline',
				cb_status: '200',
				original_status: '200',
				url: 'https://github.com/crawlbase',
			},
		}),
	);
	const page = await api.pages.get({
		url: 'https://github.com/crawlbase',
		javascript: true,
		pdf: true,
	});
	expect(page.contentType).toBe('application/pdf');
	expect(page.file).toMatchObject({
		contentType: 'application/pdf',
		byteLength: 8,
	});
	expect(page.text).toBeUndefined();
});

// https://crawlbase.com/docs/status-codes : HTTP 520 = "The crawl failed.
// cb_status says why. Not charged." Body and headers seen live 2026-12-08.
it("raises a failed crawl (520) as a server error with Crawlbase's reason, retried for reads", async () => {
	const failed = () =>
		new Response(
			'Request failed, with status codes original_status: 0 and pc_status: 0. Please try the request again, as this one is not charged, or contact support if the problem persists.',
			{
				status: 520,
				headers: {
					'Content-Type': 'text/html; charset=utf-8',
					pc_status: '0',
					cb_status: '0',
					original_status: '0',
					url: 'https://postman-echo.com/status/403',
				},
			},
		);
	const seen = respond(failed(), failed(), failed());
	// Core logs each retry; the test checks the count instead.
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	// The read is retried twice with backoff: fake timers skip the waits.
	jest.useFakeTimers();
	try {
		const pending = rejection(
			api.pages.get({ url: 'https://postman-echo.com/status/403' }),
		);
		await jest.runAllTimersAsync();
		const error = await pending;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(520);
		expect(error.message).toContain('Request failed, with status codes');
		expect(error.message).not.toContain(KEY);
		expect(errorHandlers.SERVER_ERROR.match(error)).toBe(true);
		expect(seen).toHaveLength(3);
	} finally {
		jest.useRealTimers();
	}
});

// https://crawlbase.com/docs/rate-limits : past the concurrency limit,
// "HTTP 429 Too Many Requests ... Retry-After: 1".
it('retries a concurrency 429 after Retry-After, then returns the page', async () => {
	const seen = respond(
		Response.json(
			{ error: 'Concurrency limit reached', limit: 20 },
			{
				status: 429,
				headers: { 'Retry-After': '1', 'X-Crawlbase-Concurrency': '20' },
			},
		),
		new Response('<html></html>', {
			headers: { 'Content-Type': 'text/html', cb_status: '200' },
		}),
	);
	jest.useFakeTimers();
	try {
		const pending = api.pages.get({ url: 'https://github.com/crawlbase' });
		await jest.runAllTimersAsync();
		await expect(pending).resolves.toMatchObject({ cbStatus: 200 });
		expect(seen).toHaveLength(2);
	} finally {
		jest.useRealTimers();
	}
});

// https://crawlbase.com/docs/authentication : 401 = "Token is missing,
// malformed, or has been reset". Body seen live 2026-12-08.
it('maps an invalid token to an auth error', async () => {
	respond(
		new Response(
			'Token is invalid! Find your tokens in the console: https://crawlbase.com/console.',
			{ status: 401, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
		),
	);
	const error = await rejection(
		api.pages.get({ url: 'https://github.com/crawlbase' }),
	);
	expect(error.status).toBe(401);
	expect(error.message).toContain('Token is invalid!');
	expect(errorHandlers.AUTH_ERROR.match(error)).toBe(true);
});

// https://crawlbase.com/docs/crawling-api#request-post : "POST with a JSON body".
it('forwards a POST body with its post_content_type', async () => {
	const seen = respond(
		Response.json(
			{ json: { param1: 'value', param2: 'another' } },
			{ headers: { cb_status: '200', original_status: '200' } },
		),
	);
	const page = await api.pages.post({
		url: 'https://postman-echo.com/post',
		post_content_type: 'application/json;charset=UTF-8',
		data: '{"param1":"value","param2":"another"}',
	});
	const call = only(seen);
	expect(call.method).toBe('POST');
	expect(query(seen)).toEqual({
		url: 'https://postman-echo.com/post',
		post_content_type: 'application/json;charset=UTF-8',
		token: KEY,
	});
	expect(call.headers.get('content-type')).toBe(
		'application/json;charset=UTF-8',
	);
	expect(await new Response(call.body).text()).toBe(
		'{"param1":"value","param2":"another"}',
	);
	expect(page).toMatchObject({
		json: { json: { param1: 'value', param2: 'another' } },
		originalStatus: 200,
	});
});

// https://crawlbase.com/docs/crawling-api#request-put : PUT forwards the body the same way.
it('forwards a PUT body, form-encoded unless post_content_type says otherwise', async () => {
	const seen = respond(
		new Response('ok', {
			headers: { 'Content-Type': 'text/plain', cb_status: '200' },
		}),
	);
	await api.pages.put({
		url: 'https://api.example.com/resource/42',
		data: 'name=updated&status=active',
	});
	expect(only(seen).method).toBe('PUT');
	expect(only(seen).headers.get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(query(seen)).not.toHaveProperty('post_content_type');
});

// https://crawlbase.com/docs/crawling-api#async : async=true "returns
// immediately: { "rid": "a1B2c3D4e5F6" }".
it('queues an async crawl with async=true and returns its rid', async () => {
	const seen = respond(Response.json({ rid: 'a1B2c3D4e5F6' }));
	await expect(
		api.pages.queue({ url: 'https://github.com/crawlbase' }),
	).resolves.toEqual({ rid: 'a1B2c3D4e5F6' });
	expect(only(seen).url.pathname).toBe('/');
	expect(query(seen)).toEqual({
		url: 'https://github.com/crawlbase',
		async: 'true',
		token: KEY,
	});
});

// https://crawlbase.com/docs/crawler#push : "GET https://api.crawlbase.com/?token=…&crawler=NAME&callback=true&url=…".
it('pushes a URL to a crawler with callback=true', async () => {
	const seen = respond(Response.json({ rid: 'a1B2c3D4e5F6' }));
	await expect(
		api.crawlers.push({
			crawler: 'product-monitor',
			url: 'https://example.com/p/12345',
		}),
	).resolves.toEqual({ rid: 'a1B2c3D4e5F6' });
	expect(only(seen).url.pathname).toBe('/');
	expect(query(seen)).toEqual({
		url: 'https://example.com/p/12345',
		crawler: 'product-monitor',
		callback: 'true',
		token: KEY,
	});
});

// https://crawlbase.com/docs/crawler#create : "POST https://api.crawlbase.com/crawler/<TOKEN>".
// The answer seen live 2026-12-08 points a Storage crawler at a webhook URL
// that ends with the account token.
it('creates a crawler with the token in the path and masks it in the answer', async () => {
	const seen = respond(
		Response.json(
			{
				name: 'product-monitor',
				token_type: 'tcp',
				callback_url: `https://api.crawlbase.com/webhooks/${KEY}`,
			},
			{ status: 201 },
		),
	);
	await expect(
		api.crawlers.create({ name: 'product-monitor' }),
	).resolves.toEqual({
		name: 'product-monitor',
		token_type: 'tcp',
		callback_url: 'https://api.crawlbase.com/webhooks/***',
	});
	const call = only(seen);
	expect(call.method).toBe('POST');
	expect(call.url.href).toBe(`https://api.crawlbase.com/crawler/${KEY}`);
	expect(JSON.parse(String(call.body))).toEqual({ name: 'product-monitor' });
});

// https://crawlbase.com/docs/crawler#get : "GET https://api.crawlbase.com/crawler/<TOKEN>/<NAME>".
it('reads a crawler by name', async () => {
	const seen = respond(
		Response.json({
			name: 'product-monitor',
			token_type: 'tcp',
			callback_url: 'https://my-server.com/hook',
			status: 'paused',
			stats: { pages_in_crawler: 1, callback_avg_response_time: 0.0 },
		}),
	);
	await expect(api.crawlers.get({ name: 'product-monitor' })).resolves.toEqual({
		name: 'product-monitor',
		token_type: 'tcp',
		callback_url: 'https://my-server.com/hook',
		status: 'paused',
		stats: { pages_in_crawler: 1, callback_avg_response_time: 0 },
	});
	expect(only(seen).url.href).toBe(
		`https://api.crawlbase.com/crawler/${KEY}/product-monitor`,
	);
});

// https://crawlbase.com/docs/crawler#stats : a date range with history_from/history_to.
it('reads crawler stats for a date range', async () => {
	const body = {
		timestamp: '2026-12-08T17:54:01Z',
		crawls: 0,
		fails: 0,
		concurrency: 0,
		waiting: 1,
		retries: 0,
		crawlers: [
			{
				name: 'product-monitor',
				waiting: 1,
				concurrency: 0,
				latency: 1.8941655158996582,
				paused: false,
			},
		],
		success: { 'December 2026': { total: 0 } },
		history: { '2026-12-08': { crawls: 0, fails: 0 } },
	};
	const seen = respond(Response.json(body));
	await expect(
		api.crawlers.getStats({
			history_from: '2026-04-01',
			history_to: '2026-04-30',
		}),
	).resolves.toEqual(body);
	expect(only(seen).url.href).toBe(
		`https://api.crawlbase.com/crawler/${KEY}/stats?history_from=2026-04-01&history_to=2026-04-30`,
	);
});

// https://crawlbase.com/docs/crawler#purge : "POST https://api.crawlbase.com/crawler/<TOKEN>/<NAME>/purge".
it('purges a crawler queue', async () => {
	const seen = respond(Response.json({ success: 'Crawler purged!' }));
	await expect(
		api.crawlers.purge({ name: 'product-monitor' }),
	).resolves.toEqual({
		success: 'Crawler purged!',
	});
	expect(only(seen).method).toBe('POST');
	expect(only(seen).url.href).toBe(
		`https://api.crawlbase.com/crawler/${KEY}/product-monitor/purge`,
	);
});

// https://crawlbase.com/docs/cloud-storage#retrieving : by RID; the stored
// page's metadata comes back in headers (live 2026-12-08: pc_status, no cb_status).
it('reads a stored page by rid with its stored metadata', async () => {
	const seen = respond(
		new Response('<!DOCTYPE html><html></html>', {
			headers: {
				'Content-Type': 'text/html',
				stored_at: '2026-12-08T17:58:57+00:00',
				original_status: '200',
				pc_status: '200',
				rid: 'a1B2c3D4e5F6',
				url: 'https://example.com',
			},
		}),
	);
	await expect(api.storage.get({ rid: 'a1B2c3D4e5F6' })).resolves.toMatchObject(
		{
			text: '<!DOCTYPE html><html></html>',
			cbStatus: 200,
			originalStatus: 200,
			rid: 'a1B2c3D4e5F6',
			url: 'https://example.com',
			storedAt: '2026-12-08T17:58:57+00:00',
		},
	);
	expect(only(seen).url.href).toBe(
		`https://api.crawlbase.com/storage?rid=a1B2c3D4e5F6&token=${KEY}`,
	);
});

// https://crawlbase.com/docs/cloud-storage#parameters : rid and url are "one of".
it('refuses a storage read with both or neither of rid and url, before sending', async () => {
	const spy = noFetch();
	await expect(api.storage.get({})).rejects.toThrow(
		'pass exactly one of rid and url',
	);
	await expect(
		api.storage.get({ rid: 'a1B2c3D4e5F6', url: 'https://example.com' }),
	).rejects.toThrow('pass exactly one of rid and url');
	expect(spy).not.toHaveBeenCalled();
});

// https://crawlbase.com/docs/cloud-storage#bulk : "The body field is
// base64-encoded and gzip-compressed".
it('reads stored pages in bulk and decodes their bodies', async () => {
	const seen = respond(
		Response.json([
			{
				stored_at: '2021-03-01T14:22:58+02:00',
				original_status: 200,
				cb_status: 200,
				rid: 'RID1',
				url: 'https://example.com/a',
				body: await gzipBase64('<html>a</html>'),
			},
		]),
	);
	await expect(
		api.storage.getMany({ rids: ['RID1', 'RID2'] }),
	).resolves.toEqual([
		{
			stored_at: '2021-03-01T14:22:58+02:00',
			original_status: 200,
			cb_status: 200,
			rid: 'RID1',
			url: 'https://example.com/a',
			body: '<html>a</html>',
		},
	]);
	const call = only(seen);
	expect(call.method).toBe('POST');
	expect(call.url.href).toBe(
		`https://api.crawlbase.com/storage/bulk?token=${KEY}`,
	);
	expect(JSON.parse(String(call.body))).toEqual({ rids: ['RID1', 'RID2'] });
});

// storage.getMany is a read: auto_delete (delete what was returned) is not an input.
it('refuses auto_delete on the bulk read', async () => {
	const spy = noFetch();
	await expect(
		api.storage.getMany({ rids: ['RID1'], auto_delete: true } as never),
	).rejects.toThrow('Invalid input for crawlbase storage.getMany');
	expect(spy).not.toHaveBeenCalled();
});

// https://crawlbase.com/docs/cloud-storage#bulk-delete : one result per RID.
it('deletes stored pages in bulk and returns each result', async () => {
	const body = [
		{ rid: 'RID1', result: 'Deleted', status: true },
		{ rid: 'RID2', result: 'Not Found', status: false },
		{ rid: 'RID3', result: 'Failed', status: false },
	];
	const seen = respond(Response.json(body));
	await expect(
		api.storage.deleteMany({ rids: ['RID1', 'RID2', 'RID3'] }),
	).resolves.toEqual(body);
	expect(only(seen).url.href).toBe(
		`https://api.crawlbase.com/storage/bulk_delete?token=${KEY}`,
	);
});

// https://crawlbase.com/docs/cloud-storage#list-rids : "First page".
it('lists stored rids with a scroll id', async () => {
	const body = {
		rids: ['RID1', 'RID2', 'RID3'],
		scroll_id: 'dXVlcnlUaGVuRmV0Y2g7NTs1NDpDV',
	};
	const seen = respond(Response.json(body));
	await expect(api.storage.list({ limit: 100, scroll: true })).resolves.toEqual(
		body,
	);
	expect(query(seen)).toEqual({ limit: '100', scroll: 'true', token: KEY });
});

// https://crawlbase.com/docs/account-api : "Rate limit: 1 request per 5 minutes".
// The 429 below is the live one from 2026-12-08: no Retry-After, a reset time.
it('sends the account usage call once, even on its 5-minute 429', async () => {
	const seen = respond(
		Response.json(
			{
				error:
					'Rate limit exceeded. You are sending more than 1 request per 5 seconds.',
			},
			{
				status: 429,
				headers: {
					PC_STATUS: '429',
					'X-RateLimit-Limit': '1',
					'X-RateLimit-Remaining': '0',
					'X-RateLimit-Reset': '2026-12-08 18:05:00 UTC',
				},
			},
		),
	);
	const error = await rejection(api.account.getUsage({ product: 'crawler' }));
	expect(error.status).toBe(429);
	expect(error.message).toContain('Rate limit exceeded');
	expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
	expect(seen).toHaveLength(1);
});

// https://crawlbase.com/docs/account-api : the counts come back as strings
// (live 2026-12-08), next to totalDue as a number.
it('reads account usage with the previous month', async () => {
	const body = {
		currentMonth: {
			totalSuccess: '4',
			totalFailed: '0',
			totalDue: 0.0,
			domainStats: [],
		},
		previousMonth: {
			totalSuccess: '0',
			totalFailed: '0',
			totalDue: 0.0,
			domainStats: [],
		},
	};
	const seen = respond(Response.json(body));
	await expect(
		api.account.getUsage({ product: 'crawling-api', previous_month: true }),
	).resolves.toEqual(body);
	expect(query(seen)).toEqual({
		product: 'crawling-api',
		previous_month: 'true',
		token: KEY,
	});
});

// https://crawlbase.com/docs/user-agents-api : "Returns a single User-Agent string" (live 2026-12-08).
it('returns one random user agent as a string', async () => {
	const body = {
		success: true,
		agents:
			'Mozilla/5.0 (X11; Ubuntu; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.6478.114 Safari/537.36 OPR/96.0.6478.114',
	};
	respond(Response.json(body));
	await expect(api.userAgents.getRandom({})).resolves.toEqual(body);
});
