// Hand-written wire tests: literal URLs, headers and bodies, with response
// bodies recorded from SE Ranking's live Data API on 2026-12-08 (trimmed).
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { seranking } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const KEY = '7d3f9a52-1c4b-4e8a-9b6d-2f0e5c8a1b37';
const api = createCorsair({ plugins: [seranking({ key: KEY })] }).seranking.api;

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
		headers: { 'Content-Type': 'application/json' },
	});
}

/** The one request a test made. */
function only(seen: Seen[]): Seen {
	expect(seen).toHaveLength(1);
	const [call] = seen;
	if (!call) throw new Error('no request was sent');
	return call;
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

const BASE = 'https://api.seranking.com';

describe('account.getSubscription', () => {
	it('sends the key as `Authorization: Token <key>`; the live answer spells expiraton_date', async () => {
		const body = {
			subscription_info: {
				status: 'active',
				start_date: '2026-12-08 22:55:51',
				expiraton_date: '2026-12-22 22:55:51',
				units_limit: 100000,
				units_left: 100000,
			},
		};
		const seen = respond(json(200, body));
		await expect(api.account.getSubscription({})).resolves.toEqual(body);
		const call = only(seen);
		expect(call.url).toBe(`${BASE}/v1/account/subscription`);
		expect(call.method).toBe('GET');
		expect(call.headers.get('authorization')).toBe(`Token ${KEY}`);
		expect(call.body).toBeUndefined();
	});

	it('refuses a balance that is not a number', async () => {
		respond(
			json(200, {
				subscription_info: { status: 'active', units_left: {} },
			}),
		);
		await expect(api.account.getSubscription({})).rejects.toThrow();
	});

	it('refuses a key a header cannot carry, without sending or showing it', async () => {
		const badKey = `${KEY}\nX-Other: 1`;
		const bad = createCorsair({ plugins: [seranking({ key: badKey })] })
			.seranking.api;
		const seen = respond(json(200, {}));
		const error = await rejection(bad.account.getSubscription({}));
		expect(error.message).toContain('SE Ranking api_key has a space');
		expect(error.message).not.toContain(KEY);
		expect(seen).toHaveLength(0);
	});
});

describe('backlinks', () => {
	it('passes the next cursor of one page to the next call', async () => {
		const seen = respond(json(200, { backlinks: [], next: 'c2Vjb25k' }));
		const page = await api.backlinks.listAll({
			target: 'books.toscrape.com',
			limit: 5,
		});
		if (typeof page.next !== 'string') throw new Error('no cursor');
		await api.backlinks.listAll({
			target: 'books.toscrape.com',
			next: page.next,
		});
		expect(new URL(seen[1]?.url ?? '').searchParams.get('next')).toBe(
			'c2Vjb25k',
		);
	});

	it('sends a list of targets as repeated target= (the docs batching form)', async () => {
		const body = {
			metrics: [
				{ target: 'books.toscrape.com', backlinks: 3625 },
				{ target: 'quotes.toscrape.com', backlinks: 3953 },
			],
		};
		const seen = respond(json(200, body));
		await expect(
			api.backlinks.count({
				target: ['books.toscrape.com', 'quotes.toscrape.com'],
				mode: 'host',
			}),
		).resolves.toEqual(body);
		expect(only(seen).url).toBe(
			`${BASE}/v1/backlinks/count?target=books.toscrape.com&target=quotes.toscrape.com&mode=host`,
		);
	});

	it('takes one target as a string, URL-encoded', async () => {
		const body = {
			metrics: [
				{
					target:
						'https://books.toscrape.com/catalogue/category/books/poetry_23/index.html',
					refdomains: 0,
				},
			],
		};
		const seen = respond(json(200, body));
		await api.backlinks.countReferringDomains({
			target:
				'https://books.toscrape.com/catalogue/category/books/poetry_23/index.html',
			mode: 'url',
		});
		expect(only(seen).url).toBe(
			`${BASE}/v1/backlinks/refdomains/count?target=https%3A%2F%2Fbooks.toscrape.com%2Fcatalogue%2Fcategory%2Fbooks%2Fpoetry_23%2Findex.html&mode=url`,
		);
	});

	// Live 2026-12-08: `limt=5` was ignored and the call returned (and charged)
	// 100 backlinks, so an unknown key is refused before any call.
	it('refuses an unknown input key with no call', async () => {
		const seen = respond(json(200, { backlinks: [] }));
		await expect(
			api.backlinks.list({
				target: 'books.toscrape.com',
				// @ts-expect-error a typo of limit
				limt: 5,
			}),
		).rejects.toThrow();
		expect(seen).toHaveLength(0);
	});

	it('queues an export and reads its status by task_id', async () => {
		const seen = respond(
			json(200, { task_id: '1_1887303', task_status: 'queued_for_processing' }),
		);
		await expect(
			api.backlinks.export({
				target:
					'https://books.toscrape.com/catalogue/category/books/poetry_23/index.html',
				mode: 'url',
			}),
		).resolves.toEqual({
			task_id: '1_1887303',
			task_status: 'queued_for_processing',
		});
		expect(only(seen).url).toMatch(
			/^https:\/\/api\.seranking\.com\/v1\/backlinks\/export\?target=/,
		);
		jest.restoreAllMocks();
		const next = respond(
			json(200, { task_status: 'processing', task_id: '1_1887303' }),
		);
		await api.backlinks.getExportStatus({ task_id: '1_1887303' });
		expect(only(next).url).toBe(
			`${BASE}/v1/backlinks/export/status?task_id=1_1887303`,
		);
	});
});

describe('keywords', () => {
	it('sends filters as filter[name][from]= and filter[name]=', async () => {
		const seen = respond(json(200, { total: 0, keywords: [] }));
		await expect(
			api.keywords.listSimilar({
				source: 'us',
				keyword: 'rank tracker',
				limit: 2,
				filter: { volume: { from: 1000 }, intents: 'C' },
			}),
		).resolves.toEqual({ total: 0, keywords: [] });
		expect(only(seen).url).toBe(
			`${BASE}/v1/keywords/similar?source=us&keyword=rank%20tracker&limit=2&filter%5Bvolume%5D%5Bfrom%5D=1000&filter%5Bintents%5D=C`,
		);
	});

	it('sends source in the query and the keywords as a JSON body', async () => {
		const body = [
			{
				is_data_found: true,
				keyword: 'seo platform',
				volume: 170,
				cpc: 7.41,
				competition: 0.09,
				difficulty: 30,
				intents: ['C', 'I'],
				history_trend: { '2026-10-01': 140, '2026-11-01': 170 },
			},
		];
		const seen = respond(json(200, body));
		await expect(
			api.keywords.getMetrics({ source: 'us', keywords: ['seo platform'] }),
		).resolves.toEqual(body);
		const call = only(seen);
		expect(call.url).toBe(`${BASE}/v1/keywords/export?source=us`);
		expect(call.method).toBe('POST');
		expect(call.headers.get('content-type')).toBe('application/json');
		expect(JSON.parse(String(call.body))).toEqual({
			keywords: ['seo platform'],
		});
	});
});

describe('domain', () => {
	it('refuses both selectors, or a year without a month, with no call', async () => {
		const seen = respond(json(200, []));
		const calls = [
			api.domain.listKeywords({
				source: 'us',
				domain: 'seranking.com',
				url: 'https://seranking.com/api.html',
			}),
			api.domain.listKeywords({
				source: 'us',
				domain: 'seranking.com',
				year: 2025,
			}),
			api.domain.compareKeywords({
				source: 'us',
				domain: 'seranking.com',
				url: 'https://seranking.com/api.html',
				compare: 'semrush.com',
			}),
			api.domain.listPaidAds({
				source: 'us',
				domain: 'booking.com',
				keyword: 'boots',
			}),
		];
		const messages = [];
		for (const call of calls) messages.push((await rejection(call)).message);
		expect(messages).toEqual([
			'Invalid input for seranking domain.listKeywords: pass exactly one of domain and url',
			'Invalid input for seranking domain.listKeywords: pass year and month together, or neither',
			'Invalid input for seranking domain.compareKeywords: pass exactly one of domain and url',
			'Invalid input for seranking domain.listPaidAds: pass exactly one of keyword and domain',
		]);
		expect(seen).toHaveLength(0);
	});

	it('sends a historical snapshot with year and month, and pos_change=diff', async () => {
		const seen = respond(json(200, []));
		await api.domain.listKeywords({
			source: 'us',
			domain: 'seranking.com',
			year: 2025,
			month: 6,
			pos_change: 'diff',
			with_subdomains: false,
		});
		const query = new URL(only(seen).url).searchParams;
		expect(query.get('year')).toBe('2025');
		expect(query.get('month')).toBe('6');
		expect(query.get('pos_change')).toBe('diff');
		expect(query.get('with_subdomains')).toBe('false');
	});

	it('needs a keyword or a domain for paid ads, refused with no call', async () => {
		const seen = respond(json(200, []));
		await expect(
			// Neither keyword nor domain: the input schema needs one of them.
			api.domain.listPaidAds({ source: 'us' }),
		).rejects.toThrow();
		expect(seen).toHaveLength(0);
	});

	it('lists the ads a domain runs (snippets came back as an empty list live)', async () => {
		const body = [
			{
				domain: 'semrush.com',
				ads_count: 2,
				keywords_count: 7036,
				traffic_sum: 1583,
				price_sum: 9925.88,
				snippets: [],
			},
		];
		const seen = respond(json(200, body));
		await expect(
			api.domain.listPaidAds({ source: 'us', domain: 'semrush.com', limit: 1 }),
		).resolves.toEqual(body);
		expect(only(seen).url).toBe(
			`${BASE}/v1/domain/ads?source=us&domain=semrush.com&limit=1`,
		);
	});
});

describe('serp', () => {
	it('queues tasks with the documented JSON body', async () => {
		const body = [
			{
				id: 342666022,
				query: 'rank tracker',
				device: 'desktop',
				location_id: null,
				google_ads_location_id: 2840,
				language_code: 'en',
				is_completed: false,
				added: '2026-12-08 20:08:15',
			},
		];
		const seen = respond(json(200, body));
		await expect(
			api.serp.addTasks({
				search_engine: 'google',
				device: 'desktop',
				language_code: 'en',
				google_ads_location_id: 2840,
				query: ['rank tracker'],
			}),
		).resolves.toEqual(body);
		const call = only(seen);
		expect(call.url).toBe(`${BASE}/v1/serp/classic/tasks`);
		expect(call.method).toBe('POST');
		expect(JSON.parse(String(call.body))).toEqual({
			search_engine: 'google',
			device: 'desktop',
			language_code: 'en',
			google_ads_location_id: 2840,
			query: ['rank tracker'],
		});
	});

	it('needs a location and refuses pingback_url, with no call', async () => {
		const seen = respond(json(200, []));
		await expect(
			// No location_id or google_ads_location_id: the input schema needs one.
			api.serp.addTasks({
				search_engine: 'google',
				device: 'desktop',
				language_code: 'en',
				query: ['rank tracker'],
			}),
		).rejects.toThrow();
		await expect(
			api.serp.addTasks({
				search_engine: 'google',
				device: 'desktop',
				language_code: 'en',
				location_id: 1,
				query: ['rank tracker'],
				// @ts-expect-error left out: SE Ranking would call any URL
				pingback_url: 'https://hooks.example.org/serp',
			}),
		).rejects.toThrow();
		expect(seen).toHaveLength(0);
	});

	it('lists tasks on GET /v1/serp/classic/tasks with no query; results send task_id', async () => {
		const seen = respond(json(200, []));
		await api.serp.listTasks({});
		expect(only(seen).url).toBe(`${BASE}/v1/serp/classic/tasks`);
		jest.restoreAllMocks();
		const next = respond(json(200, { status: 'processing' }));
		await expect(api.serp.getResults({ task_id: 342666022 })).resolves.toEqual({
			status: 'processing',
		});
		expect(only(next).url).toBe(
			`${BASE}/v1/serp/classic/tasks?task_id=342666022`,
		);
	});

	it('returns the HTML dump as a ZIP file output', async () => {
		respond(
			new Response(new Uint8Array([80, 75, 3, 4, 20, 0, 0, 0]), {
				headers: { 'Content-Type': 'application/zip' },
			}),
		);
		const answer = await api.serp.getHtml({ task_id: 342666022 });
		expect(answer).toMatchObject({
			contentType: 'application/zip',
			byteLength: 8,
		});
	});

	it('refuses a JSON status or an empty body in place of the ZIP', async () => {
		respond(json(200, { status: 'processing' }));
		const status = await rejection(api.serp.getHtml({ task_id: 342666022 }));
		expect(status.message).toBe(
			'SE Ranking serp.getHtml answered without a ZIP archive; check the task with serp.getResults',
		);
		jest.restoreAllMocks();
		respond(
			new Response(new Uint8Array(0), {
				headers: { 'Content-Type': 'application/zip' },
			}),
		);
		await expect(api.serp.getHtml({ task_id: 342666022 })).rejects.toThrow(
			'without a ZIP archive',
		);
	});
});

describe('aiSearch', () => {
	it('sends a text filter and refuses the retired range filters, with no call', async () => {
		const included = JSON.stringify([[{ type: 'contains', value: 'seo' }]]);
		const seen = respond(json(200, { total: 0, prompts: [] }));
		await api.aiSearch.listPromptsByTarget({
			engine: 'chatgpt',
			target: 'seranking.com',
			source: 'us',
			scope: 'base_domain',
			filter: { multi_keyword_included: included },
		});
		expect(
			new URL(only(seen).url).searchParams.get(
				'filter[multi_keyword_included]',
			),
		).toBe(included);
		jest.restoreAllMocks();
		const none = respond(json(200, { total: 0, prompts: [] }));
		await expect(
			api.aiSearch.listPromptsByBrand({
				engine: 'chatgpt',
				brand: 'SE Ranking',
				source: 'us',
				// Live (2026-12-08): 400 "Unsupported filter: filter[volume]".
				filter: { volume: { from: 100 } } as never,
			}),
		).rejects.toThrow(
			'Invalid input for seranking aiSearch.listPromptsByBrand',
		);
		expect(none).toHaveLength(0);
	});
});

describe('audits', () => {
	it('starts an audit with its settings as a JSON body', async () => {
		const seen = respond(json(200, { id: 594049 }));
		await expect(
			api.audits.create({
				domain: 'books.toscrape.com',
				title: 'corsair plugin test A',
				settings: { max_pages: 5, max_depth: 1, max_req: 5, send_report: 0 },
			}),
		).resolves.toEqual({ id: 594049 });
		const call = only(seen);
		expect(call.url).toBe(`${BASE}/v1/site-audit/audits/standard`);
		expect(call.method).toBe('POST');
		expect(JSON.parse(String(call.body))).toEqual({
			domain: 'books.toscrape.com',
			title: 'corsair plugin test A',
			settings: { max_pages: 5, max_depth: 1, max_req: 5, send_report: 0 },
		});
	});

	it('refuses the HTTP-auth login and report_emails settings, with no call', async () => {
		const seen = respond(json(200, { id: 1 }));
		await expect(
			api.audits.create({
				domain: 'books.toscrape.com',
				// @ts-expect-error left out: credentials for the audited site
				settings: { login: 'admin', password: 'hunter2' },
			}),
		).rejects.toThrow();
		await expect(
			api.audits.create({
				domain: 'books.toscrape.com',
				// @ts-expect-error left out: mails the report to any address
				settings: { report_emails: 'someone@example.org' },
			}),
		).rejects.toThrow();
		expect(seen).toHaveLength(0);
	});

	it('renames with audit_id in the query and the title in the body; the live answer is []', async () => {
		const seen = respond(json(200, []));
		await expect(
			api.audits.updateTitle({ audit_id: 594049, title: 'weekly check' }),
		).resolves.toEqual([]);
		const call = only(seen);
		expect(call.url).toBe(`${BASE}/v1/site-audit/audits?audit_id=594049`);
		expect(call.method).toBe('PATCH');
		expect(JSON.parse(String(call.body))).toEqual({ title: 'weekly check' });
	});

	it("never returns the audited site's HTTP-auth password from a snapshot", async () => {
		const body = {
			audit_time: '2026-12-08 20:08:13',
			settings: { login: 'staging', password: 'site-pass-8812', max_pages: 5 },
			totals: { total_passed: 110 },
		};
		const seen = respond(json(200, body));
		const snapshot = await api.audits.getHistory({
			audit_id: 594049,
			date: '2026-12-08',
		});
		expect(only(seen).url).toBe(
			`${BASE}/v1/site-audit/audits/history?audit_id=594049&date=2026-12-08`,
		);
		expect(JSON.stringify(snapshot)).not.toContain('site-pass-8812');
		expect(snapshot).toMatchObject({
			settings: { login: 'staging', password: '[REDACTED]', max_pages: 5 },
		});
	});

	it('deletes with DELETE and audit_id', async () => {
		const seen = respond(json(200, []));
		await api.audits.delete({ audit_id: 594061 });
		const call = only(seen);
		expect(call.url).toBe(`${BASE}/v1/site-audit/audits?audit_id=594061`);
		expect(call.method).toBe('DELETE');
		expect(call.body).toBeUndefined();
	});
});

describe('errors', () => {
	it("keeps SE Ranking's error_description on a 401 and never shows the key", async () => {
		respond(
			json(401, {
				error_description:
					'Authentication failed. Please ensure you have a valid, enabled API key. To get an API key, please contact us at api@seranking.com.',
			}),
		);
		const error = await rejection(api.account.getSubscription({}));
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(401);
		expect(error.message).toContain('SE Ranking 401: Authentication failed.');
		expect(
			`${error.message} ${JSON.stringify((error as ApiError).body)}`,
		).not.toContain(KEY);
	});

	it('keeps a 400 message and scrubs the values sent', async () => {
		respond(json(400, { message: 'Location not found for rank tracker' }));
		const error = await rejection(
			api.serp.addTasks({
				search_engine: 'google',
				device: 'desktop',
				language_code: 'en',
				location_id: 1,
				query: ['rank tracker'],
			}),
		);
		expect((error as ApiError).status).toBe(400);
		expect(error.message).toContain('SE Ranking 400: Location not found');
		expect(error.message).not.toContain('rank tracker');
	});

	it('withholds the error text when the request sent too many values to check', async () => {
		respond(json(400, { message: 'Bad keyword k17 and k2499' }));
		const keywords = Array.from({ length: 2_500 }, (_, i) => `k${i}`);
		const error = await rejection(
			api.keywords.getMetrics({ source: 'us', keywords }),
		);
		expect((error as ApiError).status).toBe(400);
		expect(error.message).toBe(
			'SE Ranking 400: error details withheld (the request sent more values than an error is checked against)',
		);
		expect(JSON.stringify((error as ApiError).body)).not.toContain('k17');
	});
});
