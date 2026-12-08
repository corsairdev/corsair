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
	const error = await rejection(api.usage.get({}));
	expect(error).toBeInstanceOf(ApiError);
	expect(error.status).toBe(429);
	expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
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
	const seen = respond(Response.json(extracted));
	await expect(
		api.web.scrape({
			url: 'https://www.scrapingbee.com/',
			render_js: false,
			extract_rules: rules,
		}),
	).resolves.toEqual({ contentType: 'application/json', json: extracted });
	expect(query(seen)).toEqual({
		url: 'https://www.scrapingbee.com/',
		render_js: 'false',
		extract_rules: JSON.stringify(rules),
	});
});

it('returns an HTML page as text', async () => {
	const html =
		'<html><head><title>ScrapingBee</title></head><body><h1>Hello</h1></body></html>';
	respond(
		new Response(html, {
			headers: { 'Content-Type': 'text/html; charset=utf-8' },
		}),
	);
	await expect(
		api.web.scrape({ url: 'https://www.scrapingbee.com/', render_js: false }),
	).resolves.toEqual({
		contentType: 'text/html; charset=utf-8',
		text: html,
	});
});

// https://www.scrapingbee.com/documentation/#screenshot : a PNG body.
it('returns a screenshot as a file', async () => {
	const png = new Uint8Array([
		0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0,
	]);
	const seen = respond(
		new Response(png, { headers: { 'Content-Type': 'image/png' } }),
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
			{ headers: { 'Content-Type': 'application/json' } },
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

it('rejects an unknown input field before any request', async () => {
	const fetchSpy = jest.spyOn(globalThis, 'fetch');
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
