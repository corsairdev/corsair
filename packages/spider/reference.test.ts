// Hand-written wire tests: literal URLs, headers and bodies, with response
// bodies recorded from Spider's live API on 2026-12-08 (trimmed).
import { createCorsair } from 'corsair/core';
import { ApiError, setFileSink } from 'corsair/http';
import { withoutRequestData } from './client';
import { customerMapKeys } from './endpoints/openapi-schema';
import { spider } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const KEY = 'sk-7Q2V0J4X7N1P5R9T3W6Y0A2C4E6G8I0K2M4O6';
const api = createCorsair({ plugins: [spider({ key: KEY })] }).spider.api;

afterEach(() => jest.restoreAllMocks());

type Seen = {
	url: string;
	method?: string;
	headers: Headers;
	body?: RequestInit['body'];
};

function respond(response: Response) {
	const seen: Seen[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		seen.push({
			url: String(input),
			method: init?.method,
			headers: new Headers(init?.headers),
			body: init?.body,
		});
		return response.clone();
	});
	return seen;
}

function json(status: number, body: unknown): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: {
			'Content-Type': 'application/json',
			'RateLimit-Limit': '10000',
			'RateLimit-Remaining': '9998',
			'RateLimit-Reset': '15',
		},
	});
}

/** The one request a test made. */
function only(seen: Seen[]): Seen {
	expect(seen).toHaveLength(1);
	const [call] = seen;
	if (!call) throw new Error('no request was sent');
	return call;
}

function sentBody(seen: Seen[]): unknown {
	return JSON.parse(String(only(seen).body));
}

/** The error a call rejected with. */
async function rejection(promise: Promise<unknown>): Promise<Error> {
	try {
		await promise;
	} catch (error) {
		return error as Error;
	}
	throw new Error('expected the call to fail');
}

const COSTS = {
	ai_cost: 0.0,
	ai_cost_formatted: '0',
	bytes_transferred_cost: 6.9009135e-7,
	bytes_transferred_cost_formatted: '0.0000006900913499999999839357',
	compute_cost: 1.8811933333333335e-6,
	compute_cost_formatted: '0.0000018811933333333333093901',
	file_cost: 1.3493145000000002e-6,
	file_cost_formatted: '0.0000013493145000000001923826',
	total_cost: 1.9510599183333336e-5,
	total_cost_formatted: '0.0000195105991833333343511272',
	transform_cost: 1.559e-5,
	transform_cost_formatted: '0.0000155900000000000008654188',
};

describe('credits.get', () => {
	it('reads the balance with the key as a Bearer token; credits arrive as a decimal string', async () => {
		const body = {
			data: {
				id: 'a1b2c3d4-0000-4000-8000-000000000001',
				user_id: 'a1b2c3d4-0000-4000-8000-000000000002',
				credits: '2500.000000',
				created_at: null,
				updated_at: null,
				team_id: null,
				pending_refill: null,
				failed_payment: null,
				pending_refill_at: null,
			},
		};
		const seen = respond(json(200, body));
		await expect(api.credits.get({})).resolves.toEqual(body);
		const call = only(seen);
		expect(call.url).toBe('https://api.spider.cloud/data/credits');
		expect(call.method).toBe('GET');
		expect(call.headers.get('authorization')).toBe(`Bearer ${KEY}`);
		expect(call.body).toBeUndefined();
	});

	it('refuses an unknown field before sending', async () => {
		const seen = respond(json(200, {}));
		const error = await rejection(
			api.credits.get({ team: 'x' } as unknown as Record<string, never>),
		);
		expect(error.message).toMatch(/Invalid input for spider credits.get/);
		expect(seen).toHaveLength(0);
	});
});

describe('web.scrape', () => {
	it('posts the JSON body as given and returns each page with its costs', async () => {
		const page = {
			content: 'All products | Books to Scrape - Sandbox',
			costs: COSTS,
			duration_elasped_ms: 726,
			error: null,
			status: 200,
			url: 'https://books.toscrape.com/',
		};
		const seen = respond(json(200, [page]));
		await expect(
			api.web.scrape({
				url: 'https://books.toscrape.com/',
				return_format: 'markdown',
				request: 'http',
			}),
		).resolves.toEqual([page]);
		const call = only(seen);
		expect(call.url).toBe('https://api.spider.cloud/scrape');
		expect(call.method).toBe('POST');
		expect(call.headers.get('content-type')).toBe('application/json');
		expect(sentBody(seen)).toEqual({
			url: 'https://books.toscrape.com/',
			return_format: 'markdown',
			request: 'http',
		});
	});

	it('reads an answer sent with no Content-Type, as Spider streams its POST answers', async () => {
		const page = {
			content: '# Books',
			costs: COSTS,
			duration_elasped_ms: 512,
			error: null,
			status: 200,
			url: 'https://books.toscrape.com/',
		};
		const bytes = new TextEncoder().encode(JSON.stringify([page]));
		const response = new Response(bytes, { status: 200 });
		expect(response.headers.get('content-type')).toBeNull();
		respond(response);
		await expect(
			api.web.scrape({ url: 'https://books.toscrape.com/' }),
		).resolves.toEqual([page]);
	});

	it('keys content by format when several formats are asked for', async () => {
		const page = {
			content: { markdown: '# Books', text: 'Books' },
			costs: COSTS,
			duration_elasped_ms: 512,
			error: null,
			status: 200,
			url: 'https://books.toscrape.com/',
		};
		respond(json(200, [page]));
		await expect(
			api.web.scrape({
				url: 'https://books.toscrape.com/',
				return_format: ['markdown', 'text'],
			}),
		).resolves.toEqual([page]);
	});

	it('needs a url or text and refuses an unknown field, sending nothing', async () => {
		const seen = respond(json(200, []));
		// The input type needs url or text too; the cast checks the runtime refusal.
		const missing = await rejection(
			api.web.scrape({ limit: 1 } as unknown as Parameters<
				typeof api.web.scrape
			>[0]),
		);
		expect(missing.message).toMatch(/at least one of: url, text/);
		const unknown = await rejection(
			api.web.scrape({
				url: 'https://books.toscrape.com/',
				smart_mode: true,
			} as unknown as Parameters<typeof api.web.scrape>[0]),
		);
		expect(unknown.message).toMatch(/unknown field/);
		expect(seen).toHaveLength(0);
	});

	it('raises the empty 200 Spider sends for a url it cannot parse', async () => {
		respond(new Response('', { status: 200 }));
		const error = await rejection(api.web.scrape({ url: 'not a url' }));
		expect(error.message).toBe(
			'Spider web.scrape answered without a valid JSON body (Spider sends an empty answer when it cannot parse the url)',
		);
	});

	it("keeps Spider's 400 reason", async () => {
		respond(json(400, { error: "The 'url' parameter is required." }));
		const error = await rejection(api.web.scrape({ text: 'no links here' }));
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(400);
		expect(error.message).toBe("Spider 400: The 'url' parameter is required.");
	});

	it('scrubs the key, each cookie value and the page url from an error', async () => {
		respond(
			json(400, {
				error: `bad session s3cr3t-cookie for https://books.toscrape.com/x with ${KEY}`,
			}),
		);
		const error = (await rejection(
			api.web.scrape({
				url: 'https://books.toscrape.com/x',
				cookies: 'session=s3cr3t-cookie; theme=dark',
			}),
		)) as ApiError;
		const shown = `${error.message} ${JSON.stringify(error.body)} ${JSON.stringify(error.request)}`;
		expect(shown).not.toContain('s3cr3t-cookie');
		expect(shown).not.toContain('books.toscrape.com/x');
		expect(shown).not.toContain(KEY);
		expect(error.request.headers).toBeUndefined();
	});
});

describe('errors', () => {
	it('withholds error text it cannot check in time', async () => {
		respond(json(400, { error: 'refused v17 and v4999' }));
		const external_domains = Array.from({ length: 5_000 }, (_, i) => `v${i}`);
		const error = (await rejection(
			api.web.crawl({ url: 'https://books.toscrape.com/', external_domains }),
		)) as ApiError;
		expect(error.status).toBe(400);
		expect(error.message).toBe(
			'Spider 400: error details withheld (the request sent more values than an error is checked against)',
		);
		expect(JSON.stringify(error.body)).not.toContain('v17');
	});

	it('keeps the 401 reason without the key', async () => {
		respond(
			json(401, {
				code: 'not_authorized',
				error: 'Not authorized for this endpoint',
				upgrade_url:
					'https://spider.cloud/credits/new?utm_source=api&utm_medium=paywall&utm_content=not_authorized',
			}),
		);
		const error = (await rejection(api.credits.get({}))) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(401);
		expect(error.message).toBe('Spider 401: Not authorized for this endpoint');
		expect(JSON.stringify(error)).not.toContain(KEY);
	});

	it('says an unlimited.* route needs the Unlimited plan', async () => {
		respond(
			json(403, {
				error: 'unlimited_plan_required',
				message:
					'Use the normal PAYG endpoints or provision an Unlimited plan.',
			}),
		);
		const error = (await rejection(
			api.unlimited.scrape({ url: 'https://books.toscrape.com/' }),
		)) as ApiError;
		expect(error.status).toBe(403);
		expect(error.message).toBe(
			'Spider 403: Use the normal PAYG endpoints or provision an Unlimited plan.',
		);
	});
});

describe('web.collectLinks, web.search and html.transform', () => {
	it('returns links with a null content', async () => {
		const page = {
			content: null,
			costs: COSTS,
			duration_elasped_ms: 0,
			error: null,
			links: [
				'https://books.toscrape.com/catalogue/category/books/childrens_11/index.html',
			],
			status: 200,
			url: 'https://books.toscrape.com/',
		};
		const seen = respond(json(200, [page]));
		await expect(
			api.web.collectLinks({ url: 'https://books.toscrape.com/', limit: 2 }),
		).resolves.toEqual([page]);
		expect(only(seen).url).toBe('https://api.spider.cloud/links');
	});

	it('returns search results under content', async () => {
		const body = {
			content: [
				{
					description: 'Spider is a web crawler and scraper.',
					title: 'Spider',
					url: 'https://spider.cloud/',
				},
			],
		};
		const seen = respond(json(200, body));
		await expect(
			api.web.search({ search: 'web scraping api', search_limit: 3 }),
		).resolves.toEqual(body);
		expect(only(seen).url).toBe('https://api.spider.cloud/search');
		expect(sentBody(seen)).toEqual({
			search: 'web scraping api',
			search_limit: 3,
		});
	});

	it('returns ai.search results under content, as web.search does', async () => {
		const body = {
			content: [
				{
					description: 'Simple, transparent pricing.',
					title: 'Pricing',
					url: 'https://spider.cloud/credits/new',
				},
			],
		};
		const seen = respond(json(200, body));
		await expect(
			api.ai.search({
				prompt: 'Find web scraping API prices',
				search_limit: 1,
			}),
		).resolves.toEqual(body);
		expect(only(seen).url).toBe('https://api.spider.cloud/ai/search');
	});

	it('transforms HTML without fetching anything', async () => {
		const body = { content: ['# Hello\nWorld'] };
		const seen = respond(json(200, body));
		await expect(
			api.html.transform({
				data: [{ html: '<h1>Hello</h1><p>World</p>' }],
				return_format: 'markdown',
			}),
		).resolves.toEqual(body);
		expect(only(seen).url).toBe('https://api.spider.cloud/transform');
	});
});

describe('pages.fetch', () => {
	it('keeps the slashes in the page path and encodes each segment', async () => {
		const seen = respond(json(200, []));
		await api.pages.fetch({
			domain: 'books.toscrape.com',
			path: 'catalogue/a light in the attic_1000/index.html',
			return_format: 'markdown',
		});
		const call = only(seen);
		expect(call.url).toBe(
			'https://api.spider.cloud/fetch/books.toscrape.com/catalogue/a%20light%20in%20the%20attic_1000/index.html',
		);
		expect(sentBody(seen)).toEqual({ return_format: 'markdown' });
	});

	it('fetches the site root when the path is left out', async () => {
		const seen = respond(json(200, []));
		await api.pages.fetch({ domain: 'books.toscrape.com' });
		expect(only(seen).url).toBe(
			'https://api.spider.cloud/fetch/books.toscrape.com/',
		);
	});

	it('refuses a dot segment and a slash in the domain, sending nothing', async () => {
		const seen = respond(json(200, []));
		await expect(
			api.pages.fetch({
				domain: 'books.toscrape.com',
				path: '../data/credits',
			}),
		).rejects.toThrow('Invalid Spider path value');
		await expect(
			api.pages.fetch({ domain: 'books.toscrape.com/x' }),
		).rejects.toThrow(/Invalid input for spider pages.fetch/);
		expect(seen).toHaveLength(0);
	});
});

describe('screenshots.capture', () => {
	// A 1x1 PNG.
	const PNG =
		'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGNgYGD4DwABBAEAwS2OUAAAAABJRU5ErkJggg==';

	it('returns the image as a file output instead of base64 content', async () => {
		respond(
			json(200, [
				{
					content: PNG,
					costs: COSTS,
					duration_elasped_ms: 1048,
					error: null,
					status: 200,
					url: 'https://books.toscrape.com/',
				},
			]),
		);
		const [page] = await api.screenshots.capture({
			url: 'https://books.toscrape.com/',
			full_page: false,
		});
		expect(page).not.toHaveProperty('content');
		expect(page?.file).toEqual({
			contentType: 'image/png',
			byteLength: 70,
			contentBase64: PNG,
		});
		expect(page?.status).toBe(200);
	});

	it('refuses content that is not base64', async () => {
		respond(json(200, [{ content: '<html>blocked</html>', status: 200 }]));
		await expect(
			api.screenshots.capture({ url: 'https://books.toscrape.com/' }),
		).rejects.toThrow('not base64 image data');
	});

	it('refuses base64 that decodes to nothing or to something other than an image', async () => {
		for (const content of [
			'A',
			'AAAA',
			Buffer.from('<html>').toString('base64'),
		]) {
			respond(json(200, [{ content, status: 200 }]));
			await expect(
				api.screenshots.capture({ url: 'https://books.toscrape.com/' }),
			).rejects.toThrow(/not (base64 image data|a PNG, JPEG or WebP image)/);
			jest.restoreAllMocks();
		}
	});

	it('refuses padding that does not complete the last 4-character group', async () => {
		for (const content of [`${PNG}=`, `${PNG.replace(/=+$/, '')}=`, 'QUJD=']) {
			respond(json(200, [{ content, status: 200 }]));
			await expect(
				api.screenshots.capture({ url: 'https://books.toscrape.com/' }),
			).rejects.toThrow('not base64 image data');
			jest.restoreAllMocks();
		}
	});

	it('takes URL-safe base64', async () => {
		const urlSafe = PNG.replace(/\+/g, '-')
			.replace(/\//g, '_')
			.replace(/=+$/, '');
		respond(json(200, [{ content: urlSafe, status: 200 }]));
		const [page] = await api.screenshots.capture({
			url: 'https://books.toscrape.com/',
		});
		expect(page?.file).toMatchObject({
			contentType: 'image/png',
			byteLength: 70,
		});
	});

	describe('with a host file sink', () => {
		const sink = jest.fn(() => 'held_1');
		beforeEach(() => {
			sink.mockClear();
			setFileSink(() => sink, { everyFile: true });
		});
		afterEach(() => setFileSink(() => undefined));

		it('offers a valid answer to the sink', async () => {
			respond(json(200, [{ content: PNG, status: 200 }]));
			const [page] = await api.screenshots.capture({
				url: 'https://books.toscrape.com/',
			});
			expect(page?.file?.fileId).toBe('held_1');
			expect(sink).toHaveBeenCalledTimes(1);
		});

		it('sends nothing to the sink when a later page is invalid', async () => {
			respond(
				json(200, [
					{ content: PNG, status: 200 },
					{ content: PNG, status: 'not a status' },
				]),
			);
			await expect(
				api.screenshots.capture({ url: 'https://books.toscrape.com/' }),
			).rejects.toThrow();
			expect(sink).not.toHaveBeenCalled();
		});

		it('rejects an entry that is a list, sending nothing to the sink', async () => {
			respond(json(200, [{ content: PNG, status: 200 }, []]));
			await expect(
				api.screenshots.capture({ url: 'https://books.toscrape.com/' }),
			).rejects.toThrow();
			expect(sink).not.toHaveBeenCalled();
		});
	});
});

// The routes no other test calls: each sends its docs example to its own path.
describe('ai.* and unlimited.* routes', () => {
	const PAGE = {
		content: null,
		error: null,
		status: 200,
		url: 'https://books.toscrape.com/',
		metadata: { extracted_data: { title: 'All products' } },
	};
	it.each([
		[
			'ai.browse',
			'/ai/browser',
			{
				url: 'https://books.toscrape.com/',
				prompt: 'Open the Poetry category and read the first three book titles',
			},
		],
		[
			'ai.collectLinks',
			'/ai/links',
			{
				url: 'https://books.toscrape.com/',
				limit: 1,
				prompt: 'Only links to book category pages',
			},
		],
		[
			'ai.crawl',
			'/ai/crawl',
			{
				url: 'https://books.toscrape.com/',
				limit: 2,
				prompt: 'List each book title and price',
			},
		],
		[
			'ai.scrape',
			'/ai/scrape',
			{ url: 'https://books.toscrape.com/', prompt: 'Get the page title' },
		],
		[
			'unlimited.collectLinks',
			'/unlimited/links',
			{ url: 'https://books.toscrape.com/', limit: 1 },
		],
		[
			'unlimited.crawl',
			'/unlimited/crawl',
			{
				url: 'https://books.toscrape.com/',
				limit: 2,
				return_format: 'markdown',
			},
		],
	] as const)(
		'%s posts to %s and returns the pages',
		async (id, path, input) => {
			const seen = respond(json(200, [PAGE]));
			const [group, name] = id.split('.') as [string, string];
			// `unknown` because the nested API is indexed by operation id here.
			const call = (
				api as unknown as Record<
					string,
					Record<string, (input: unknown) => Promise<unknown>>
				>
			)[group]?.[name];
			await expect(call?.(input)).resolves.toEqual([PAGE]);
			const sent = only(seen);
			expect([sent.method, sent.url]).toEqual([
				'POST',
				`https://api.spider.cloud${path}`,
			]);
			expect(sent.headers.get('authorization')).toBe(`Bearer ${KEY}`);
			expect(JSON.parse(String(sent.body))).toEqual(input);
		},
	);
});

describe('browser actions and page scripts', () => {
	it('are refused on a read, since a Click or Fill can submit a form', async () => {
		const seen = respond(json(200, []));
		for (const field of ['automation_scripts', 'execution_scripts']) {
			await expect(
				api.web.scrape({
					url: 'https://books.toscrape.com/',
					request: 'browser',
					[field]: { '/': [{ Click: 'button[type=submit]' }] },
				} as Parameters<typeof api.web.scrape>[0]),
			).rejects.toThrow(/Invalid input for spider web.scrape/);
		}
		expect(seen).toHaveLength(0);
	});

	it('go out on ai.browse, which is destructive', async () => {
		const seen = respond(json(200, []));
		const automation = { '/': [{ Click: 'a[href*=poetry]' }] };
		await api.ai.browse({
			url: 'https://books.toscrape.com/',
			prompt: 'Read the first book title',
			automation_scripts: automation,
		});
		expect(JSON.parse(String(only(seen).body))).toMatchObject({
			automation_scripts: automation,
		});
	});
});

describe('target-site credentials in errors', () => {
	it('scrubs the token after Bearer and each cookie in a Cookie header', async () => {
		respond(
			json(400, {
				error:
					'token tok_live_9f8e7d6c5b4a rejected; session s3cr3t-cookie2 expired; user alice:pa55word',
			}),
		);
		const error = await rejection(
			api.web.scrape({
				url: 'https://books.toscrape.com/',
				headers: {
					Authorization: 'Bearer tok_live_9f8e7d6c5b4a',
					cookie: 'session=s3cr3t-cookie2; theme=dark',
					'Proxy-Authorization': `Basic ${Buffer.from('alice:pa55word').toString('base64')}`,
				},
			}),
		);
		expect(error).toBeInstanceOf(ApiError);
		const shown = `${error.message} ${JSON.stringify(error)}`;
		for (const secret of [
			'tok_live_9f8e7d6c5b4a',
			's3cr3t-cookie2',
			'pa55word',
			'alice',
		]) {
			expect(shown).not.toContain(secret);
		}
		expect(error.message).toContain('rejected');
	});
});

describe('error scrubbing edges', () => {
	it('scrubs the exact coordinates sent to web.search from an error', async () => {
		respond(
			json(400, { error: 'no results near 40.712776,-74.005974 for coffee' }),
		);
		const error = await rejection(
			api.web.search({
				search: 'coffee',
				latitude: 40.712776,
				longitude: -74.005974,
			}),
		);
		expect(error).toBeInstanceOf(ApiError);
		const shown = `${error.message} ${JSON.stringify(error)}`;
		expect(shown).not.toContain('40.712776');
		expect(shown).not.toContain('74.005974');
		expect(error.message).toContain('no results near');
	});

	it('scrubs sent coordinates echoed as JSON numbers, keeping other numbers', async () => {
		respond(
			json(400, {
				error: 'no results',
				latitude: 40.712776,
				longitude: -74.005974,
				count: 0,
			}),
		);
		const error = (await rejection(
			api.web.search({
				search: 'coffee',
				latitude: 40.712776,
				longitude: -74.005974,
			}),
		)) as ApiError;
		expect(error.body).toEqual({
			error: 'no results',
			latitude: '[REDACTED]',
			longitude: '[REDACTED]',
			count: 0,
		});
	});

	it('gives a renamed key a name the error body does not already use', () => {
		const error = withoutRequestData(
			new ApiError(
				{ method: 'POST', url: '/scrape' },
				{
					url: 'https://api.spider.cloud/scrape',
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: {
						'[REDACTED]#0': 'a field Spider named so',
						'carol@example.test': 'unknown address',
					},
				},
				'Bad Request',
			),
			KEY,
			undefined,
			['carol@example.test'],
		);
		expect(error.body).toEqual({
			'[REDACTED]#0': 'a field Spider named so',
			'[REDACTED]#1': 'unknown address',
		});
	});

	it('takes a Cookie header with 300,000 pairs without overflowing push()', async () => {
		respond(json(400, { error: 'too many cookies' }));
		const cookie = Array.from(
			{ length: 300_000 },
			(_, index) => `c${index}=v${index}`,
		).join('; ');
		const error = await rejection(
			api.web.scrape({
				url: 'https://books.toscrape.com/',
				headers: { Cookie: cookie },
			}),
		);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(400);
	});
});

describe('customerMapKeys', () => {
	const schema = {
		type: 'object',
		properties: {
			metadata: { type: 'object', additionalProperties: { type: 'object' } },
		},
	};

	it('collects a key nested deeper than ten levels', () => {
		// `unknown` because each level is a plain object built here.
		let nested: Record<string, unknown> = { 'carol@example.test': 'x' };
		for (let level = 0; level < 15; level++)
			nested = { [`level${level}`]: nested };
		expect(customerMapKeys(schema, { metadata: nested })).toContain(
			'carol@example.test',
		);
	});

	it('ends on a value with a cycle', () => {
		// `unknown` because the cycle is built by hand.
		const loop: Record<string, unknown> = {};
		loop.again = loop;
		expect(customerMapKeys(schema, { metadata: { first: loop } })).toEqual([
			'first',
			'again',
		]);
	});

	it("stops one key past the client's 2,000-string limit", () => {
		const wide = Object.fromEntries(
			Array.from({ length: 2_500 }, (_, index) => [`key${index}`, {}]),
		);
		expect(customerMapKeys(schema, { metadata: wide })).toHaveLength(2_001);
	});
});
