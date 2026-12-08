import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { baseUrlOf, PINTEREST_API_BASE } from './client';
import { errorHandlers } from './error-handlers';
import { pinterest } from './index';

// Literal requests and responses from Pinterest's v5 reference
// (https://developers.pinterest.com/docs/api/v5/), independent of the
// generated route table.
const originalFetch = global.fetch;
afterEach(() => {
	global.fetch = originalFetch;
});

const api = () =>
	createCorsair({ plugins: [pinterest({ key: 'fixture-access-token' })] })
		.pinterest.api;

const board = {
	id: '549755885175',
	created_at: '2020-01-01T20:10:40-00:00',
	board_pins_modified_at: '2020-01-01T20:10:40-00:00',
	name: 'Summer Recipes',
	description: 'My favorite summer recipes',
	collaborator_count: 17,
	pin_count: 5,
	follower_count: 13,
	media: {
		image_cover_url:
			'https://i.pinimg.com/400x300/fd/cd/d5/fdcdd5a6d8a80824add0d054125cd957.jpg',
		pin_thumbnail_urls: [
			'https://i.pinimg.com/150x150/b4/57/10/b45710f1ede96af55230f4b43c5a1b07.jpg',
		],
	},
	owner: { username: 'northwindoutfitters' },
	privacy: 'PUBLIC',
};

it('lists boards and follows the bookmark to the next page', async () => {
	const urls: string[] = [];
	global.fetch = jest.fn(async (input, init) => {
		expect(init?.method).toBe('GET');
		urls.push(String(input));
		return Response.json(
			urls.length === 1
				? { items: [board], bookmark: 'Y2JVSG81V2sxcmNHRlpWM1J' }
				: { items: [], bookmark: null },
		);
	});
	const first = await api().boards.list({ page_size: 25, privacy: 'PUBLIC' });
	expect(first).toEqual({
		items: [board],
		bookmark: 'Y2JVSG81V2sxcmNHRlpWM1J',
	});
	const second = await api().boards.list({
		page_size: 25,
		bookmark: first.bookmark ?? undefined,
	});
	expect(second).toEqual({ items: [], bookmark: null });
	expect(urls).toEqual([
		'https://api.pinterest.com/v5/boards?privacy=PUBLIC&page_size=25',
		'https://api.pinterest.com/v5/boards?bookmark=Y2JVSG81V2sxcmNHRlpWM1J&page_size=25',
	]);
});

it('keeps the documented error code and message on a missing Pin', async () => {
	const body = { code: 50, message: 'Pin not found.' };
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe(
			'https://api.pinterest.com/v5/pins/813744226420795884',
		);
		expect(init?.method).toBe('GET');
		return Response.json(body, { status: 404 });
	});
	const failure: unknown = await api()
		.pins.get({ pin_id: '813744226420795884' })
		.catch((cause: unknown) => cause);
	expect(failure).toBeInstanceOf(ApiError);
	expect(failure).toMatchObject({ status: 404, body });
	expect(String((failure as ApiError).message)).toContain('Pin not found.');
	expect(errorHandlers.NOT_FOUND_ERROR.match(failure as ApiError)).toBe(true);
});

it('creates a board with the documented JSON body', async () => {
	const body = {
		name: 'Summer Recipes',
		description: 'My favorite summer recipes',
		privacy: 'PUBLIC',
	};
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe('https://api.pinterest.com/v5/boards');
		expect(init?.method).toBe('POST');
		expect(new Headers(init?.headers).get('content-type')).toContain(
			'application/json',
		);
		expect(JSON.parse(String(init?.body))).toEqual(body);
		return Response.json(board, { status: 201 });
	});
	await expect(
		api().boards.create({
			name: 'Summer Recipes',
			description: 'My favorite summer recipes',
			privacy: 'PUBLIC',
		}),
	).resolves.toEqual(board);
	expect(pinterest().endpointMeta?.['boards.create']?.riskLevel).toBe('write');
});

it('deletes a Pin and accepts the empty 204 response', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe(
			'https://api.pinterest.com/v5/pins/813744226420795884',
		);
		expect(init?.method).toBe('DELETE');
		expect(init?.body).toBeUndefined();
		return new Response(null, { status: 204 });
	});
	await expect(
		api().pins.delete({ pin_id: '813744226420795884' }),
	).resolves.toEqual({ success: true });
	expect(pinterest().endpointMeta?.['pins.delete']?.riskLevel).toBe(
		'destructive',
	);
	expect(pinterest().endpointMeta?.['pins.create']?.riskLevel).toBe(
		'destructive',
	);
	expect(pinterest().endpointMeta?.['campaigns.create']?.riskLevel).toBe(
		'destructive',
	);
});

it('sends the access token as a Bearer header', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe('https://api.pinterest.com/v5/user_account');
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'Bearer fixture-access-token',
		);
		return Response.json({
			account_type: 'BUSINESS',
			id: '940415527893291487',
			username: 'northwindoutfitters',
			follower_count: 1200,
			following_count: 80,
			pin_count: 310,
			monthly_views: 48000,
		});
	});
	await expect(api().userAccount.get({})).resolves.toMatchObject({
		username: 'northwindoutfitters',
	});
});

it('asks for comma-separated scopes and refreshes with HTTP Basic client auth', async () => {
	const plugin = pinterest();
	expect(plugin.oauthConfig?.authUrl).toBe('https://www.pinterest.com/oauth/');
	expect(plugin.oauthConfig?.tokenUrl).toBe(
		'https://api.pinterest.com/v5/oauth/token',
	);
	expect(plugin.oauthConfig?.tokenAuthMethod).toBe('basic');
	expect(plugin.oauthConfig?.scopes).toHaveLength(1);
	expect(plugin.oauthConfig?.scopes[0]?.split(',')).toEqual(
		expect.arrayContaining([
			'boards:read',
			'boards:write',
			'pins:read',
			'pins:write',
			'ads:read',
			'ads:write',
			'user_accounts:read',
		]),
	);
	expect(
		pinterest({ scopes: ['boards:read', 'pins:read'] }).oauthConfig?.scopes,
	).toEqual(['boards:read,pins:read']);
	const keys = {
		get_integration_credentials: async () => ({
			client_id: 'client',
			client_secret: 'secret',
		}),
		get_access_token: async () => 'expired',
		get_expires_at: async () => '1',
		get_refresh_token: async () => 'previous-refresh',
		set_access_token: jest.fn(),
		set_expires_at: jest.fn(),
		set_refresh_token: jest.fn(),
		set_scope: jest.fn(),
	};
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe('https://api.pinterest.com/v5/oauth/token');
		expect(init?.method).toBe('POST');
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'Basic Y2xpZW50OnNlY3JldA==',
		);
		expect(String(init?.body)).toBe(
			'grant_type=refresh_token&refresh_token=previous-refresh',
		);
		return Response.json({
			access_token: 'fresh-access',
			refresh_token: 'rotated-refresh',
			response_type: 'refresh_token',
			token_type: 'bearer',
			expires_in: 2592000,
			refresh_token_expires_in: 5184000,
			scope: 'boards:read,pins:read',
		});
	});
	const buildKey = plugin.keyBuilder as unknown as (
		ctx: { authType: 'oauth_2'; tenantId: string; keys: typeof keys },
		source: 'endpoint',
	) => Promise<string>;
	await expect(
		buildKey(
			{ authType: 'oauth_2', tenantId: 'test-tenant', keys },
			'endpoint',
		),
	).resolves.toBe('fresh-access');
	expect(keys.set_access_token).toHaveBeenCalledWith('fresh-access');
	expect(keys.set_refresh_token).toHaveBeenCalledWith('rotated-refresh');
});

// Pinterest's rate-limit page (developers.pinterest.com/docs/reference/rate-limits/)
// documents `x-ratelimit-reset` as the seconds until the window resets. The
// spec gives a 429 no example body, so this one uses its generic error shape
// with the 429 description as the message.
const rateLimited = (reset: string) =>
	Response.json(
		{
			code: 429,
			message:
				'The user has sent too many requests in a given amount of time and is being rate limited.',
		},
		{ status: 429, headers: { 'x-ratelimit-reset': reset } },
	);

it('retries a 429 after the seconds in x-ratelimit-reset', async () => {
	let calls = 0;
	global.fetch = jest.fn(async () => {
		calls += 1;
		return calls === 1
			? rateLimited('1')
			: Response.json({ items: [board], bookmark: null });
	});
	const started = Date.now();
	await expect(api().boards.list({ page_size: 1 })).resolves.toEqual({
		items: [board],
		bookmark: null,
	});
	expect(calls).toBe(2);
	expect(Date.now() - started).toBeGreaterThanOrEqual(900);
});

it('raises a spent daily quota at once instead of waiting hours', async () => {
	global.fetch = jest.fn(async () => rateLimited('43200'));
	const error = (await api()
		.boards.list({ page_size: 1 })
		.catch((cause: unknown) => cause)) as ApiError;
	expect(error).toBeInstanceOf(ApiError);
	expect(error.status).toBe(429);
	expect(error.retryAfter).toBe(43_200_000);
	expect(global.fetch).toHaveBeenCalledTimes(1);
	expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
});

it("gives a named tenant its own key and Pinterest's base, not the factory options", async () => {
	const sandbox = 'https://api-sandbox.pinterest.com/v5';
	const options = { baseUrl: sandbox };
	expect(baseUrlOf({ key: 'k', options })).toBe(sandbox);
	expect(baseUrlOf({ key: 'k', tenantId: 'default', options })).toBe(sandbox);
	expect(baseUrlOf({ key: 'k', tenantId: 'northwind', options })).toBe(
		PINTEREST_API_BASE,
	);
	const plugin = pinterest({
		authType: 'api_key',
		key: 'factory-token',
		baseUrl: sandbox,
	});
	const buildKey = plugin.keyBuilder as unknown as (
		ctx: {
			authType: 'api_key';
			tenantId: string;
			keys: { get_api_key: () => Promise<string> };
		},
		source: 'endpoint',
	) => Promise<string>;
	const keys = { get_api_key: async () => 'northwind-token' };
	await expect(
		buildKey({ authType: 'api_key', tenantId: 'northwind', keys }, 'endpoint'),
	).resolves.toBe('northwind-token');
	await expect(
		buildKey({ authType: 'api_key', tenantId: 'default', keys }, 'endpoint'),
	).resolves.toBe('factory-token');
});

describe('request schemas built from allOf and readOnly fields', () => {
	const sent = () => {
		const bodies: unknown[] = [];
		global.fetch = jest.fn(async (_input, init) => {
			bodies.push(JSON.parse(String(init?.body)));
			return Response.json({ id: '2680059592705' });
		});
		return bodies;
	};
	const refused = (call: Promise<unknown>) =>
		call.then(
			() => '',
			(error: Error) => error.message,
		);

	it('keeps a closed object closed when allOf wraps it', async () => {
		const bodies = sent();
		const review = {
			catalog_id: '4836859046874',
			auto_localization_config_id: '1234567',
			target_status: 'APPROVED',
		};
		await expect(
			refused(
				api().autoLocalization.reviewTranslations({
					...review,
					scope: { unexpected: true },
				} as never),
			),
		).resolves.toContain('Invalid input');
		expect(bodies).toEqual([]);
		await api()
			.autoLocalization.reviewTranslations({
				...review,
				scope: { merchant_item_ids: ['SKU-1001'] },
			} as never)
			.catch(() => undefined);
		expect(bodies).toEqual([
			{ scope: { merchant_item_ids: ['SKU-1001'] }, target_status: 'APPROVED' },
		]);
	});

	it("keeps the outer schema's required fields when allOf adds a base", async () => {
		const bodies = sent();
		const feed = {
			type: 'COUNTRY',
			catalog_id: '4836859046874',
			catalog_type: 'RETAIL',
			name: 'Country overrides',
			location: 'https://www.northwind-outfitters.com/feeds/countries.tsv',
			format: 'TSV',
		};
		await expect(
			refused(api().supplementalFeeds.create({ feed } as never)),
		).resolves.toContain('Invalid input');
		expect(bodies).toEqual([]);
		await api()
			.supplementalFeeds.create({
				feed: { ...feed, countries: ['US'] },
			} as never)
			.catch(() => undefined);
		expect(bodies).toEqual([{ feed: { ...feed, countries: ['US'] } }]);
	});

	it('drops a read-only field nested in a request', async () => {
		const bodies = sent();
		await api()
			.abTests.create({
				ad_account_id: '549755885175',
				items: [
					{
						name: 'Creative test',
						versions: [{ name: 'A', id: '17', campaign_ids: ['626736533506'] }],
					},
				],
			} as never)
			.catch(() => undefined);
		expect(bodies).toEqual([
			[
				{
					name: 'Creative test',
					versions: [{ name: 'A', campaign_ids: ['626736533506'] }],
				},
			],
		]);
	});
});

it('masks an email address Pinterest quotes from a list of several', async () => {
	global.fetch = jest.fn(async () =>
		Response.json(
			{
				code: 1,
				message: 'Invalid record: jordan.lee@northwind-outfitters.com',
			},
			{ status: 400 },
		),
	);
	const failure = (await api()
		.customerLists.create({
			ad_account_id: '549755885175',
			name: 'Newsletter subscribers',
			records:
				'jordan.lee@northwind-outfitters.com,sam.ortiz@northwind-outfitters.com',
		} as never)
		.catch((cause: unknown) => cause)) as ApiError;
	expect(failure).toBeInstanceOf(ApiError);
	expect(failure.message).toContain('Invalid record: [email]');
	expect(JSON.stringify(failure.body)).not.toContain('jordan.lee');
});

it('replaces an oversized error value whole, without scanning it', async () => {
	// A long run of address characters with no address in it: scanned once.
	const long = `${'a'.repeat(32_000)}!`;
	global.fetch = jest.fn(async () =>
		Response.json(
			{ code: 1, message: 'Invalid parameters', details: long },
			{ status: 400 },
		),
	);
	const started = Date.now();
	const failure = (await api()
		.boards.list({})
		.catch((cause: unknown) => cause)) as ApiError;
	expect(Date.now() - started).toBeLessThan(1_000);
	expect(failure).toBeInstanceOf(ApiError);
	expect((failure.body as { details?: string }).details).toBe('[REDACTED]');
	expect(failure.message).toContain('Invalid parameters');
});

it('returns the lead form question type names Pinterest sends', async () => {
	const names = ['FIRST_NAME', 'LAST_NAME', 'EMAIL', 'PHONE_NUMBER'];
	global.fetch = jest.fn(async (input) => {
		expect(String(input)).toBe(
			'https://api.pinterest.com/v5/resources/lead_form_questions',
		);
		return Response.json(names);
	});
	await expect(api().resources.listLeadFormQuestions({})).resolves.toEqual(
		names,
	);
});
