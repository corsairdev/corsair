// Literal wire tests for Reddit Ads (rule 1, Y13): method, URL, headers and
// body written out by hand from the v3 reference, answers from the spec's
// documented examples and error schemas (components_errors_*).
import type { ApiError } from 'corsair/http';
import { retryAfterHeaderMs } from './client';
import {
	createRedditAdsOperation,
	getRedditAdsResultSchema,
} from './endpoints';
import { redditAdsEndpointMeta } from './endpoints/catalog';
import type { RedditAdsLandedWrite } from './endpoints/operation-types';
import type { RedditAdsContext } from './index';
import { redditads } from './index';
import { redditAdsReportDownload } from './sanitize';
import { REDDIT_ADS_DEFAULT_USER_AGENT } from './target';

const TOKEN = 'mock-reddit-ads-token';

function context(userAgent?: string): RedditAdsContext {
	return {
		key: TOKEN,
		options: userAgent ? { userAgent } : {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as RedditAdsContext;
}

type Sent = { url: string; init: RequestInit };

/** Queues answers on top of jest-setup.ts's reject-by-default fetch; returns what was sent. */
function reply(
	...answers: {
		status?: number;
		body?: unknown;
		headers?: Record<string, string>;
	}[]
): Sent[] {
	const sent: Sent[] = [];
	const spy = jest.mocked(globalThis.fetch);
	for (const answer of answers) {
		spy.mockImplementationOnce(async (input, init) => {
			sent.push({ url: String(input), init: init ?? {} });
			const status = answer.status ?? 200;
			return new Response(
				answer.body === undefined ? null : JSON.stringify(answer.body),
				{
					status,
					headers: { 'content-type': 'application/json', ...answer.headers },
				},
			);
		});
	}
	return sent;
}

/** A write's documented answer; fails when it came back as the landed-write fallback (Y90). */
function documented<T>(result: T | RedditAdsLandedWrite): T {
	if (
		typeof result === 'object' &&
		result !== null &&
		('schemaMismatch' in result || ('success' in result && 'status' in result))
	) {
		throw new Error(
			`expected the documented answer, got ${JSON.stringify(result)}`,
		);
	}
	return result as T;
}

function header(sent: Sent, name: string): string | undefined {
	return (sent.init.headers as Record<string, string>)[name];
}

describe('wire', () => {
	it('lists campaigns with the token, user agent and paging names on the wire', async () => {
		const sent = reply({
			body: {
				data: [
					{
						id: '579922433862993631',
						name: 'Spring sale',
						configured_status: 'ACTIVE',
					},
				],
				pagination: {
					next_url:
						'https://ads-api.reddit.com/api/v3/ad_accounts/a2_abcdefg/campaigns?page.size=2&page.token=nextToken',
					previous_url: null,
				},
			},
		});
		const result = await createRedditAdsOperation('campaigns.list')(context(), {
			ad_account_id: 'a2_abcdefg',
			page_size: 2,
			id: ['2179967543', '2172797281'],
		});
		expect(sent).toHaveLength(1);
		expect(sent[0]?.init.method).toBe('GET');
		expect(sent[0]?.url).toBe(
			'https://ads-api.reddit.com/api/v3/ad_accounts/a2_abcdefg/campaigns?id=2179967543%2C2172797281&page.size=2',
		);
		expect(header(sent[0] as Sent, 'Authorization')).toBe(`Bearer ${TOKEN}`);
		expect(header(sent[0] as Sent, 'User-Agent')).toBe(
			REDDIT_ADS_DEFAULT_USER_AGENT,
		);
		expect(result.data?.[0]?.id).toBe('579922433862993631');
		expect(result.next_page_token).toBe('nextToken');
	});

	it('follows the next page with page.token', async () => {
		const sent = reply({
			body: { data: [], pagination: { next_url: null, previous_url: null } },
		});
		const result = await createRedditAdsOperation('campaigns.list')(context(), {
			ad_account_id: 'a2_abcdefg',
			page_token: 'nextToken',
		});
		expect(sent[0]?.url).toBe(
			'https://ads-api.reddit.com/api/v3/ad_accounts/a2_abcdefg/campaigns?page.token=nextToken',
		);
		expect(result.next_page_token).toBeNull();
	});

	it('never turns a next_url on another host into a token', async () => {
		reply({
			body: {
				data: [],
				pagination: { next_url: 'https://evil.test/api/v3?page.token=stolen' },
			},
		});
		const result = await createRedditAdsOperation('ads.list')(context(), {
			ad_account_id: 'a2_abcdefg',
		});
		expect(result.next_page_token).toBeNull();
	});

	it('sends the userAgent option', async () => {
		const sent = reply({
			body: { data: { id: 't2_123456', username: 'reddit_ads_user' } },
		});
		await createRedditAdsOperation('me.get')(
			context('server:com.example.ads:v1.2.3 (by /u/example_user)'),
			{},
		);
		expect(sent[0]?.url).toBe('https://ads-api.reddit.com/api/v3/me');
		expect(header(sent[0] as Sent, 'User-Agent')).toBe(
			'server:com.example.ads:v1.2.3 (by /u/example_user)',
		);
	});

	it('creates a campaign with the documented { data } body', async () => {
		const sent = reply({
			status: 201,
			body: {
				data: {
					id: '579922433862993631',
					name: 'Spring sale',
					configured_status: 'PAUSED',
				},
			},
		});
		const result = await createRedditAdsOperation('campaigns.create')(
			context(),
			{
				ad_account_id: 'a2_abcdefg',
				data: {
					name: 'Spring sale',
					objective: 'IMPRESSIONS',
					configured_status: 'PAUSED',
					funding_instrument_id: '123',
					special_ad_categories: ['NONE'],
				},
			},
		);
		expect(sent[0]?.init.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			'https://ads-api.reddit.com/api/v3/ad_accounts/a2_abcdefg/campaigns',
		);
		expect(header(sent[0] as Sent, 'Content-Type')).toBe('application/json');
		expect(JSON.parse(String(sent[0]?.init.body))).toEqual({
			data: {
				name: 'Spring sale',
				objective: 'IMPRESSIONS',
				configured_status: 'PAUSED',
				funding_instrument_id: '123',
				special_ad_categories: ['NONE'],
			},
		});
		expect(documented(result).data?.id).toBe('579922433862993631');
	});

	it('runs a report as a POST read', async () => {
		const sent = reply({
			body: {
				data: {
					metrics: [{ campaign_id: '579922433862993631', impressions: 1200 }],
				},
				pagination: {},
			},
		});
		await createRedditAdsOperation('reports.run')(context(), {
			ad_account_id: 'a2_abcdefg',
			data: {
				breakdowns: ['CAMPAIGN_ID', 'DATE'],
				fields: ['IMPRESSIONS', 'CPC'],
				starts_at: '2023-11-20T03:00:00Z',
				ends_at: '2023-11-30T03:00:00Z',
			},
		});
		expect(sent[0]?.init.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			'https://ads-api.reddit.com/api/v3/ad_accounts/a2_abcdefg/reports',
		);
		expect(JSON.parse(String(sent[0]?.init.body)).data.fields).toEqual([
			'IMPRESSIONS',
			'CPC',
		]);
		expect(redditAdsEndpointMeta['reports.run'].riskLevel).toBe('read');
	});

	it('deletes a custom audience and answers { success: true } for the 204', async () => {
		const sent = reply({ status: 204 });
		const result = await createRedditAdsOperation('customAudiences.delete')(
			context(),
			{ audience_id: 'ca.129482487242828' },
		);
		expect(sent[0]?.init.method).toBe('DELETE');
		expect(sent[0]?.url).toBe(
			'https://ads-api.reddit.com/api/v3/custom_audiences/ca.129482487242828',
		);
		expect(sent[0]?.init.body).toBeUndefined();
		expect(result).toEqual({ success: true });
	});

	it('encodes path values per segment and refuses dot segments', async () => {
		const sent = reply({ body: { data: { id: 'a/b' } } });
		await createRedditAdsOperation('campaigns.get')(context(), {
			campaign_id: 'a/b?c',
		});
		expect(sent[0]?.url).toBe(
			'https://ads-api.reddit.com/api/v3/campaigns/a%2Fb%3Fc',
		);
		await expect(
			createRedditAdsOperation('campaigns.get')(context(), {
				campaign_id: '..',
			}),
		).rejects.toThrow('Invalid Reddit Ads path value');
	});
});

describe('secrets in answers', () => {
	it('drops the product feed password and masks credentials in its URL, on reads and writes', async () => {
		const feed = {
			id: '00000000-0000-0000-0000-000000000000',
			name: 'Primary feed',
			url: 'https://admin:hunter2@feeds.example.org/catalog.csv?token=abc123&format=csv',
			username: 'admin',
			password: '123456',
			mode: 'REPLACE',
		};
		reply(
			{ body: { data: feed } },
			{ body: { data: [feed] } },
			{ body: { data: feed } },
		);
		const got = await createRedditAdsOperation('productFeeds.get')(context(), {
			feed_id: '00000000-0000-0000-0000-000000000000',
		});
		const listed = await createRedditAdsOperation('productFeeds.list')(
			context(),
			{
				catalog_id: '00000000-0000-0000-0000-000000000000',
			},
		);
		const updated = await createRedditAdsOperation('productFeeds.update')(
			context(),
			{
				feed_id: '00000000-0000-0000-0000-000000000000',
				data: { password: 'new-secret' },
			},
		);
		for (const answer of [
			got.data,
			listed.data?.[0],
			documented(updated).data,
		]) {
			expect(answer).not.toHaveProperty('password');
			expect(answer?.url).toBe(
				'https://***:***@feeds.example.org/catalog.csv?token=***&format=csv',
			);
			expect(answer?.username).toBe('admin');
		}
	});
});

describe('errors', () => {
	it('keeps the documented 400 message, each field and the code', async () => {
		reply({
			status: 400,
			body: {
				error: {
					code: 400,
					message: 'Bad request.',
					fields: [{ field: 'configured_status', message: 'Invalid value.' }],
				},
			},
		});
		const error = (await createRedditAdsOperation('campaigns.update')(
			context(),
			{
				campaign_id: '579922433862993631',
				data: { configured_status: 'ACTIVE' },
			},
		).catch((caught) => caught)) as ApiError;
		expect(error.status).toBe(400);
		expect(error.message).toBe(
			'Reddit Ads 400: Bad request. configured_status: Invalid value. (400)',
		);
	});

	it('keeps the documented 401 reason and never echoes the token', async () => {
		reply({
			status: 401,
			body: { error: { message: 'Bad bearer token provided.', code: 401 } },
		});
		const error = (await createRedditAdsOperation('me.get')(
			context(),
			{},
		).catch((caught) => caught)) as ApiError;
		expect(error.status).toBe(401);
		expect(error.message).toBe(
			'Reddit Ads 401: Bad bearer token provided. (401)',
		);
		expect(JSON.stringify(error)).not.toContain(TOKEN);
	});

	it('keeps the 403 scope reason', async () => {
		reply({
			status: 403,
			body: {
				error: {
					message: 'Access not granted for listing profiles.',
					code: 403,
				},
			},
		});
		await expect(
			createRedditAdsOperation('profiles.listByBusiness')(context(), {
				business_id: '1e200a0b-4e98-32cc-dd47-3006e4c85bb2',
			}),
		).rejects.toThrow(
			'Reddit Ads 403: Access not granted for listing profiles. (403)',
		);
	});

	it('scrubs a free-text value the vendor quotes back but keeps the enum it names', async () => {
		reply({
			status: 400,
			body: {
				error: {
					code: 400,
					message:
						'Campaign name "Acme secret launch" is taken; objective IMPRESSIONS needs a funding instrument.',
				},
			},
		});
		const error = (await createRedditAdsOperation('campaigns.create')(
			context(),
			{
				ad_account_id: 'a2_abcdefg',
				data: {
					name: 'Acme secret launch',
					objective: 'IMPRESSIONS',
					configured_status: 'PAUSED',
				},
			},
		).catch((caught) => caught)) as ApiError;
		expect(error.message).toContain('[REDACTED]');
		expect(error.message).not.toContain('Acme secret launch');
		expect(error.message).toContain(
			'objective IMPRESSIONS needs a funding instrument',
		);
	});
});

describe('rate limits', () => {
	it('retries a 429 after the spent policy resets (RateLimit t=1)', async () => {
		const sent = reply(
			{
				status: 429,
				body: { error: { code: 429, message: 'Too Many Requests' } },
				headers: {
					RateLimit: '"ads-campaign-management-read";r=0;t=1',
					'RateLimit-Policy': '"ads-campaign-management-read";q=400;w=60',
				},
			},
			{ body: { data: { id: 'a2_abcdefg', name: 'Main account' } } },
		);
		const result = await createRedditAdsOperation('adAccounts.get')(context(), {
			ad_account_id: 'a2_abcdefg',
		});
		expect(sent).toHaveLength(2);
		expect(result.data?.id).toBe('a2_abcdefg');
	});

	it('hands back a 429 at once when the reset is past a minute (900 s window)', async () => {
		const sent = reply({
			status: 429,
			body: { error: { code: 429, message: 'Too Many Requests' } },
			headers: {
				RateLimit:
					'"ads-custom-audience-ingestion";r=0;t=840,"ads-custom-audience-ingestion-burst";r=12;t=30',
			},
		});
		const error = (await createRedditAdsOperation(
			'customAudiences.updateUsers',
		)(context(), {
			audience_id: 'ca.129482487242828',
			data: {
				action_type: 'ADD',
				column_order: ['EMAIL_SHA256'],
				user_data: [
					['dd3a0d6c3b3b4e0b7c0c0f8b5c3e7c4b2c1e7b2b6f8d2f6a3c5e1d9b8a7c6d5e'],
				],
			},
		}).catch((caught) => caught)) as ApiError;
		expect(sent).toHaveLength(1);
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(840_000);
		expect(error.message).toBe('Reddit Ads 429: Too Many Requests (429)');
	});
});

describe('inputs', () => {
	it('says which field is wrong and what it takes (Y47)', async () => {
		await expect(
			createRedditAdsOperation('campaigns.list')(context(), {
				ad_account_id: 'a2_abcdefg',
				page_size: 5000,
			}),
		).rejects.toThrow(/page_size: Too big: expected number to be <=\d+/);
		await expect(
			createRedditAdsOperation('campaigns.list')(context(), {
				ad_account_id: 'a2_abcdefg',
				pageSize: 5,
			} as never),
		).rejects.toThrow(
			/unknown field pageSize; this operation takes ad_account_id, .*page_size/,
		);
	});

	it('refuses one unknown key on an otherwise valid body, naming it (Y36)', async () => {
		const valid = {
			name: 'Spring sale',
			configured_status: 'PAUSED',
			objective: 'IMPRESSIONS',
		};
		const sent = reply({ body: { data: { id: '2179967543', ...valid } } });
		await createRedditAdsOperation('campaigns.create')(context(), {
			ad_account_id: 'a2_abcdefg',
			data: valid,
		} as never);
		expect(sent).toHaveLength(1);
		await expect(
			createRedditAdsOperation('campaigns.create')(context(), {
				ad_account_id: 'a2_abcdefg',
				data: { ...valid, objectve: 'IMPRESSIONS' },
			} as never),
		).rejects.toThrow(
			/^Invalid input for redditads campaigns\.create: data: unknown field objectve; this object takes name, configured_status, objective, /,
		);
	});

	it('refuses an empty ad group and names what it needs (Y95)', async () => {
		const error = (await createRedditAdsOperation('adGroups.create')(
			context(),
			{
				ad_account_id: 'a2_abcdefg',
				data: {},
			} as never,
		).catch((caught) => caught)) as Error;
		for (const field of ['bid_strategy', 'bid_type', 'campaign_id', 'name']) {
			expect(error.message).toContain(`data.${field}: `);
		}
	});

	it('refuses a typo in an ad group and names it (Y95)', async () => {
		await expect(
			createRedditAdsOperation('adGroups.create')(context(), {
				ad_account_id: 'a2_abcdefg',
				data: {
					campaign_id: '2179967543',
					name: 'Spring sale US',
					bid_strategy: 'MAXIMIZE_VOLUME',
					bid_type: 'CPC',
					goal_valeu: 5000000,
				},
			} as never),
		).rejects.toThrow('data: unknown field goal_valeu; this object takes ');
	});

	it('refuses a read-only field on an update (Y95)', async () => {
		await expect(
			createRedditAdsOperation('adAccounts.update')(context(), {
				ad_account_id: 'a2_abcdefg',
				data: { name: 'Main account', currency: 'EUR' },
			} as never),
		).rejects.toThrow(
			/^Invalid input for redditads adAccounts\.update: data: unknown field currency; this object takes (?!.*currency)/,
		);
	});

	it('says which field of a union body is wrong (Y47)', async () => {
		const base = {
			name: 'Spring sale',
			configured_status: 'PAUSED',
			objective: 'IMPRESSIONS',
		};
		const refused = async (data: Record<string, string>) =>
			(
				(await createRedditAdsOperation('campaigns.create')(context(), {
					ad_account_id: 'a2_abcdefg',
					data,
				} as never).catch((caught) => caught)) as Error
			).message;
		const { configured_status: _status, ...missing } = base;
		expect(await refused(missing)).toMatch(/data\.configured_status: /);
		expect(await refused({ ...base, configured_status: 'LIVE' })).toMatch(
			/data\.configured_status: Invalid option: expected one of .*"PAUSED"/,
		);
		expect(await refused({ ...base, goal_valeu: '5' })).toContain(
			'unknown field goal_valeu',
		);
		for (const message of [
			await refused(missing),
			await refused({ ...base, goal_valeu: '5' }),
		]) {
			expect(message).not.toContain('data: Invalid input');
		}
	});

	it('never reaches the network for an unqueued call (Y43)', async () => {
		await expect(
			createRedditAdsOperation('me.get')(context(), {}),
		).rejects.toThrow('unmocked fetch: https://ads-api.reddit.com/api/v3/me');
	});
});

describe('plugin', () => {
	it('asks for the four Ads scopes with a permanent Basic-auth grant', () => {
		const plugin = redditads();
		expect(plugin.oauthConfig?.scopes).toEqual([
			'adsread',
			'adsedit',
			'adsconversions',
			'adsdatadeletion',
		]);
		expect(plugin.oauthConfig?.tokenAuthMethod).toBe('basic');
		expect(plugin.oauthConfig?.authParams).toEqual({ duration: 'permanent' });
	});

	it('uses the key option for the default tenant only (X54)', async () => {
		const plugin = redditads({ key: 'default-tenant-token' });
		const keyBuilder = plugin.keyBuilder as (
			ctx: unknown,
			source: string,
		) => Promise<string>;
		await expect(keyBuilder({ tenantId: 'default' }, 'endpoint')).resolves.toBe(
			'default-tenant-token',
		);
		await expect(
			keyBuilder({ tenantId: 'acme' }, 'endpoint'),
		).rejects.toThrow();
	});

	it('rates spend, people data, publishing and data deletion as destructive', () => {
		const destructive = Object.entries(redditAdsEndpointMeta)
			.filter(([, meta]) => meta.riskLevel === 'destructive')
			.map(([id]) => id)
			.sort();
		expect(destructive).toEqual([
			'adAccounts.update',
			'adGroups.create',
			'adGroups.update',
			'ads.create',
			'ads.update',
			'campaigns.create',
			'campaigns.update',
			'creativeAssets.delete',
			'customAudiences.delete',
			'customAudiences.updateUsers',
			'dataDeletionJobs.create',
			'dataDeletionJobs.createForPixel',
			'pixels.sendConversionEvents',
			'productCatalogs.delete',
			'productFeeds.create',
			'productFeeds.delete',
			'productFeeds.update',
			'productSets.delete',
			'products.deleteMany',
			'structuredPostJobs.create',
		]);
	});
});

describe('retries (Y61, Y64, Y67, Y72)', () => {
	it('retries a 503 on a GET and never on a write', async () => {
		const sent = reply(
			{
				status: 503,
				body: { error: { code: 500, message: 'Internal Server Error' } },
				headers: { 'retry-after': '0' },
			},
			{ body: { data: { id: 'a2_abcdefg', name: 'Main account' } } },
		);
		await createRedditAdsOperation('adAccounts.get')(context(), {
			ad_account_id: 'a2_abcdefg',
		});
		expect(sent).toHaveLength(2);
		const once = reply({
			status: 503,
			body: { error: { code: 500, message: 'Internal Server Error' } },
			headers: { 'retry-after': '0' },
		});
		await expect(
			createRedditAdsOperation('businesses.update')(context(), {
				business_id: '1e200a0b-4e98-32cc-dd47-3006e4c85bb2',
				data: { name: 'Acme Ads' },
			}),
		).rejects.toMatchObject({ status: 503 });
		expect(once).toHaveLength(1);
	});

	it('stops once the waits would pass a minute in all', async () => {
		jest.useFakeTimers({ doNotFake: ['nextTick', 'setImmediate'] });
		try {
			const sent = reply(
				{
					status: 429,
					body: { error: { code: 429, message: 'Too Many Requests' } },
					headers: { 'retry-after': '40' },
				},
				{
					status: 429,
					body: { error: { code: 429, message: 'Too Many Requests' } },
					headers: { 'retry-after': '40' },
				},
			);
			const call = createRedditAdsOperation('adAccounts.get')(context(), {
				ad_account_id: 'a2_abcdefg',
			}).catch((caught: unknown) => caught);
			await jest.advanceTimersByTimeAsync(40_000);
			const error = (await call) as { status: number; retryAfter?: number };
			expect(sent).toHaveLength(2);
			expect(error.status).toBe(429);
			expect(error.retryAfter).toBe(40_000);
		} finally {
			jest.useRealTimers();
		}
	});

	it('reads a Unix-time Retry-After as a time, not seconds', () => {
		jest.spyOn(Date, 'now').mockReturnValue(1_796_875_000_000);
		expect(retryAfterHeaderMs('1796875030')).toBe(30_000);
		expect(retryAfterHeaderMs('30')).toBe(30_000);
	});
});

describe('catalog import report (Y32, Y54, Y55)', () => {
	const LINK =
		'https://storage.googleapis.com/reddit-catalog-reports/import-123.csv?X-Goog-Signature=abc123&X-Goog-Expires=3600';
	type Served = {
		status: number;
		headers?: Record<string, string>;
		body?: string;
	};
	const fetched: { url: string; addresses: readonly string[] }[] = [];
	let served: Map<string, Served>;
	let addresses: string[];

	beforeEach(() => {
		fetched.length = 0;
		served = new Map();
		addresses = ['142.250.72.27'];
		redditAdsReportDownload.current = {
			resolve: async () => addresses,
			transport: async (url, pinned) => {
				fetched.push({ url: url.toString(), addresses: pinned });
				const file = served.get(url.toString()) ?? { status: 404 };
				return {
					status: file.status,
					headers: file.headers ?? {},
					body: (async function* () {
						if (file.body !== undefined)
							yield new TextEncoder().encode(file.body);
					})(),
				};
			},
		};
	});

	afterEach(() => {
		redditAdsReportDownload.current = {};
	});

	function getReport() {
		return createRedditAdsOperation('catalogImports.getReport')(context(), {
			import_id: '00000000-0000-0000-0000-000000000000',
		});
	}

	it('fetches the report itself, without the Reddit token, and never returns the link', async () => {
		const sent = reply({
			body: { data: { url: LINK, expires_at: '2023-03-27T21:18:39Z' } },
		});
		served.set(LINK, {
			status: 200,
			headers: { 'content-type': 'text/csv' },
			body: 'product_id,status\n1234,ACTIVE\n',
		});
		const result = await getReport();
		expect(sent[0]?.url).toBe(
			'https://ads-api.reddit.com/api/v3/catalog_imports/00000000-0000-0000-0000-000000000000/report',
		);
		expect(fetched).toEqual([{ url: LINK, addresses: ['142.250.72.27'] }]);
		if (!('report' in result)) throw new Error('expected a report');
		expect(result.report?.text).toBe('product_id,status\n1234,ACTIVE\n');
		expect(result.report?.filename).toBe('import-123.csv');
		expect(result.data?.expires_at).toBe('2023-03-27T21:18:39Z');
		expect(JSON.stringify(result)).not.toContain('X-Goog-Signature');
		expect(redditAdsEndpointMeta['catalogImports.getReport'].riskLevel).toBe(
			'read',
		);
	});

	it('answers a skipped import (204) with its reason instead of an error', async () => {
		reply({ status: 204 });
		await expect(getReport()).resolves.toEqual({
			noData: true,
			reason:
				'The import was skipped because its feed contents did not change.',
		});
		expect(fetched).toHaveLength(0);
	});

	it('says an expired link is expired, without the link', async () => {
		reply({
			body: { data: { url: LINK, expires_at: '2023-03-27T21:18:39Z' } },
		});
		served.set(LINK, { status: 403, body: '<Error>AccessDenied</Error>' });
		const error = (await getReport().catch((caught) => caught)) as Error;
		expect(error.message).toBe(
			'The catalog import report link was refused (HTTP 403): it has expired or is no longer valid. Call catalogImports.getReport again for a new link.',
		);
	});

	it('refuses a link that redirects to a private address', async () => {
		reply({ body: { data: { url: LINK } } });
		served.set(LINK, {
			status: 302,
			headers: { location: 'https://internal.example/report.csv' },
		});
		const resolve = redditAdsReportDownload.current.resolve;
		redditAdsReportDownload.current.resolve = async (host) =>
			host === 'internal.example' ? ['10.0.0.5'] : (resolve?.(host) ?? []);
		const error = (await getReport().catch((caught) => caught)) as Error;
		expect(error.message).toBe(
			"The catalog import report link can't be fetched: The file URL points at internal.example, which resolves to a private or reserved address. Use a publicly reachable URL.",
		);
		expect(fetched).toHaveLength(1);
	});

	it('refuses a report over the 25 MiB file limit before reading it', async () => {
		reply({ body: { data: { url: LINK } } });
		served.set(LINK, {
			status: 200,
			headers: { 'content-length': String(26 * 1024 * 1024) },
			body: 'x',
		});
		await expect(getReport()).rejects.toThrow(
			"The catalog import report link can't be fetched: The file is larger than the 25 MB limit.",
		);
	});

	it('keeps a file name with a malformed escape instead of throwing', async () => {
		const odd =
			'https://storage.googleapis.com/reddit-catalog-reports/import%E0%A4%A.csv';
		reply({ body: { data: { url: odd } } });
		served.set(odd, {
			status: 200,
			headers: { 'content-type': 'text/csv' },
			body: 'a\n',
		});
		const result = await getReport();
		if (!('report' in result)) throw new Error('expected a report');
		expect(result.report?.filename).toBe('import%E0%A4%A.csv');
	});
});

describe("errors keep Reddit's reason (Y10, Y49, Y51, Y78, Y91)", () => {
	it("reads the gateway's second 401 shape (probed)", async () => {
		reply({
			status: 401,
			body: {
				success: false,
				error: {
					reason: 'UNAUTHORIZED',
					explanation:
						'This server could not verify that you are authorized to access the document you requested.',
				},
			},
		});
		const error = (await createRedditAdsOperation('me.get')(
			context(),
			{},
		).catch((caught) => caught)) as ApiError;
		expect(error.message).toBe(
			'Reddit Ads 401: This server could not verify that you are authorized to access the document you requested. (UNAUTHORIZED)',
		);
	});

	it('keeps short targeting values and plain numbers in the reason, and scrubs the ad group name', async () => {
		reply({
			status: 400,
			body: {
				error: {
					code: 400,
					message:
						'Bid too low for Spring sale US in US: the minimum is 50000, got 18.',
					fields: [{ field: 'bid_value', message: 'must be at least 50000' }],
				},
			},
		});
		const error = (await createRedditAdsOperation('adGroups.create')(
			context(),
			{
				ad_account_id: 'a2_abcdefg',
				data: {
					campaign_id: '2179967543',
					name: 'Spring sale US',
					bid_strategy: 'MANUAL_BIDDING',
					bid_type: 'CPC',
					bid_value: 18,
					configured_status: 'PAUSED',
					goal_type: 'DAILY_SPEND',
					goal_value: 5000000,
					targeting: { geolocations: ['US'] },
				},
			} as never,
		).catch((caught) => caught)) as ApiError;
		expect(error.message).toBe(
			'Reddit Ads 400: Bid too low for [REDACTED] in US: the minimum is 50000, got 18. bid_value: must be at least 50000 (400)',
		);
	});

	it('survives an empty string under a secret-named and a normal field (Y91)', async () => {
		reply({
			status: 400,
			body: { error: { code: 400, message: 'The feed url is not reachable.' } },
		});
		const error = (await createRedditAdsOperation('productFeeds.create')(
			context(),
			{
				catalog_id: '00000000-0000-0000-0000-000000000000',
				data: {
					url: 'https://feeds.example.com/products.csv',
					mode: 'REPLACE',
					password: '',
					username: '',
				},
			} as never,
		).catch((caught) => caught)) as ApiError;
		expect(error.message).toBe(
			'Reddit Ads 400: The feed url is not reachable. (400)',
		);
	});
});

describe('landed writes (Y90)', () => {
	it('reports a 2xx write whose body is not the documented shape as done', async () => {
		reply({ body: { data: 'queued' } });
		const result = await createRedditAdsOperation('campaigns.update')(
			context(),
			{
				campaign_id: '2179967543',
				data: { configured_status: 'PAUSED' },
			},
		);
		expect(result).toMatchObject({ status: 200, body: { data: 'queued' } });
		expect((result as { schemaMismatch?: string }).schemaMismatch).toMatch(
			/^data: /,
		);
	});

	it('reports a 2xx delete that answered with a body as done', async () => {
		reply({ status: 200, body: { data: { id: 'a2_abcdefg' } } });
		const result = await createRedditAdsOperation('customAudiences.delete')(
			context(),
			{
				audience_id: 'ca.129482487242828',
			},
		);
		expect(result).toEqual({
			success: true,
			status: 200,
			body: { data: { id: 'a2_abcdefg' } },
		});
	});
});

describe('review 5 CodeRabbit follow-ups', () => {
	it("never lets fetch's own error carry the token, and says a write may have landed", async () => {
		jest.mocked(globalThis.fetch).mockImplementationOnce(async () => {
			throw new TypeError(
				`Headers.append: "Bearer ${TOKEN}\r\n" is an invalid header value.`,
			);
		});
		const error = (await createRedditAdsOperation('campaigns.update')(
			context(),
			{
				campaign_id: '2179967543',
				data: { configured_status: 'PAUSED' },
			},
		).catch((caught) => caught)) as Error;
		expect(error.message).toBe(
			'Reddit Ads campaigns.update could not be sent: Headers.append: "Bearer [REDACTED]\r\n" is an invalid header value.; the write may still have reached Reddit Ads, so check before repeating it',
		);
		expect(error.cause).toBeUndefined();
	});

	it('reports a write whose 2xx body broke off as done (Y90)', async () => {
		jest.mocked(globalThis.fetch).mockImplementationOnce(
			async () =>
				new Response(
					new ReadableStream({
						start(controller) {
							controller.error(new Error('socket hang up'));
						},
					}),
					{ status: 201, headers: { 'content-type': 'application/json' } },
				),
		);
		const result = await createRedditAdsOperation('campaigns.create')(
			context(),
			{
				ad_account_id: 'a2_abcdefg',
				data: {
					name: 'Spring sale',
					configured_status: 'PAUSED',
					objective: 'IMPRESSIONS',
				},
			} as never,
		);
		expect(result).toEqual({ success: true, status: 201 });
	});

	it("keeps a union member's fixed type: AUTOMATED needs targeting, MANUAL may omit type", async () => {
		const manual = {
			campaign_id: '2179967543',
			name: 'Spring sale US',
			bid_strategy: 'MAXIMIZE_VOLUME',
			bid_type: 'CPC',
		};
		await expect(
			createRedditAdsOperation('adGroups.create')(context(), {
				ad_account_id: 'a2_abcdefg',
				data: { ...manual, type: 'AUTOMATED' },
			} as never),
		).rejects.toThrow(/data\.targeting: /);
		const sent = reply({ body: { data: { id: '142154364526', ...manual } } });
		await createRedditAdsOperation('adGroups.create')(context(), {
			ad_account_id: 'a2_abcdefg',
			data: manual,
		} as never);
		expect(sent).toHaveLength(1);
	});

	it('publishes a result schema that takes the landed-write shapes', () => {
		const output = getRedditAdsResultSchema('customAudiences.delete');
		expect(output.safeParse({ success: true }).success).toBe(true);
		expect(
			output.safeParse({ success: true, status: 200, body: { data: {} } })
				.success,
		).toBe(true);
		expect(
			getRedditAdsResultSchema('campaigns.update').safeParse({
				status: 200,
				body: 'queued',
				schemaMismatch: 'data: Invalid input',
			}).success,
		).toBe(true);
	});

	it('keeps a feed password scrubbed even when it equals an enum value', async () => {
		reply({
			status: 400,
			body: {
				error: {
					code: 400,
					message: 'Could not sign in to the feed with password REPLACE.',
				},
			},
		});
		const error = (await createRedditAdsOperation('productFeeds.create')(
			context(),
			{
				catalog_id: '00000000-0000-0000-0000-000000000000',
				data: {
					url: 'https://feeds.example.com/products.csv',
					mode: 'REPLACE',
					password: 'REPLACE',
				},
			} as never,
		).catch((caught) => caught)) as ApiError;
		expect(error.message).toBe(
			'Reddit Ads 400: Could not sign in to the feed with password [REDACTED]. (400)',
		);
	});
});

describe('review 6 kit rules (Y103, Y105)', () => {
	it('answers an empty 2xx read as no data, and an empty 2xx write as done', async () => {
		reply({ status: 200 }, { status: 200 });
		await expect(
			createRedditAdsOperation('me.get')(context(), {}),
		).resolves.toEqual({
			noData: true,
			status: 200,
		});
		await expect(
			createRedditAdsOperation('campaigns.update')(context(), {
				campaign_id: '2179967543',
				data: { configured_status: 'PAUSED' },
			}),
		).resolves.toEqual({ success: true, status: 200 });
	});

	it("keeps the spec's uuid format on a business id", async () => {
		await expect(
			createRedditAdsOperation('businesses.get')(context(), {
				business_id: 'acme',
			}),
		).rejects.toThrow(
			'business_id: Invalid UUID: expected 8-4-4-4-12 hex digits',
		);
	});
});
