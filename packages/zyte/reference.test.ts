// Hand-written wire tests: literal URLs, headers and bodies. Request bodies and
// error bodies are the examples in Zyte's OpenAPI document
// (https://docs.zyte.com/zyte-api/usage/reference.html). The example.com target
// URLs (/, /foo, /cell-phones, /product/) are the ones those examples use.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { zyte } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const KEY = '3f9c2a7b5e1d4c8a9b0f6e2d7c1a5b4e';
// base64('3f9c2a7b5e1d4c8a9b0f6e2d7c1a5b4e:'): the key is the username, the password is empty.
const BASIC = 'Basic M2Y5YzJhN2I1ZTFkNGM4YTliMGY2ZTJkN2MxYTViNGU6';
const EXTRACT = 'https://api.zyte.com/v1/extract';
const api = createCorsair({ plugins: [zyte({ key: KEY })] }).zyte.api;

afterEach(() => jest.restoreAllMocks());

type Seen = {
	url: URL;
	method?: string;
	headers: Headers;
	body?: RequestInit['body'];
};

/** Answers the next fetch calls with these responses, in order. */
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

function jsonBody(call: Seen | undefined): unknown {
	if (!call) throw new Error('no request was sent');
	return JSON.parse(String(call.body));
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

/** Runs a call with fake timers, so retry waits (1, 2, 4 s) take no time. */
async function settled<T>(promise: () => Promise<T>): Promise<T> {
	jest.useFakeTimers();
	try {
		const pending = promise();
		await jest.runAllTimersAsync();
		return await pending;
	} finally {
		jest.useRealTimers();
	}
}

function problem(
	body: Record<string, unknown>,
	headers?: Record<string, string>,
) {
	return new Response(JSON.stringify(body), {
		status: Number(body.status),
		headers: { 'Content-Type': 'application/problem+json', ...headers },
	});
}

// Request example "DownloadHttp", with the headers output this preset adds.
it('sends a Basic auth key and the HTTP preset body to POST /extract', async () => {
	const body = {
		url: 'https://example.com',
		statusCode: 200,
		httpResponseBody: 'PCFkb2N0eXBlIGh0bWw+',
		httpResponseHeaders: [{ name: 'content-type', value: 'text/html' }],
	};
	const seen = respond(Response.json(body));
	await expect(
		api.pages.getHttpResponse({ url: 'https://example.com' }),
	).resolves.toEqual(body);
	const call = only(seen);
	expect(call.method).toBe('POST');
	expect(call.url.href).toBe(EXTRACT);
	expect(call.headers.get('authorization')).toBe(BASIC);
	expect(call.headers.get('content-type')).toContain('application/json');
	expect(jsonBody(call)).toEqual({
		url: 'https://example.com',
		httpResponseBody: true,
		httpResponseHeaders: true,
	});
});

// 401 example "Invalid API key".
it('keeps the documented 401 detail and maps it to an auth error', async () => {
	respond(
		problem({
			type: '/auth/key-not-found',
			title: 'Authentication Key Not Found',
			status: 401,
			detail: "The authentication key is not valid or can't be matched.",
		}),
	);
	const error = await rejection(
		api.pages.getHttpResponse({ url: 'https://example.com' }),
	);
	expect(error).toBeInstanceOf(ApiError);
	expect(error.status).toBe(401);
	expect(error.message).toContain(
		"The authentication key is not valid or can't be matched.",
	);
	expect(error.message).not.toContain(KEY);
	expect(errorHandlers.AUTH_ERROR.match(error)).toBe(true);
});

// 429 example "User limit": core retries three times, then gives up.
it('classifies the documented 429 as a rate limit', async () => {
	const limit = () =>
		problem(
			{
				type: '/limits/over-user-limit',
				title: 'Over User Requests Limit',
				status: 429,
				detail:
					"Too many requests to a specific domain. Retry in N seconds from 'Retry-After' header.",
			},
			{ 'Retry-After': '0' },
		);
	const seen = respond(limit(), limit(), limit(), limit());
	const error = await settled(() =>
		rejection(api.pages.getHttpResponse({ url: 'https://example.com' })),
	);
	expect(seen).toHaveLength(4);
	expect(error.status).toBe(429);
	expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
});

// 451 example "Domain forbidden".
it('keeps the documented 451 detail for a forbidden domain', async () => {
	respond(
		problem({
			type: '/download/domain-forbidden',
			title: 'Domain Forbidden',
			status: 451,
			detail: 'Extraction for the domain is forbidden.',
			blockedDomain: 'blocked-domain.example',
		}),
	);
	const error = await rejection(
		api.pages.getBrowserHtml({ url: 'https://blocked-domain.example/' }),
	);
	expect(error.status).toBe(451);
	expect(error.message).toContain('Extraction for the domain is forbidden.');
});

// Request example "DownloadHttpPostWithHttpRequestText": a POST with a JSON
// text body and a custom header, sent to the target site as written.
it('sends the full extract.run request body unchanged', async () => {
	const request = {
		url: 'https://example.com',
		httpResponseBody: true,
		httpRequestMethod: 'POST' as const,
		httpRequestText:
			'{"name":"John Doe","email":"johndoe@example.com","age":32,"address":{"street":"123 Main St","city":"Anytown","state":"CA","zip":"12345"},"phone_numbers":["+1 555 555 1212","+1 555 555 1313"]}',
		customHttpRequestHeaders: [
			{ name: 'Content-Type', value: 'application/json' },
		],
	};
	const seen = respond(
		Response.json({
			url: 'https://example.com',
			statusCode: 200,
			httpResponseBody: 'eyJvayI6dHJ1ZX0=',
		}),
	);
	await expect(api.extract.run(request)).resolves.toMatchObject({
		statusCode: 200,
	});
	expect(only(seen).url.href).toBe(EXTRACT);
	expect(jsonBody(only(seen))).toEqual(request);
});

// 520 example "Website ban". extract.run can write, so it is sent once.
it('does not retry a write after the documented 520 website ban', async () => {
	const seen = respond(
		problem({
			type: '/download/temporary-error',
			title: 'Website Ban',
			status: 520,
			detail:
				'Zyte API could not get a ban-free response in a reasonable time. See errors.html#ban-responses',
		}),
	);
	const error = await rejection(
		api.extract.run({ url: 'https://example.com', browserHtml: true }),
	);
	expect(seen).toHaveLength(1);
	expect(error.status).toBe(520);
	expect(error.message).toContain('Zyte API could not get a ban-free response');
});

// 500 example "Internal error". A preset only reads, so it is retried twice
// (1 s, then 2 s), though it shares POST /extract with extract.run.
it('retries a read preset on the documented 500 internal error', async () => {
	const internal = () =>
		problem({
			type: '/server/internal',
			title: 'Internal Server Error',
			status: 500,
			detail:
				'The server encountered an internal error. Please contact support or wait for us to resolve the issue.',
		});
	const seen = respond(internal(), internal(), internal());
	const error = await settled(() =>
		rejection(api.pages.getMarkdown({ url: 'https://example.com' })),
	);
	expect(seen).toHaveLength(3);
	expect(error.status).toBe(500);
});

// 520 example "Website ban": Zyte asks for a retry and charges nothing for it.
it('retries a read preset after the documented 520 website ban', async () => {
	const seen = respond(
		problem({
			type: '/download/temporary-error',
			title: 'Website Ban',
			status: 520,
			detail:
				'Zyte API could not get a ban-free response in a reasonable time. See errors.html#ban-responses',
		}),
		Response.json({
			url: 'https://example.com',
			statusCode: 200,
			browserHtml: '<html><body>Hello</body></html>',
		}),
	);
	await expect(
		settled(() => api.pages.getBrowserHtml({ url: 'https://example.com' })),
	).resolves.toMatchObject({ statusCode: 200 });
	expect(seen).toHaveLength(2);
});

// 503 example "Global request limit" ("System overload"). Per
// https://docs.zyte.com/zyte-api/usage/errors.html it is a rate limit and not
// charged, so even extract.run (which can write) is sent again after
// Retry-After: Zyte never reached the target site.
it('retries extract.run after a 503 system overload, honouring Retry-After', async () => {
	const seen = respond(
		problem(
			{
				type: '/limits/over-global-limit',
				title: 'Global Requests Limit Reached',
				status: 503,
				detail:
					"Too many requests to the service. Retry in N seconds from 'Retry-After' header.",
			},
			{ 'Retry-After': '5' },
		),
		Response.json({ url: 'https://example.com', statusCode: 200 }),
	);
	await expect(
		settled(() =>
			api.extract.run({ url: 'https://example.com', httpResponseBody: true }),
		),
	).resolves.toMatchObject({ statusCode: 200 });
	expect(seen).toHaveLength(2);
});

// The automatic-extraction overload, as errors.html shows it (no example body
// in the OpenAPI document).
it('classifies an extraction overload that outlasts the retries as a rate limit', async () => {
	const overload = () =>
		problem({ status: 503, type: '/extractor/over-global-limit' });
	const seen = respond(overload(), overload(), overload(), overload());
	const error = await settled(() =>
		rejection(api.products.extract({ url: 'https://example.com/product/' })),
	);
	// Core's three retries, and none more from the error handler.
	expect(seen).toHaveLength(4);
	expect(error.status).toBe(503);
	expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
});

// Request example "DownloadScreenshotFullPagePng".
it('switches the screenshot output on and passes screenshotOptions', async () => {
	const seen = respond(
		Response.json({
			url: 'https://example.com',
			statusCode: 200,
			screenshot: 'iVBORw0KGgo=',
		}),
	);
	const result = await api.pages.takeScreenshot({
		url: 'https://example.com',
		screenshotOptions: { fullPage: true, format: 'png' },
	});
	expect(result.screenshot).toBe('iVBORw0KGgo=');
	expect(jsonBody(only(seen))).toEqual({
		url: 'https://example.com',
		screenshotOptions: { fullPage: true, format: 'png' },
		screenshot: true,
	});
});

// Request example "ExtractProduct", plus the extraction source option.
it('extracts a product with the product output switched on', async () => {
	const product = {
		url: 'https://example.com/foo',
		name: 'Foo',
		price: '9.99',
		currency: 'USD',
		availability: 'InStock',
		metadata: { probability: 0.98, dateDownloaded: '2026-12-08T16:00:00Z' },
	};
	const seen = respond(
		Response.json({ url: 'https://example.com/foo', statusCode: 200, product }),
	);
	const result = await api.products.extract({
		url: 'https://example.com/foo',
		extractFrom: 'httpResponseBody',
	});
	expect(result.product).toEqual(product);
	expect(jsonBody(only(seen))).toEqual({
		url: 'https://example.com/foo',
		extractFrom: 'httpResponseBody',
		product: true,
	});
});

// A listing is paged by URL: productNavigation.nextPage is the next request.
it('follows productNavigation.nextPage to the next listing page', async () => {
	const page = (n: number, next?: string) => ({
		url: `https://example.com/cell-phones?page=${n}`,
		statusCode: 200,
		productNavigation: {
			url: `https://example.com/cell-phones?page=${n}`,
			pageNumber: n,
			items: [
				{
					url: `https://example.com/product/${n}`,
					name: `Shoe ${n}`,
					metadata: { dateDownloaded: '2026-12-08T16:00:00Z' },
				},
			],
			...(next ? { nextPage: { url: next } } : {}),
			metadata: { dateDownloaded: '2026-12-08T16:00:00Z' },
		},
	});
	const seen = respond(
		Response.json(page(1, 'https://example.com/cell-phones?page=2')),
		Response.json(page(2)),
	);
	const first = await api.productNavigation.extract({
		url: 'https://example.com/cell-phones?page=1',
	});
	const next = first.productNavigation?.nextPage?.url;
	expect(next).toBe('https://example.com/cell-phones?page=2');
	const second = await api.productNavigation.extract({ url: String(next) });
	expect(second.productNavigation?.nextPage).toBeUndefined();
	expect(seen.map((call) => jsonBody(call))).toEqual([
		{ url: 'https://example.com/cell-phones?page=1', productNavigation: true },
		{ url: 'https://example.com/cell-phones?page=2', productNavigation: true },
	]);
});

it('extracts the organic results of a Google search page', async () => {
	const serp = {
		url: 'https://www.google.com/search?q=web+scraping',
		pageNumber: 1,
		organicResults: [
			{
				name: 'Web scraping - Wikipedia',
				url: 'https://en.wikipedia.org/wiki/Web_scraping',
				rank: 1,
				displayedUrlText: 'https://en.wikipedia.org › wiki › Web_scraping',
				description:
					'Web scraping is data scraping used for extracting data from websites.',
			},
		],
		metadata: {
			dateDownloaded: '2026-12-08T16:00:00Z',
			displayedQuery: 'web scraping',
			searchedQuery: 'web scraping',
		},
	};
	const seen = respond(Response.json({ url: serp.url, statusCode: 200, serp }));
	const result = await api.serp.extract({ url: serp.url });
	expect(result.serp).toEqual(serp);
	expect(jsonBody(only(seen))).toEqual({ url: serp.url, serp: true });
});

it('rejects another output flag on a preset before any request', async () => {
	const fetchSpy = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('no request expected'));
	await expect(
		api.pages.getBrowserHtml({
			url: 'https://example.com',
			product: true,
		} as never),
	).rejects.toThrow('Invalid input for zyte pages.getBrowserHtml');
	expect(fetchSpy).not.toHaveBeenCalled();
});

describe('review round 2', () => {
	it('sends tags with null values, and refuses fields Zyte does not take with serp', async () => {
		const seen = respond(
			Response.json({ url: 'https://toscrape.com/', statusCode: 200 }),
		);
		await api.pages.getMarkdown({
			url: 'https://toscrape.com/',
			tags: { batch: null, job: 'nightly' },
		});
		expect(jsonBody(only(seen))).toEqual({
			url: 'https://toscrape.com/',
			tags: { batch: null, job: 'nightly' },
			markdown: true,
		});
		jest.restoreAllMocks();
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockRejectedValue(new Error('no request expected'));
		await expect(
			api.serp.extract({
				url: 'https://www.google.com/search?q=web+scraping',
				tags: { batch: 'x' },
			} as never),
		).rejects.toThrow('Invalid input for zyte serp.extract');
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('refuses a misspelled field in a fixed option object, with no call', async () => {
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockRejectedValue(new Error('no request expected'));
		await expect(
			api.pages.takeScreenshot({
				url: 'https://toscrape.com/',
				screenshotOptions: { formatt: 'png' },
			} as never),
		).rejects.toThrow('Invalid input for zyte pages.takeScreenshot');
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('returns a scalar echoData verbatim', async () => {
		const seen = respond(
			Response.json({
				url: 'https://toscrape.com/',
				statusCode: 200,
				echoData: 1,
			}),
		);
		const result = await api.pages.getHttpResponse({
			url: 'https://toscrape.com/',
			echoData: 1,
		});
		expect(result.echoData).toBe(1);
		expect(jsonBody(only(seen))).toMatchObject({ echoData: 1 });
	});

	it('does not retry a 5xx for a read that runs session actions', async () => {
		const context = (input: Record<string, unknown>) => ({
			pluginId: 'zyte',
			operation: 'pages.getBrowserHtml',
			input,
			originalError: new Error('x'),
		});
		const error = new ApiError(
			{ method: 'POST', url: '/extract' },
			{ url: EXTRACT, ok: false, status: 500, statusText: 'x', body: {} },
			'Zyte 500',
		);
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				error,
				context({ url: 'https://toscrape.com/' }),
			),
		).resolves.toEqual({ maxRetries: 2, retryStrategy: 'exponential_backoff' });
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				error,
				context({
					url: 'https://toscrape.com/',
					sessionContextParameters: {
						actions: [
							{ action: 'click', selector: { type: 'css', value: 'button' } },
						],
					},
				}),
			),
		).resolves.toEqual({ maxRetries: 0 });
	});

	it('still sees an overload when a sent tag value matches part of its type', async () => {
		const overload = {
			type: '/limits/over-global-limit',
			title: 'Global Concurrent Request Limit Exceeded',
			status: 503,
		};
		respond(
			problem(overload),
			problem(overload),
			problem(overload),
			problem(overload),
		);
		const error = await settled(() =>
			rejection(
				api.pages.getMarkdown({
					url: 'https://toscrape.com/',
					tags: { batch: 'global' },
				}),
			),
		);
		expect(error.status).toBe(503);
		expect(error.body).toMatchObject({ type: '/limits/over-global-limit' });
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
	});

	it('uses a fixed status phrase, not the one the response carried', async () => {
		respond(
			new Response('', {
				status: 400,
				statusText: 'Rejected private@example.test',
			}),
		);
		const error = await rejection(
			api.pages.getMarkdown({ url: 'https://toscrape.com/' }),
		);
		expect(error.status).toBe(400);
		expect(error.statusText).toBe('Bad Request');
		expect(JSON.stringify(error)).not.toContain('private@example.test');
	});
});

describe('review round 3', () => {
	const URL_FILTER = {
		filterType: 'url',
		value: '/api/',
		matchType: 'contains',
		httpResponseBody: true,
	} as const;
	const XHR_FILTER = {
		filterType: 'resourceType',
		resourceType: 'xhr',
	} as const;

	it('sends a URL filter and a resource-type filter for network capture', async () => {
		const seen = respond(
			Response.json({ url: 'https://toscrape.com/', statusCode: 200 }),
		);
		await api.extract.run({
			url: 'https://toscrape.com/',
			browserHtml: true,
			networkCapture: [URL_FILTER, XHR_FILTER],
		});
		expect(jsonBody(only(seen))).toEqual({
			url: 'https://toscrape.com/',
			browserHtml: true,
			networkCapture: [URL_FILTER, XHR_FILTER],
		});
	});

	it("refuses a filter missing its fields or carrying the other type's, with no call", async () => {
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockRejectedValue(new Error('no request expected'));
		for (const filter of [
			{ filterType: 'url', value: '/api/' },
			{ filterType: 'resourceType', value: '/api/', matchType: 'contains' },
			{ ...URL_FILTER, resourceType: 'xhr' },
			{ filterType: 'resourceType', resourceType: 'image' },
		]) {
			await expect(
				api.extract.run({
					url: 'https://toscrape.com/',
					browserHtml: true,
					networkCapture: [filter],
				} as never),
			).rejects.toThrow('Invalid input for zyte extract.run');
		}
		expect(fetchSpy).not.toHaveBeenCalled();
	});
});
