// Hand-written wire tests: literal URLs, headers and bodies, with response
// bodies from Scrapfly's documentation (https://scrapfly.io/docs) or, where
// marked, trimmed from live answers (free plan, 2026-12-08).
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { scrapfly } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const KEY = 'scp-live-0d6f3c1e9a7b4c2d8e5f1a3b6c9d2e4f';
const api = createCorsair({ plugins: [scrapfly({ key: KEY })] }).scrapfly.api;

afterEach(() => jest.restoreAllMocks());

type Seen = {
	url: URL;
	method?: string;
	headers: Headers;
	body?: RequestInit['body'];
};

function respond(...responses: Response[]) {
	const seen: Seen[] = [];
	const spy = jest.spyOn(globalThis, 'fetch');
	for (const response of responses) {
		spy.mockImplementationOnce(async (input, init) => {
			seen.push({
				url: new URL(String(input)),
				method: init?.method,
				headers: new Headers(init?.headers),
				body: init?.body,
			});
			return response;
		});
	}
	return seen;
}

/** The one request a test made. */
function only(seen: Seen[]): Seen {
	expect(seen).toHaveLength(1);
	const [call] = seen;
	if (!call) throw new Error('no request was sent');
	return call;
}

async function bodyText(call: Seen): Promise<string> {
	const body = call.body;
	if (body instanceof Blob) return body.text();
	return String(body);
}

/** The cost headers Scrapfly documents on every billed answer (https://scrapfly.io/docs/scrape-api/billing). */
function cost(spent: number, left: number) {
	return {
		'X-Scrapfly-Api-Cost': String(spent),
		'X-Scrapfly-Remaining-Api-Credit': String(left),
	};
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

/** A scrape answer trimmed from a live one (2026-12-08), with a webhook block as the docs show it. */
function scrapeAnswer(webhook: Record<string, unknown> | null = null) {
	return {
		config: {
			url: 'https://web-scraping.dev/product/1',
			format: 'markdown',
			render_js: false,
			tags: ['alpha', 'beta'],
		},
		context: {
			cost: { total: 1, details: [{ amount: 1, code: 'PROXY_DATACENTER' }] },
			proxy: { country: 'de', pool: 'public_datacenter_pool' },
			webhook,
		},
		result: {
			status_code: 200,
			success: true,
			reason: 'OK',
			content: '# Box of Chocolate Candy',
			format: 'text',
			url: 'https://web-scraping.dev/product/1',
		},
	};
}

// https://scrapfly.io/docs/account : free, Bearer auth.
it('reads the account with the API key as a Bearer token, never in the query', async () => {
	const body = {
		account: { account_id: 'acc-1', currency: 'USD', suspended: false },
		project: { name: 'default', quota_reached: false },
		subscription: { plan_name: 'FREE' },
	};
	const seen = respond(Response.json(body));
	await expect(api.account.get({})).resolves.toEqual(body);
	expect(only(seen).method).toBe('GET');
	expect(only(seen).url.href).toBe('https://api.scrapfly.io/account');
	expect(only(seen).headers.get('authorization')).toBe(`Bearer ${KEY}`);
	expect(only(seen).url.searchParams.has('key')).toBe(false);
});

// Live 2026-12-08: a made-up key got exactly this body (https://scrapfly.io/docs/scrape-api/errors).
it("maps an invalid key to an auth error that keeps Scrapfly's message", async () => {
	respond(
		Response.json(
			{
				error_id: 'b1f2c3d4-0000-4000-8000-000000000001',
				http_code: 401,
				message: 'Invalid API key',
				reason: 'Unauthorized',
			},
			{ status: 401 },
		),
	);
	const error = await rejection(api.account.get({}));
	expect(error).toBeInstanceOf(ApiError);
	expect(error.status).toBe(401);
	expect(errorHandlers.AUTH_ERROR.match(error)).toBe(true);
	expect(error.message).not.toContain(KEY);
});

// https://scrapfly.io/docs/scrape-api/getting-started : parameters, `tags`, `headers[name]`,
// base64 `js` and `js_scenario`; cost headers from /docs/scrape-api/billing.
it('scrapes with the documented query encodings and returns the cost', async () => {
	const answer = scrapeAnswer();
	const seen = respond(Response.json(answer, { headers: cost(1, 981) }));
	const result = await api.scrape.get({
		url: 'https://web-scraping.dev/product/1',
		format: 'markdown',
		render_js: true,
		tags: ['alpha', 'beta'],
		headers: { 'X-Test': 'one' },
		screenshot_flags: ['block_banners', 'high_quality'],
		js: 'return navigator.userAgent',
		js_scenario: [{ click: { selector: '#submit' } }],
	});
	expect(result).toEqual({ ...answer, apiCost: 1, remainingApiCredit: 981 });
	const call = only(seen);
	expect(call.method).toBe('GET');
	expect(call.url.origin + call.url.pathname).toBe(
		'https://api.scrapfly.io/scrape',
	);
	expect(Object.fromEntries(call.url.searchParams.entries())).toEqual({
		url: 'https://web-scraping.dev/product/1',
		format: 'markdown',
		render_js: 'true',
		// Live 2026-12-08: only the comma-separated form keeps every tag.
		tags: 'alpha,beta',
		'headers[X-Test]': 'one',
		screenshot_flags: 'block_banners,high_quality',
		// The docs' own example value for this script.
		js: 'cmV0dXJuIG5hdmlnYXRvci51c2VyQWdlbnQ',
		js_scenario: 'W3siY2xpY2siOnsic2VsZWN0b3IiOiIjc3VibWl0In19XQ',
	});
	expect(call.headers.get('authorization')).toBe(`Bearer ${KEY}`);
});

// https://scrapfly.io/docs/scrape-api/webhook : a queued scrape answers with the webhook's secret.
it('removes the webhook signing secret from a queued scrape answer', async () => {
	respond(
		Response.json(
			scrapeAnswer({
				name: 'example',
				secret: '1a8c1001-5bc9-4b23-a830-31ac864cd18c',
				consecutive_failed_count: 0,
			}),
			{ headers: cost(1, 980) },
		),
	);
	const result = await api.scrape.get({
		url: 'https://web-scraping.dev/product/1',
		webhook_name: 'example',
	});
	expect(result.context).toMatchObject({
		webhook: { name: 'example', consecutive_failed_count: 0 },
	});
	expect(JSON.stringify(result)).not.toContain(
		'1a8c1001-5bc9-4b23-a830-31ac864cd18c',
	);
});

// Live 2026-12-08: a target 404 is an HTTP 200 answer with result.status_code 404.
it('returns a target 404 as a scrape result, not an error', async () => {
	const answer = scrapeAnswer();
	answer.result = {
		...answer.result,
		status_code: 404,
		success: false,
		reason: 'Not Found',
	};
	respond(Response.json(answer, { headers: cost(1, 979) }));
	await expect(
		api.scrape.get({ url: 'https://httpbin.dev/status/404' }),
	).resolves.toMatchObject({ result: { status_code: 404, success: false } });
});

// https://scrapfly.io/docs/scrape-api/getting-started : POST forwards the body to the target.
it('forwards a POST body to the target with its content type', async () => {
	const seen = respond(
		Response.json(scrapeAnswer(), { headers: cost(1, 978) }),
	);
	await api.scrape.post({
		url: 'https://httpbin.dev/anything',
		body: '{"query":"chocolate"}',
		content_type: 'application/json',
	});
	const call = only(seen);
	expect(call.method).toBe('POST');
	// retry=false: a forwarded write goes to the target once unless the caller asks.
	expect(call.url.href).toBe(
		'https://api.scrapfly.io/scrape?url=https%3A%2F%2Fhttpbin.dev%2Fanything&retry=false',
	);
	expect(call.headers.get('content-type')).toBe('application/json');
	await expect(bodyText(call)).resolves.toBe('{"query":"chocolate"}');
});

// A Blob lowercases its type, so the content type also goes as its own header:
// a multipart boundary is case-sensitive.
it('keeps the case of a multipart boundary in the forwarded content type', async () => {
	const seen = respond(
		Response.json(scrapeAnswer(), { headers: cost(1, 978) }),
	);
	const body =
		'--MyBoundary\r\nContent-Disposition: form-data; name="query"\r\n\r\nchocolate\r\n--MyBoundary--\r\n';
	await api.scrape.post({
		url: 'https://httpbin.dev/anything',
		body,
		content_type: 'multipart/form-data; boundary=MyBoundary',
	});
	const call = only(seen);
	expect(call.headers.get('content-type')).toBe(
		'multipart/form-data; boundary=MyBoundary',
	);
	await expect(bodyText(call)).resolves.toBe(body);
});

it('keeps the forwarded body text out of an error', async () => {
	respond(
		Response.json(
			{
				http_code: 422,
				code: 'ERR::SCRAPE::BAD_UPSTREAM_RESPONSE',
				message: 'Upstream refused account=acme-77&pin=9931',
				error_id: 'e4',
			},
			{ status: 422 },
		),
	);
	const error = await rejection(
		api.scrape.post({
			url: 'https://httpbin.dev/anything',
			body: 'account=acme-77&pin=9931',
		}),
	);
	expect(error.status).toBe(422);
	const shown = `${error.message} ${JSON.stringify(error.body ?? null)}`;
	expect(shown).toContain('Upstream refused');
	expect(shown).not.toContain('pin=9931');
});

// fetch refuses a header value with a line break by quoting it in a TypeError.
it('refuses a content type fetch cannot send, without quoting it', async () => {
	const fetchSpy = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('no request expected'));
	const error = await rejection(
		api.scrape.post({
			url: 'https://httpbin.dev/anything',
			body: 'a=1',
			content_type: 'text/plain\nX-Injected: private-value',
		}),
	);
	expect(error.message).toContain('nothing was sent');
	expect(error.message).not.toContain('private-value');
	expect(fetchSpy).not.toHaveBeenCalled();
});

it('refuses a js_scenario that is not JSON before any request', async () => {
	const fetchSpy = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('no request expected'));
	type Scenario = NonNullable<
		Parameters<typeof api.scrape.get>[0]['js_scenario']
	>;
	const step: Scenario[number] = { click: { selector: '#submit' } };
	// A cyclic object: only code can build one, JSON input cannot.
	Reflect.set(step, 'again', step);
	await expect(
		api.scrape.get({
			url: 'https://web-scraping.dev/product/1',
			js_scenario: [step],
		}),
	).rejects.toThrow(
		'Invalid input for scrapfly scrape.get: js_scenario is not JSON',
	);
	expect(fetchSpy).not.toHaveBeenCalled();
});

it('forwards a form body by default and sends it once when Scrapfly answers 500', async () => {
	const seen = respond(
		Response.json(
			{
				http_code: 500,
				code: 'ERR::SCRAPE::DRIVER_CRASHED',
				message: 'Driver crashed',
				error_id: 'e1',
			},
			{ status: 500 },
		),
	);
	const error = await rejection(
		api.scrape.put({ url: 'https://httpbin.dev/anything', body: 'foo=bar' }),
	);
	expect(error.status).toBe(500);
	expect(only(seen).headers.get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	await expect(errorHandlers.SERVER_ERROR.handler(error)).resolves.toEqual({
		maxRetries: 0,
	});
});

// Live 2026-12-08: an unsupported format answers 400 with this body (code, message, api_param).
it("keeps Scrapfly's message on an invalid parameter", async () => {
	respond(
		Response.json(
			{
				api_param: 'format',
				code: 'ERR::SCRAPE::INVALID_PARAMETER',
				error_id: '521639fa-fe77-4768-a7b6-0b3746f941fe',
				http_code: 400,
				links: [
					'https://scrapfly.io/docs/scrape-api/specification#api_param_format',
				],
				message:
					'Format bogus is not supported. Supported formats are: [axtree, clean_html, json, markdown, raw, text]',
				reason: 'invalid api param: format',
			},
			{ status: 400 },
		),
	);
	const error = await rejection(
		api.scrape.get({
			url: 'https://web-scraping.dev/product/1',
			format: 'bogus',
		}),
	);
	expect(error.status).toBe(400);
	// The value sent (`bogus`) is scrubbed from the vendor message; the rest is kept.
	expect(error.message).toContain('Format [REDACTED] is not supported');
	expect(error.message).toContain('Supported formats are');
});

// https://scrapfly.io/docs/scrape-api/errors : ERR::SCRAPE::TOO_MANY_CONCURRENT_REQUEST is a
// retryable 429 ("You reach concurrent limit of scrape request of your current plan"); the
// error details are repeated in the `x-scrapfly-reject-*` headers.
it('retries a scrape that hit the concurrency limit, after Retry-After', async () => {
	const seen = respond(
		Response.json(
			{
				http_code: 429,
				code: 'ERR::SCRAPE::TOO_MANY_CONCURRENT_REQUEST',
				message:
					'You reach concurrent limit of scrape request of your current plan',
				error_id: 'e2',
			},
			{
				status: 429,
				headers: {
					'Retry-After': '0',
					'X-Scrapfly-Reject-Code': 'ERR::SCRAPE::TOO_MANY_CONCURRENT_REQUEST',
					'X-Scrapfly-Reject-Retryable': 'true',
				},
			},
		),
		new Response(JSON.stringify(scrapeAnswer()), {
			headers: { 'Content-Type': 'application/json', ...cost(1, 997) },
		}),
	);
	await expect(
		api.scrape.get({ url: 'https://web-scraping.dev/product/1' }),
	).resolves.toMatchObject({ apiCost: 1, remainingApiCredit: 997 });
	expect(seen).toHaveLength(2);
	expect(seen[1]?.url.href).toBe(seen[0]?.url.href);
});

// https://scrapfly.io/docs/scrape-api/errors : ERR::SCRAPE::QUOTA_LIMIT_REACHED is a 429 with
// "retryable": false ("You reach your scrape quota plan for the month").
it('raises a spent monthly quota at once instead of retrying it', async () => {
	const seen = respond(
		Response.json(
			{
				http_code: 429,
				code: 'ERR::SCRAPE::QUOTA_LIMIT_REACHED',
				message:
					'You reach your scrape quota plan for the month. You can upgrade your plan if you want increase the quota',
				error_id: 'e3',
			},
			{
				status: 429,
				headers: {
					'X-Scrapfly-Reject-Code': 'ERR::SCRAPE::QUOTA_LIMIT_REACHED',
					'X-Scrapfly-Reject-Retryable': 'false',
				},
			},
		),
	);
	const error = await rejection(
		api.scrape.get({ url: 'https://web-scraping.dev/product/1' }),
	);
	expect(only(seen).url.pathname).toBe('/scrape');
	expect(error.status).toBe(429);
	expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
	expect(error.message).toContain('quota plan for the month');
});

// https://scrapfly.io/docs/screenshot-api/getting-started : the image itself; 60 credits (billing page).
it('returns a screenshot as a file with its cost', async () => {
	const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
	const seen = respond(
		new Response(png, {
			headers: { 'Content-Type': 'image/png', ...cost(60, 920) },
		}),
	);
	const result = await api.screenshots.capture({
		url: 'https://web-scraping.dev/product/1',
		format: 'png',
		capture: 'fullpage',
		options: ['dark_mode', 'block_banners'],
	});
	expect(result).toMatchObject({
		contentType: 'image/png',
		apiCost: 60,
		remainingApiCredit: 920,
		file: { filename: 'scrapfly-screenshots-capture.png' },
	});
	expect(Object.fromEntries(only(seen).url.searchParams.entries())).toEqual({
		url: 'https://web-scraping.dev/product/1',
		format: 'png',
		capture: 'fullpage',
		options: 'dark_mode,block_banners',
	});
});

// https://scrapfly.io/docs/extraction-api/getting-started : the document is the body,
// content_type in the query; the documented answer.
it('sends the document to extract as the body with its content type', async () => {
	const answer = {
		content_type: 'application/json',
		data: { currency: '$', price: '9.99' },
	};
	const seen = respond(Response.json(answer, { headers: cost(1, 977) }));
	await expect(
		api.extraction.extract({
			body: '<html><body><span class="price">$9.99</span></body></html>',
			content_type: 'text/html',
			extraction_template: 'ephemeral:eyJzZWxlY3RvcnMiOltdfQ',
		}),
	).resolves.toEqual({ ...answer, apiCost: 1, remainingApiCredit: 977 });
	const call = only(seen);
	expect(call.method).toBe('POST');
	expect(call.url.href).toBe(
		'https://api.scrapfly.io/extraction?content_type=text%2Fhtml&extraction_template=ephemeral%3AeyJzZWxlY3RvcnMiOltdfQ',
	);
	expect(call.headers.get('content-type')).toBe('text/html');
	await expect(bodyText(call)).resolves.toBe(
		'<html><body><span class="price">$9.99</span></body></html>',
	);
});

// https://scrapfly.io/docs/crawler-api/getting-started : JSON body, documented answer.
it('starts a crawl with the exact JSON body', async () => {
	const answer = {
		crawler_uuid: '550e8400-e29b-41d4-a716-446655440000',
		status: 'PENDING',
	};
	const seen = respond(Response.json(answer));
	await expect(
		api.crawls.create({
			url: 'https://web-scraping.dev/products',
			page_limit: 3,
			content_formats: ['markdown', 'text'],
			max_api_credit: 10,
		}),
	).resolves.toEqual(answer);
	const call = only(seen);
	expect(call.method).toBe('POST');
	expect(call.url.href).toBe('https://api.scrapfly.io/crawl');
	expect(JSON.parse(await bodyText(call))).toEqual({
		url: 'https://web-scraping.dev/products',
		page_limit: 3,
		content_formats: ['markdown', 'text'],
		max_api_credit: 10,
	});
});

// https://scrapfly.io/docs/crawler-api/prompt : `generation.stream: false` returns one JSON object.
it('always asks a crawl prompt for the non-streaming answer', async () => {
	const answer = {
		prompt: 'Name two products and their prices.',
		answer: 'Box of Chocolate Candy costs $9.99 [1].',
		sources: [
			{
				id: 1,
				crawler_uuid: '550e8400-e29b-41d4-a716-446655440000',
				url: 'https://web-scraping.dev/products',
				title: 'products',
				score: 0.8,
			},
		],
		sources_used: [1],
		sources_dropped: 0,
		truncated: false,
		search: { completeness: 'exact', skipped: [] },
		api_credit: 3,
	};
	const seen = respond(Response.json(answer, { headers: cost(3, 970) }));
	await api.crawls.prompt({
		prompt: 'Name two products and their prices.',
		crawl_ids: ['550e8400-e29b-41d4-a716-446655440000'],
		generation: { model: 'gemini-2.0-flash' },
	});
	expect(JSON.parse(await bodyText(only(seen)))).toEqual({
		prompt: 'Name two products and their prices.',
		crawl_ids: ['550e8400-e29b-41d4-a716-446655440000'],
		generation: { model: 'gemini-2.0-flash', stream: false },
	});
});

// https://scrapfly.io/docs/crawler-api/search#paging : "Resend the request you paged from and add the cursor."
it('pages a crawl search with the cursor, resending query and crawl_ids', async () => {
	const seen = respond(
		Response.json(
			{ query: 'tls', results: [], cursor: null, completeness: 'exact' },
			{ headers: cost(1, 969) },
		),
	);
	const page = {
		query: 'tls',
		crawl_ids: ['550e8400-e29b-41d4-a716-446655440000'],
		cursor: 'eyJ2IjoxLCJvIjoyMH0',
	};
	await expect(api.crawls.search(page)).resolves.toMatchObject({
		cursor: null,
		apiCost: 1,
	});
	expect(JSON.parse(await bodyText(only(seen)))).toEqual(page);
	expect(only(seen).url.href).toBe('https://api.scrapfly.io/crawl/search');
	// A cursor alone is refused here, as Scrapfly refuses it (400, live 2026-12-08).
	await expect(
		api.crawls.search({ cursor: 'eyJ2IjoxLCJvIjoyMH0' } as never),
	).rejects.toThrow('Invalid input');
});

// A body of 200,000 distinct words: spreading its redaction parts into push()
// overflowed the call stack before any request (CodeRabbit round 3).
it('sends a forwarded body of 200,000 words', async () => {
	const seen = respond(
		Response.json(scrapeAnswer(), { headers: cost(1, 978) }),
	);
	const body = Array.from({ length: 200_000 }, (_, i) => `w${i}`).join(' ');
	await api.scrape.post({
		url: 'https://httpbin.dev/anything',
		body,
		content_type: 'text/plain',
	});
	await expect(bodyText(only(seen))).resolves.toBe(body);
});

// Checking a 200,000-word body's words against an error took seconds and
// blocked the event loop (CodeRabbit #3177): past the budget the provider's
// text is withheld, never shown unchecked.
it('withholds the error text when a forwarded body is too large to check', async () => {
	respond(
		Response.json(
			{
				http_code: 422,
				code: 'ERR::SCRAPE::BAD_UPSTREAM_RESPONSE',
				message: 'upstream refused w17 and w199999',
				error_id: 'e6',
			},
			{ status: 422 },
		),
	);
	const body = Array.from({ length: 200_000 }, (_, i) => `w${i}`).join(' ');
	const started = Date.now();
	const error = await rejection(
		api.scrape.post({
			url: 'https://httpbin.dev/anything',
			body,
			content_type: 'text/plain',
		}),
	);
	expect(Date.now() - started).toBeLessThan(5_000);
	expect(error).toBeInstanceOf(ApiError);
	expect((error as ApiError).status).toBe(422);
	expect(error.message).toBe(
		'Scrapfly 422: error details withheld (the request sent more values than an error is checked against)',
	);
	expect(JSON.stringify((error as ApiError).body)).not.toContain('w17');
});

it('scrubs one forwarded field or header value quoted alone in an error', async () => {
	respond(
		Response.json(
			{
				http_code: 422,
				code: 'ERR::SCRAPE::BAD_UPSTREAM_RESPONSE',
				message: 'Invalid PIN: 9931 for Taylor (token target-token-4821)',
				error_id: 'e5',
			},
			{ status: 422 },
		),
	);
	const error = await rejection(
		api.scrape.post({
			url: 'https://httpbin.dev/anything',
			body: 'name=Taylor&pin=9931',
			headers: { Authorization: 'Bearer target-token-4821' },
		}),
	);
	const shown = `${error.message} ${JSON.stringify(error.body ?? null)}`;
	expect(shown).toContain('Invalid PIN');
	expect(shown).not.toContain('9931');
	expect(shown).not.toContain('Taylor');
	expect(shown).not.toContain('target-token-4821');
});

// https://scrapfly.io/docs/scrape-api/getting-started : `retry` defaults to true; a forwarded
// write goes to the target once unless the caller sets retry.
it('sends a forwarded write with retry=false unless the caller sets retry', async () => {
	const seen = respond(
		Response.json(scrapeAnswer(), { headers: cost(1, 976) }),
		Response.json(scrapeAnswer(), { headers: cost(1, 975) }),
	);
	await api.scrape.post({ url: 'https://httpbin.dev/anything', body: 'a=1' });
	await api.scrape.put({
		url: 'https://httpbin.dev/anything',
		body: 'a=1',
		retry: true,
	});
	expect(seen).toHaveLength(2);
	expect(seen[0]?.url.searchParams.get('retry')).toBe('false');
	expect(seen[1]?.url.searchParams.get('retry')).toBe('true');
});

it('refuses a screenshot answer that is not an image', async () => {
	respond(
		new Response('<html>proxy sign-in</html>', {
			headers: { 'Content-Type': 'text/html', ...cost(0, 920) },
		}),
		Response.json({ queued: true }, { headers: cost(0, 920) }),
	);
	await expect(
		api.screenshots.capture({ url: 'https://web-scraping.dev/product/1' }),
	).rejects.toThrow(
		'Scrapfly screenshots.capture answered with text/html, not a screenshot image',
	);
	// JSON only counts when the call queued the screenshot to a webhook.
	await expect(
		api.screenshots.capture({ url: 'https://web-scraping.dev/product/1' }),
	).rejects.toThrow(
		'Scrapfly screenshots.capture answered with application/json, not a screenshot image',
	);
});

it('refuses a crawl without url, url_list or remote_url_list before any request', async () => {
	const fetchSpy = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('no request expected'));
	await expect(api.crawls.create({ page_limit: 3 })).rejects.toThrow(
		'Invalid input',
	);
	expect(fetchSpy).not.toHaveBeenCalled();
});

// The extracted data follows the caller's JSON Schema, here an integer. /crawl/extract has no
// generation block: "There is no streaming variant", and Scrapfly refuses the field (live 400).
it('sends crawls.extract without a generation block and keeps data as the schema shapes it', async () => {
	const seen = respond(
		Response.json(
			{ data: { products: 3 }, api_credit: 2 },
			{ headers: cost(2, 968) },
		),
	);
	await expect(
		api.crawls.extract({
			prompt: 'Count the products.',
			schema: { type: 'object', properties: { products: { type: 'integer' } } },
			crawl_ids: ['550e8400-e29b-41d4-a716-446655440000'],
		}),
	).resolves.toMatchObject({ data: { products: 3 }, apiCost: 2 });
	expect(JSON.parse(await bodyText(only(seen)))).not.toHaveProperty(
		'generation',
	);
});

// https://scrapfly.io/docs/crawler-api/search#paging : the cursor goes with the same q; a cursor
// alone is a live 400 "A non-empty query must be given" (2026-12-08).
it("pages one crawl's search with q and the cursor, and needs q", async () => {
	const seen = respond(
		Response.json(
			{ query: 'tls', results: [], cursor: null, completeness: 'exact' },
			{ headers: cost(1, 967) },
		),
	);
	await expect(
		api.crawls.searchOne({
			crawler_uuid: '550e8400-e29b-41d4-a716-446655440000',
			q: 'tls',
			cursor: 'eyJ2IjoxLCJvIjoyMH0',
		}),
	).resolves.toMatchObject({ cursor: null, apiCost: 1 });
	expect(only(seen).url.href).toBe(
		'https://api.scrapfly.io/crawl/550e8400-e29b-41d4-a716-446655440000/search?q=tls&cursor=eyJ2IjoxLCJvIjoyMH0',
	);
	const fetchSpy = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('no request expected'));
	await expect(
		api.crawls.searchOne({
			crawler_uuid: '550e8400-e29b-41d4-a716-446655440000',
			cursor: 'eyJ2IjoxLCJvIjoyMH0',
		} as never),
	).rejects.toThrow('Invalid input');
	expect(fetchSpy).toHaveBeenCalledTimes(1);
});

// https://scrapfly.io/docs/crawler-api/results : text/plain, `url,reason` for skipped.
it('lists the skipped URLs of a crawl as text', async () => {
	const text =
		'https://web-scraping.dev/products?category=apparel,page_limit\nhttps://web-scraping.dev/product/25,page_limit\n';
	const seen = respond(
		new Response(text, {
			headers: { 'Content-Type': 'text/plain; charset=utf-8' },
		}),
	);
	await expect(
		api.crawls.listUrls({
			crawler_uuid: '550e8400-e29b-41d4-a716-446655440000',
			status: 'skipped',
		}),
	).resolves.toEqual({ text, contentType: 'text/plain; charset=utf-8' });
	expect(only(seen).url.href).toBe(
		'https://api.scrapfly.io/crawl/550e8400-e29b-41d4-a716-446655440000/urls?status=skipped',
	);
});

// https://scrapfly.io/docs/scrape-api/schedule#cancel : DELETE answers 204 No Content.
it('cancels a schedule with a DELETE', async () => {
	const seen = respond(new Response(null, { status: 204 }));
	await expect(
		api.scrapeSchedules.cancel({ id: '4e7f7470-923d-4193-8b87-4503a0ccd224' }),
	).resolves.toEqual({ success: true });
	expect(only(seen).method).toBe('DELETE');
	expect(only(seen).url.href).toBe(
		'https://api.scrapfly.io/scrape/schedules/4e7f7470-923d-4193-8b87-4503a0ccd224',
	);
});

// https://scrapfly.io/docs/scrape-api/schedule#create : the documented request and answer.
it('creates a schedule with the documented body', async () => {
	const answer = {
		id: '4e7f7470-923d-4193-8b87-4503a0ccd224',
		kind: 'api.scrape',
		status: 'ACTIVE',
		next_scheduled_date: '2026-04-26T18:00:00Z',
		scheduled_date: '2026-04-26T18:00:00Z',
		recurrence: { cron: '0 */6 * * *' },
		metadata: {
			scrape_config: {
				url: 'https://web-scraping.dev/products',
				render_js: true,
				country: 'us',
				asp: true,
			},
			webhook_name: 'my-webhook',
			env: 'LIVE',
		},
		notes: 'Refresh product catalog every 6 hours',
		created_at: '2026-04-26T14:56:50Z',
		updated_at: '2026-04-26T14:56:50Z',
		cancelled_at: null,
		allow_concurrency: false,
		retry_on_failure: true,
		max_retries: 3,
		consecutive_failures: 0,
	};
	const seen = respond(Response.json(answer));
	const request = {
		scrape_config: {
			url: 'https://web-scraping.dev/products',
			render_js: true,
			country: 'us',
			unblocker: true,
		},
		webhook_name: 'my-webhook',
		recurrence: { cron: '0 */6 * * *' },
		allow_concurrency: false,
		retry_on_failure: true,
		max_retries: 3,
		notes: 'Refresh product catalog every 6 hours',
	};
	await expect(api.scrapeSchedules.create(request)).resolves.toEqual(answer);
	expect(only(seen).url.href).toBe('https://api.scrapfly.io/scrape/schedules');
	expect(JSON.parse(await bodyText(only(seen)))).toEqual(request);
});
