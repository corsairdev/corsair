// Literal wire tests for Reddit Ads (rule 1, Y13): method, URL, headers and
// body written out by hand from the v3 reference, answers from the spec's
// documented examples and error schemas (components_errors_*).
import type { ApiError } from 'corsair/http';
import { retryAfterHeaderMs } from './client';
import { createRedditAdsOperation } from './endpoints';
import { redditAdsEndpointMeta } from './endpoints/catalog';
import type { RedditAdsContext } from './index';
import { redditads } from './index';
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
		expect(result.data?.id).toBe('579922433862993631');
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

	it('refuses a body on a route documented without one (204)', async () => {
		reply({ status: 200, body: { data: { id: 't2_1234567890-IMAGE-232' } } });
		await expect(
			createRedditAdsOperation('creativeAssets.delete')(context(), {
				creative_asset_id: 't2_1234567890-IMAGE-232',
			}),
		).rejects.toThrow('documented without one');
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
		for (const answer of [got.data, listed.data?.[0], updated.data]) {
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
				business_id: '1234567890',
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
			/1 unknown field; this operation takes ad_account_id, .*page_size/,
		);
	});

	it('refuses an unknown nested key in a JSON body (Y36)', async () => {
		await expect(
			createRedditAdsOperation('campaigns.create')(context(), {
				ad_account_id: 'a2_abcdefg',
				data: { name: 'Spring sale', objectve: 'IMPRESSIONS' },
			} as never),
		).rejects.toThrow(/Invalid input for redditads campaigns\.create/);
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

	it('fetches the report itself, without the Reddit token, and never returns the link', async () => {
		const sent: Sent[] = reply({
			body: { data: { url: LINK, expires_at: '2023-03-27T21:18:39Z' } },
		});
		jest
			.mocked(globalThis.fetch)
			.mockImplementationOnce(async (input, init) => {
				sent.push({ url: String(input), init: init ?? {} });
				return new Response('product_id,status\n1234,ACTIVE\n', {
					status: 200,
					headers: { 'content-type': 'text/csv' },
				});
			});
		const result = await createRedditAdsOperation('catalogImports.getReport')(
			context(),
			{ import_id: '00000000-0000-0000-0000-000000000000' },
		);
		expect(sent[0]?.url).toBe(
			'https://ads-api.reddit.com/api/v3/catalog_imports/00000000-0000-0000-0000-000000000000/report',
		);
		expect(sent[1]?.url).toBe(LINK);
		expect(sent[1]?.init.headers).toBeUndefined();
		expect(result.report?.text).toBe('product_id,status\n1234,ACTIVE\n');
		expect(result.report?.filename).toBe('import-123.csv');
		expect(result.data?.expires_at).toBe('2023-03-27T21:18:39Z');
		expect(JSON.stringify(result)).not.toContain('X-Goog-Signature');
		expect(redditAdsEndpointMeta['catalogImports.getReport'].riskLevel).toBe(
			'read',
		);
	});

	it('says an expired link is expired, without the link', async () => {
		reply({
			body: { data: { url: LINK, expires_at: '2023-03-27T21:18:39Z' } },
		});
		jest
			.mocked(globalThis.fetch)
			.mockImplementationOnce(
				async () =>
					new Response('<Error>AccessDenied</Error>', { status: 403 }),
			);
		const error = (await createRedditAdsOperation('catalogImports.getReport')(
			context(),
			{ import_id: '00000000-0000-0000-0000-000000000000' },
		).catch((caught) => caught)) as Error;
		expect(error.message).toContain('refused (HTTP 403): it has expired');
		expect(error.message).not.toContain('X-Goog-Signature');
	});

	it('refuses a report over the 25 MiB file limit before reading it', async () => {
		reply({ body: { data: { url: LINK } } });
		jest.mocked(globalThis.fetch).mockImplementationOnce(
			async () =>
				new Response('x', {
					status: 200,
					headers: { 'content-length': String(26 * 1024 * 1024) },
				}),
		);
		await expect(
			createRedditAdsOperation('catalogImports.getReport')(context(), {
				import_id: '00000000-0000-0000-0000-000000000000',
			}),
		).rejects.toThrow('over the 25 MiB file limit');
	});
});
