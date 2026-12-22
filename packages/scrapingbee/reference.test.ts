// Hand-written wire tests: literal URLs, headers and bodies, with response
// bodies from ScrapingBee's documentation (https://www.scrapingbee.com/documentation/).
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { scrapingbee } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const KEY =
	'K8Q2V0J4X7N1P5R9T3W6Y0A2C4E6G8I0K2M4O6Q8S0U2W4Y6A8C0E2G4I6K8M0O2Q4S6U8W0Y2A4C6E8';
const api = createCorsair({ plugins: [scrapingbee({ key: KEY })] }).scrapingbee
	.api;

afterEach(() => jest.restoreAllMocks());

type Seen = {
	url: URL;
	method?: string;
	headers: Headers;
	body?: RequestInit['body'];
};

function respond(response: Response) {
	const seen: Seen[] = [];
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			seen.push({
				url: new URL(String(input)),
				method: init?.method,
				headers: new Headers(init?.headers),
				body: init?.body,
			});
			return response;
		});
	return seen;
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

/** The cost/status headers ScrapingBee documents for page responses (https://www.scrapingbee.com/llms/html-api.txt). */
function spb(cost: number, initialStatus: number, resolvedUrl: string) {
	return {
		'Spb-cost': String(cost),
		'Spb-initial-status-code': String(initialStatus),
		'Spb-resolved-url': resolvedUrl,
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

// https://www.scrapingbee.com/documentation/#usage-endpoint
it('reads usage with the API key as a Bearer token, never in the query', async () => {
	const body = {
		max_api_credit: 20000000,
		used_api_credit: 3704332,
		max_concurrency: 200,
		current_concurrency: 1,
		renewal_subscription_date: '2022-04-18T10:05:58.134716',
	};
	const seen = respond(Response.json(body));
	await expect(api.usage.get({})).resolves.toEqual(body);
	expect(only(seen).method).toBe('GET');
	expect(only(seen).url.href).toBe('https://app.scrapingbee.com/api/v1/usage');
	expect(only(seen).headers.get('authorization')).toBe(`Bearer ${KEY}`);
	expect(only(seen).url.searchParams.has('api_key')).toBe(false);
});

// https://www.scrapingbee.com/documentation/#status-code : 401 = invalid key or no credits.
// Live 2026-12-08: a made-up key got exactly this body back (with that key in the message).
it('maps an invalid key to an auth error without echoing the key', async () => {
	respond(
		Response.json({ message: `Invalid api key: ${KEY}` }, { status: 401 }),
	);
	const result = api.usage.get({});
	await expect(result).rejects.toBeInstanceOf(ApiError);
	await expect(result).rejects.toMatchObject({ status: 401 });
	const error = await rejection(result);
	expect(error.message).toContain('Invalid api key');
	expect(error.message).not.toContain(KEY);
	expect(errorHandlers.AUTH_ERROR.match(error)).toBe(true);
});

// https://www.scrapingbee.com/documentation/#status-code : 429 = too many concurrent requests.
it('classifies a concurrency 429 as a rate limit', async () => {
	for (let i = 0; i < 4; i++) {
		respond(
			Response.json(
				{ message: 'Too many concurrent requests.' },
				{ status: 429, headers: { 'Retry-After': '0' } },
			),
		);
	}
	// Core waits 1, 2 and 4 s between the retries: fake timers skip the waits.
	jest.useFakeTimers();
	try {
		const pending = rejection(api.usage.get({}));
		await jest.runAllTimersAsync();
		const error = await pending;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(429);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
	} finally {
		jest.useRealTimers();
	}
});

// https://www.scrapingbee.com/documentation/google-api/ (request + response example)
it('searches Google with the documented query and parses the example response', async () => {
	const body = {
		meta_data: {
			location: null,
			number_of_organic_results: 20,
			url: 'https://www.google.com/search?q=pizza+new+york&hl=en&num=20',
		},
		organic_results: [
			{
				date: null,
				description: null,
				displayed_url: 'https://www.tripadvisor.com › ... › New York City',
				domain: 'www.tripadvisor.com',
				position: 1,
				rich_snippet: {},
				sitelinks: [],
				title: 'THE 10 BEST Pizza Places in New York City (Updated 2023)',
				url: 'https://www.tripadvisor.com/Restaurants-g60763-c31-New_York_City_New_York.html',
			},
		],
		local_results: [
			{ position: 1, review: 4.6, review_count: 62, title: 'NY Pizza Suprema' },
		],
		top_ads: [],
		bottom_ads: [],
	};
	const seen = respond(Response.json(body));
	await expect(
		api.google.search({
			search: 'pizza new york',
			country_code: 'us',
			page: 2,
			pages: 3,
		}),
	).resolves.toEqual(body);
	expect(`${only(seen).url.origin}${only(seen).url.pathname}`).toBe(
		'https://app.scrapingbee.com/api/v1/google',
	);
	expect(query(seen)).toEqual({
		search: 'pizza new york',
		country_code: 'us',
		page: '2',
		pages: '3',
	});
});

// https://www.scrapingbee.com/documentation/amazon/ : start_page + pages fetch consecutive result pages.
it('requests the next Amazon result page with start_page', async () => {
	const body = {
		url: 'https://www.amazon.com/s?k=laptop&page=2',
		page: 2,
		products: [
			{
				asin: 'B0DPDRNSXV',
				title: 'Laptop',
				price: 299.99,
				currency: 'USD',
				position: 1,
			},
		],
		products_count: 1,
		refinements: {},
	};
	const seen = respond(Response.json(body));
	await expect(
		api.amazon.search({ query: 'laptop', start_page: 2, domain: 'com' }),
	).resolves.toEqual(body);
	expect(only(seen).url.pathname).toBe('/api/v1/amazon/search');
	expect(query(seen)).toEqual({
		query: 'laptop',
		start_page: '2',
		domain: 'com',
	});
});

// https://www.scrapingbee.com/documentation/data-extraction/ : extract_rules is stringified JSON.
it('sends extract_rules as a JSON string and returns the extracted JSON', async () => {
	const rules = { title: 'h1', link: { selector: 'a', output: '@href' } };
	const extracted = {
		title: 'Tired of getting blocked while scraping the web?',
		link: '/#pricing',
	};
	const seen = respond(
		Response.json(extracted, {
			headers: spb(1, 200, 'https://www.scrapingbee.com/'),
		}),
	);
	await expect(
		api.web.scrape({
			url: 'https://www.scrapingbee.com/',
			render_js: false,
			extract_rules: rules,
		}),
	).resolves.toEqual({
		contentType: 'application/json',
		json: extracted,
		cost: 1,
		initialStatusCode: 200,
		resolvedUrl: 'https://www.scrapingbee.com/',
		autoCost: null,
		requestId: null,
	});
	expect(query(seen)).toEqual({
		url: 'https://www.scrapingbee.com/',
		render_js: 'false',
		extract_rules: JSON.stringify(rules),
	});
});

// https://www.scrapingbee.com/llms/html-api.txt : Spb-initial-status-code and
// Spb-resolved-url describe a redirect the target made.
it('returns an HTML page as text with the redirect it followed', async () => {
	const html =
		'<html><head><title>ScrapingBee</title></head><body><h1>Hello</h1></body></html>';
	respond(
		new Response(html, {
			headers: {
				'Content-Type': 'text/html; charset=utf-8',
				...spb(1, 301, 'https://www.scrapingbee.com/'),
			},
		}),
	);
	await expect(
		api.web.scrape({ url: 'http://scrapingbee.com', render_js: false }),
	).resolves.toEqual({
		contentType: 'text/html; charset=utf-8',
		text: html,
		cost: 1,
		initialStatusCode: 301,
		resolvedUrl: 'https://www.scrapingbee.com/',
		autoCost: null,
		requestId: null,
	});
});

// https://www.scrapingbee.com/llms/html-api.txt : Spb-auto-cost is returned
// only with mode=auto; Spb-request-id on every response.
it('reports what Auto-Mode charged and the request id', async () => {
	const seen = respond(
		new Response('<html><body>ok</body></html>', {
			headers: {
				'Content-Type': 'text/html',
				...spb(5, 200, 'https://www.scrapingbee.com/'),
				'Spb-auto-cost': '5',
				'Spb-request-id': 'e6ea1568-8fbf-4e11-b4a3-672c1c4dc025',
			},
		}),
	);
	const result = await api.web.scrape({
		url: 'https://www.scrapingbee.com/',
		mode: 'auto',
	});
	expect(result).toMatchObject({
		cost: 5,
		autoCost: 5,
		requestId: 'e6ea1568-8fbf-4e11-b4a3-672c1c4dc025',
	});
	expect(query(seen)).toEqual({
		url: 'https://www.scrapingbee.com/',
		mode: 'auto',
	});
});

// https://www.scrapingbee.com/documentation/#screenshot : a PNG body.
it('returns a screenshot as a file', async () => {
	const png = new Uint8Array([
		0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0,
	]);
	const seen = respond(
		new Response(png, {
			headers: {
				'Content-Type': 'image/png',
				...spb(5, 200, 'https://www.scrapingbee.com/'),
			},
		}),
	);
	const result = await api.web.scrape({
		url: 'https://www.scrapingbee.com/',
		screenshot: true,
	});
	expect(result.contentType).toBe('image/png');
	expect(result.file).toMatchObject({
		contentType: 'image/png',
		byteLength: 12,
		filename: 'scrapingbee-web-scrape.png',
	});
	expect(result.cost).toBe(5);
	expect(query(seen)).toEqual({
		url: 'https://www.scrapingbee.com/',
		screenshot: 'true',
	});
});

// https://www.scrapingbee.com/documentation/#post-put and #header-forwarding
it('forwards a POST body and Spb- prefixed headers to the target page', async () => {
	const seen = respond(
		Response.json(
			{ form: { KEY_1: 'VALUE_1' } },
			{ headers: spb(1, 200, 'https://httpbin.org/anything') },
		),
	);
	await expect(
		api.web.post({
			url: 'https://httpbin.org/anything',
			render_js: false,
			data: 'KEY_1=VALUE_1',
			headers: { 'Accept-Language': 'en-US' },
		}),
	).resolves.toEqual({
		contentType: 'application/json',
		json: { form: { KEY_1: 'VALUE_1' } },
		cost: 1,
		initialStatusCode: 200,
		resolvedUrl: 'https://httpbin.org/anything',
		autoCost: null,
		requestId: null,
	});
	const call = only(seen);
	expect(call.method).toBe('POST');
	expect(query(seen)).toEqual({
		url: 'https://httpbin.org/anything',
		render_js: 'false',
		forward_headers: 'true',
	});
	expect(call.headers.get('spb-accept-language')).toBe('en-US');
	expect(call.headers.get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(await new Response(call.body).text()).toBe('KEY_1=VALUE_1');
});

// https://www.scrapingbee.com/documentation/#post-put : PUT forwards the body the same way.
it('forwards a PUT body with the content type it names', async () => {
	const seen = respond(
		Response.json(
			{ json: { KEY_1: 'VALUE_1' }, method: 'PUT' },
			{ headers: spb(1, 200, 'https://httpbin.org/anything') },
		),
	);
	const result = await api.web.put({
		url: 'https://httpbin.org/anything',
		render_js: false,
		data: '{"KEY_1":"VALUE_1"}',
		content_type: 'application/json',
	});
	expect(result.json).toEqual({ json: { KEY_1: 'VALUE_1' }, method: 'PUT' });
	const call = only(seen);
	expect(call.method).toBe('PUT');
	expect(query(seen)).toEqual({
		url: 'https://httpbin.org/anything',
		render_js: 'false',
	});
	expect(call.headers.get('content-type')).toBe('application/json');
	expect(call.headers.get('authorization')).toBe(`Bearer ${KEY}`);
	expect(await new Response(call.body).text()).toBe('{"KEY_1":"VALUE_1"}');
});

// https://www.scrapingbee.com/llms/html-api.txt : "`500` | No | Miscellaneous error; retry".
// Reads are retried by core; a forwarded POST could repeat a side effect on the target, so it is sent once.
it('sends a forwarded POST once when ScrapingBee answers 500', async () => {
	const fetchSpy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(
			async () => new Response('Internal Server Error', { status: 500 }),
		);
	const error = await rejection(
		api.web.post({
			url: 'https://httpbin.org/anything',
			data: 'KEY_1=VALUE_1',
		}),
	);
	expect(error.status).toBe(500);
	expect(fetchSpy).toHaveBeenCalledTimes(1);
	await expect(errorHandlers.SERVER_ERROR.handler(error)).resolves.toEqual({
		maxRetries: 0,
	});
});

// "`mode=auto` | GET-only" (https://www.scrapingbee.com/llms/html-api.txt), so POST and PUT don't take it.
it('refuses mode and max_cost on a forwarded POST', async () => {
	const fetchSpy = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('no request expected'));
	await expect(
		// @ts-expect-error: `mode` is not a web.post input.
		api.web.post({ url: 'https://httpbin.org/anything', mode: 'auto' }),
	).rejects.toThrow('Invalid input for scrapingbee web.post');
	expect(fetchSpy).not.toHaveBeenCalled();
});

// https://www.scrapingbee.com/documentation/#forward_headers_pure : false is the default, so a
// false value still needs forward_headers=true for Spb- headers to reach the page.
it('still forwards Spb- headers when forward_headers_pure is false', async () => {
	const seen = respond(
		Response.json({}, { headers: spb(1, 200, 'https://httpbin.org/anything') }),
	);
	await api.web.post({
		url: 'https://httpbin.org/anything',
		data: 'KEY_1=VALUE_1',
		headers: { 'Accept-Language': 'en-US' },
		forward_headers_pure: false,
	});
	expect(query(seen)).toEqual({
		url: 'https://httpbin.org/anything',
		forward_headers_pure: 'false',
		forward_headers: 'true',
	});
	expect(only(seen).headers.get('spb-accept-language')).toBe('en-US');
});

// A Blob lowercases its type, so the content type also goes as its own header:
// a multipart boundary is case-sensitive.
it('keeps the case of a multipart boundary in the forwarded content type', async () => {
	const seen = respond(
		Response.json({}, { headers: spb(1, 200, 'https://httpbin.org/anything') }),
	);
	const body =
		'--MyBoundary\r\nContent-Disposition: form-data; name="KEY_1"\r\n\r\nVALUE_1\r\n--MyBoundary--\r\n';
	await api.web.post({
		url: 'https://httpbin.org/anything',
		data: body,
		content_type: 'multipart/form-data; boundary=MyBoundary',
	});
	const call = only(seen);
	expect(call.headers.get('content-type')).toBe(
		'multipart/form-data; boundary=MyBoundary',
	);
	expect(await new Response(call.body).text()).toBe(body);
});

it('keeps forwarded header values and body text out of an error', async () => {
	respond(
		Response.json(
			{
				message:
					'Target refused Bearer target-token-4821 with body account=acme-77&pin=9931',
			},
			{ status: 400 },
		),
	);
	const error = await rejection(
		api.web.post({
			url: 'https://httpbin.org/anything',
			data: 'account=acme-77&pin=9931',
			headers: { Authorization: 'Bearer target-token-4821' },
		}),
	);
	expect(error.status).toBe(400);
	const shown = `${error.message} ${JSON.stringify(error.body ?? null)}`;
	expect(shown).toContain('Target refused');
	expect(shown).not.toContain('target-token-4821');
	expect(shown).not.toContain('pin=9931');
});

// fetch refuses a header value with a line break by quoting it in a TypeError.
it('refuses a forwarded header fetch cannot send, without quoting it', async () => {
	const fetchSpy = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('no request expected'));
	const error = await rejection(
		api.web.post({
			url: 'https://httpbin.org/anything',
			data: 'KEY_1=VALUE_1',
			headers: { Authorization: 'Bearer private-token\nsecond-line' },
		}),
	);
	expect(error.message).toContain('nothing was sent');
	expect(error.message).not.toContain('private-token');
	expect(fetchSpy).not.toHaveBeenCalled();
});

// "`max_cost` applies only to Auto-Mode" and "Do not combine `mode=auto` with `render_js`,
// `premium_proxy`, `stealth_proxy` [...]; the API returns `400`." (https://www.scrapingbee.com/llms/html-api.txt)
it('refuses max_cost without Auto-Mode and Auto-Mode with manual rendering or proxies', async () => {
	const fetchSpy = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('no request expected'));
	const url = 'https://www.scrapingbee.com/';
	await expect(api.web.scrape({ url, max_cost: 5 })).rejects.toThrow(
		"Invalid input for scrapingbee web.scrape: max_cost needs mode 'auto'",
	);
	await expect(
		api.web.scrape({ url, mode: 'auto', render_js: false }),
	).rejects.toThrow("mode 'auto' picks render_js itself");
	await expect(
		api.web.scrape({
			url,
			mode: 'auto',
			premium_proxy: true,
			stealth_proxy: true,
		}),
	).rejects.toThrow("mode 'auto' picks premium_proxy, stealth_proxy itself");
	expect(fetchSpy).not.toHaveBeenCalled();
});

it('refuses extract_rules that are not JSON before any request', async () => {
	const fetchSpy = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('no request expected'));
	type Rules = NonNullable<
		Parameters<typeof api.web.scrape>[0]['extract_rules']
	>;
	const rules: Rules = { title: 'h1' };
	// A cyclic object: only code can build one, JSON input cannot.
	Reflect.set(rules, 'again', rules);
	await expect(
		api.web.scrape({
			url: 'https://www.scrapingbee.com/',
			extract_rules: rules,
		}),
	).rejects.toThrow(
		'Invalid input for scrapingbee web.scrape: extract_rules is not JSON',
	);
	expect(fetchSpy).not.toHaveBeenCalled();
});

it('looks at a shared or cyclic JSON map once, then refuses the cycle', async () => {
	const fetchSpy = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('no request expected'));
	type Rules = NonNullable<
		Parameters<typeof api.web.scrape>[0]['extract_rules']
	>;
	const rules: Rules = { title: 'h1' };
	// 40 keys each pointing back at the map: without a visited set the walk
	// would branch 40 ways at each of 64 levels.
	for (let i = 0; i < 40; i++) Reflect.set(rules, `k${i}`, rules);
	const started = Date.now();
	await expect(
		api.web.scrape({
			url: 'https://www.scrapingbee.com/',
			extract_rules: rules,
		}),
	).rejects.toThrow(
		'Invalid input for scrapingbee web.scrape: extract_rules is not JSON',
	);
	expect(Date.now() - started).toBeLessThan(1000);
	expect(fetchSpy).not.toHaveBeenCalled();
});

it('refuses JSON rules holding NaN or Infinity before any request', async () => {
	const fetchSpy = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('no request expected'));
	await expect(
		api.web.scrape({
			url: 'https://www.scrapingbee.com/',
			ai_extract_rules: { price: { type: 'number', max: Infinity } },
		}),
	).rejects.toThrow(
		'Invalid input for scrapingbee web.scrape: ai_extract_rules holds NaN or Infinity',
	);
	expect(fetchSpy).not.toHaveBeenCalled();
});

// A body of 200,000 distinct words: spreading its redaction parts into push()
// overflowed the call stack before any request (CodeRabbit round 3).
it('sends a forwarded body of 200,000 words', async () => {
	const seen = respond(
		Response.json(
			{ ok: true },
			{ headers: spb(1, 200, 'https://httpbin.org/anything') },
		),
	);
	const data = Array.from({ length: 200_000 }, (_, i) => `w${i}`).join(' ');
	await expect(
		api.web.post({
			url: 'https://httpbin.org/anything',
			render_js: false,
			data,
		}),
	).resolves.toMatchObject({ json: { ok: true } });
	expect(seen).toHaveLength(1);
});

// Checking a 200,000-word body's words against an error took seconds and
// blocked the event loop (CodeRabbit #3177): past the budget the provider's
// text is withheld, never shown unchecked.
it('withholds the error text when a forwarded body is too large to check', async () => {
	respond(
		Response.json(
			{ message: 'upstream refused w17 and w199999' },
			{ status: 400 },
		),
	);
	const data = Array.from({ length: 200_000 }, (_, i) => `w${i}`).join(' ');
	const started = Date.now();
	const error = await rejection(
		api.web.post({
			url: 'https://httpbin.org/anything',
			render_js: false,
			data,
		}),
	);
	expect(Date.now() - started).toBeLessThan(5_000);
	expect(error).toBeInstanceOf(ApiError);
	expect(error.status).toBe(400);
	expect(error.message).toBe(
		'ScrapingBee 400: error details withheld (the request sent more values than an error is checked against)',
	);
	expect(JSON.stringify(error.body)).not.toContain('w17');
});

it('scrubs one forwarded field value quoted alone in an error', async () => {
	respond(
		Response.json(
			{ message: 'Invalid PIN: 9931 for Taylor (token target-token-4821)' },
			{ status: 400 },
		),
	);
	const error = await rejection(
		api.web.post({
			url: 'https://httpbin.org/anything',
			data: 'name=Taylor&pin=9931',
			headers: { Authorization: 'Bearer target-token-4821' },
		}),
	);
	const shown = `${error.message} ${JSON.stringify(error.body ?? null)}`;
	expect(shown).toContain('Invalid PIN');
	expect(shown).not.toContain('9931');
	expect(shown).not.toContain('Taylor');
	expect(shown).not.toContain('target-token-4821');
});

it('scrubs coordinates quoted back in an error, numbers included', async () => {
	respond(
		Response.json(
			{
				message: 'latitude 40.7128 is out of range',
				detail: { latitude: 40.7128, longitude: -74.006 },
			},
			{ status: 400 },
		),
	);
	const error = await rejection(
		api.google.search({
			search: 'pizza',
			latitude: 40.7128,
			longitude: -74.006,
		}),
	);
	const shown = `${error.message} ${JSON.stringify(error.body ?? null)}`;
	expect(shown).toContain('is out of range');
	expect(shown).not.toContain('40.7128');
	expect(shown).not.toContain('-74.006');
});

it('raises a json_response answer that is not valid JSON instead of returning text', async () => {
	respond(
		new Response('{"body": "<html><head>', {
			headers: { 'Content-Type': 'application/json' },
		}),
	);
	await expect(
		api.web.scrape({
			url: 'https://www.scrapingbee.com/',
			json_response: true,
		}),
	).rejects.toThrow(
		'ScrapingBee web.scrape sent a json_response answer that is not valid JSON',
	);
});

// 0xE9 is "é" in windows-1252; decoding it as UTF-8 would give U+FFFD.
it('decodes a page in the charset its Content-Type names', async () => {
	respond(
		new Response(new Uint8Array([0x63, 0x61, 0x66, 0xe9]), {
			headers: {
				'Content-Type': 'text/html; charset=windows-1252',
				...spb(1, 200, 'https://www.scrapingbee.com/'),
			},
		}),
	);
	const page = await api.web.scrape({ url: 'https://www.scrapingbee.com/' });
	expect(page).toMatchObject({ text: 'café' });
});

it('refuses an ASIN that is not 10 letters or digits before any request', async () => {
	const fetchSpy = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('no request expected'));
	await expect(api.amazon.getProduct({ query: 'x' })).rejects.toThrow(
		'Invalid input',
	);
	await expect(api.amazon.getPricing({ asin: 'B0DPDRNSX' })).rejects.toThrow(
		'Invalid input',
	);
	expect(fetchSpy).not.toHaveBeenCalled();
});

it('rejects an unknown input field before any request', async () => {
	const fetchSpy = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('no request expected'));
	await expect(
		// @ts-expect-error: `query` is not a web.scrape input.
		api.web.scrape({ url: 'https://www.scrapingbee.com/', query: 'x' }),
	).rejects.toThrow('Invalid input for scrapingbee web.scrape');
	expect(fetchSpy).not.toHaveBeenCalled();
});

// Live 2026-12-08: the docs show developer_info as [] but the API returns an object.
it('accepts the live Amazon product shape (developer_info as an object)', async () => {
	const body = {
		asin: 'B0DPDRNSXV',
		asin_in_url: 'B0DPDRNSXV',
		brand: 'Apple',
		currency: 'USD',
		developer_info: {},
		price: 579.99,
		rating: 4,
		reviews: [],
		reviews_count: 122,
		url: 'https://www.amazon.com/dp/B0DPDRNSXV?language=en_US',
		variations: [],
	};
	const seen = respond(Response.json(body));
	await expect(
		api.amazon.getProduct({ query: 'B0DPDRNSXV', domain: 'com' }),
	).resolves.toEqual(body);
	expect(only(seen).url.pathname).toBe('/api/v1/amazon/product');
	expect(query(seen)).toEqual({ query: 'B0DPDRNSXV', domain: 'com' });
});

// Live 2026-12-08: /amazon/pricing/ (trailing slash, as on the docs page) is a 404; /amazon/pricing works.
it('gets Amazon pricing from /amazon/pricing without a trailing slash', async () => {
	const body = {
		asin: 'B0DPDRNSXV',
		asin_in_url: 'B0DPDRNSXV',
		html: null,
		page: 1,
		pricing: [
			{
				condition: 'Refurbished - Premium',
				currency: 'USD',
				delivery: 'Ships from Chubbiestech',
				delivery_options: [
					{ date: { by: 'Tomorrow, December 9' }, type: 'FREE delivery' },
				],
				price: 579.99,
				price_shipping: 0,
				rating_count: 31184,
				seller: 'Chubbiestech',
				seller_id: 'AT1DRI0SUE1WL',
			},
		],
	};
	const seen = respond(Response.json(body));
	await expect(api.amazon.getPricing({ asin: 'B0DPDRNSXV' })).resolves.toEqual(
		body,
	);
	expect(only(seen).url.href).toBe(
		'https://app.scrapingbee.com/api/v1/amazon/pricing?asin=B0DPDRNSXV',
	);
});

// Live 2026-12-08: the Walmart product response has a numeric price and key/value
// specifications, not the nested price object of the documentation example.
it('parses the live Walmart product shape', async () => {
	const body = {
		currency: 'USD',
		id: '14822456361',
		sku: '14822456361',
		price: 299,
		price_strikethrough: null,
		rating: 4.4,
		rating_count: 5341,
		out_of_stock: false,
		seller_name: 'Walmart.com',
		specifications: [
			{ key: 'Brand', value: 'Apple' },
			{ key: 'Model name', value: 'Apple iPhone 16e' },
		],
		title:
			'Straight Talk Apple iPhone 16e, 5G, 128GB, Black - Prepaid Smartphone [Locked to Straight Talk]',
		variants: [],
	};
	const seen = respond(Response.json(body));
	await expect(
		api.walmart.getProduct({ product_id: '14822456361' }),
	).resolves.toEqual(body);
	expect(only(seen).url.href).toBe(
		'https://app.scrapingbee.com/api/v1/walmart/product?product_id=14822456361',
	);
});

// https://www.scrapingbee.com/documentation/walmart/ : the documented example (nested price,
// specifications as an object) must still parse next to the live shape above.
it('parses the documented Walmart product example', async () => {
	const body = {
		product_id: '5491199371',
		title:
			'Apple iPhone 15 Pro Max, 256GB, Natural Titanium - Unlocked (Renewed Premium)',
		description: 'The iPhone 15 Pro Max features a titanium design...',
		price: {
			current: 1099.99,
			original: 1299.99,
			currency: 'USD',
			discount_percentage: 15.4,
		},
		availability: {
			in_stock: true,
			quantity: null,
			delivery_options: {
				standard: '3-5 business days',
				express: '1-2 business days',
				pickup: 'Available today',
			},
		},
		images: [
			'https://i5.walmartimages.com/seo/image1.jpg',
			'https://i5.walmartimages.com/seo/image2.jpg',
		],
		specifications: {
			brand: 'Apple',
			model: 'iPhone 15 Pro Max',
			storage: '256GB',
			color: 'Natural Titanium',
		},
		rating: {
			average: 4.7,
			count: 892,
			distribution: { '5': 645, '4': 180, '3': 45, '2': 15, '1': 7 },
		},
		seller: { name: 'Walmart', id: 'walmart', rating: null },
		shipping: { free: true, price: 0, two_day: true },
	};
	respond(Response.json(body));
	await expect(
		api.walmart.getProduct({ product_id: '5491199371' }),
	).resolves.toEqual(body);
});

it('refuses a Walmart price that is neither a number nor the price object', async () => {
	respond(Response.json({ product_id: '14822456361', price: true }));
	await expect(
		api.walmart.getProduct({ product_id: '14822456361' }),
	).rejects.toThrow('price');
});
