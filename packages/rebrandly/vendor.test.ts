// Literal requests and responses from Rebrandly's API reference
// (developers.rebrandly.com, OpenAPI 7.0.2) and its error pages: URLs,
// bodies, field examples and the documented error bodies, copied from the docs.
import { ApiError } from 'corsair/http';
import { bindRebrandlyOAuthToken, withoutRequestData } from './client';
import { createRebrandlyOperation } from './endpoints';
import { rebrandlyEndpointMeta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import type { RebrandlyContext } from './index';

const KEY = 'rebrandly-test-key-5e1a';

type Sent = { url: URL; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

function context(key = KEY): RebrandlyContext {
	return {
		key,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as RebrandlyContext;
}

function respond(
	...replies: Array<[number, unknown, Record<string, string>?]>
) {
	let call = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const request = input instanceof Request ? input : undefined;
		sent.push({
			url: new URL(String(request?.url ?? input)),
			method: String(init?.method ?? request?.method ?? 'GET'),
			headers: new Headers(init?.headers ?? request?.headers),
			body: init?.body,
		});
		const [status, body, headers = {}] = replies[
			Math.min(call++, replies.length - 1)
		] ?? [204, undefined];
		return body === undefined
			? new Response(null, { status, headers })
			: new Response(JSON.stringify(body), {
					status,
					headers: { 'content-type': 'application/json', ...headers },
				});
	});
}

async function failure(promise: Promise<unknown>): Promise<ApiError> {
	try {
		await promise;
	} catch (error) {
		if (error instanceof ApiError) return error;
		throw error;
	}
	throw new Error('expected the call to fail');
}

function bodyOf(call: Sent | undefined): unknown {
	return typeof call?.body === 'string' ? JSON.parse(call.body) : call?.body;
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

// The documented 200 example of POST /links (Create Link).
const LINK = {
	id: 'abc123def456',
	title: 'My Example Link',
	slashtag: 'my-link',
	destination: 'https://contoso.com',
	shortUrl: 'rebrand.ly/my-link',
	domainId: 'domain123abc',
	domainName: 'rebrand.ly',
	clicks: 0,
	createdAt: '2024-01-15T10:30:00.000Z',
	updatedAt: '2024-01-15T10:30:00.000Z',
	status: 'active',
};

// The documented 200 example of GET /analytics/query.
const ANALYTICS = {
	range: { from: '2026-11-03T00:00:00Z', to: '2026-12-03T00:00:00Z' },
	granularity: null,
	total: { clicks: 1520 },
	unknown: { clicks: 12 },
	totalRows: 2,
	rows: [
		{ key: 'US', label: 'United States', metrics: { clicks: 1204 } },
		{ key: 'PL', label: 'Poland', metrics: { clicks: 304 } },
	],
	coverage: {
		from: '2026-11-03T00:00:00Z',
		to: '2026-12-02T14:05:00Z',
		complete: true,
		missing: [],
	},
	caveats: [],
	freshnessBoundary: '2026-12-02T14:05:00Z',
};

// The documented error bodies (developers.rebrandly.com/docs/errors and the pages under it).
const UNAUTHORIZED = {
	code: 'Unauthorized',
	message: 'Missing OAuth token in request',
};
const REQUIRED_FIELD = {
	code: 'RequiredField',
	message: 'Cannot be empty',
	property: 'slashtag',
};
const MIN_LENGTH = {
	property: 'slashtag',
	message: 'Value cannot be less than 2 characters long',
	code: 'InvalidMinLength',
	input: 'a',
	minLength: 2,
};
const OUT_OF_RANGE = {
	property: 'regType',
	message: 'Value is not allowed',
	code: 'OutOfRange',
	input: 'cat',
	range: ['individual', 'business'],
};
const ALREADY_EXISTS = {
	property: 'slashtag',
	message: 'Already exists',
	code: 'AlreadyExists',
};
const LIMIT_EXCEEDED = {
	code: 'LimitExceeded',
	message: 'Number of domains exceeded',
	source: 'domains',
};
const NOT_FOUND = {
	source: 'domain',
	message: 'Not found',
	code: 'NotFound',
	id: 'h64fj1f18f61495fle82e072471fq5hg',
};
// The spec's ValidationError schema, with its field examples.
const VALIDATION = {
	code: 'InvalidFormat',
	message: 'Invalid format',
	httpCode: 403,
	source: 'link',
	errors: [
		{
			code: 'RequiredField',
			property: 'destination',
			message: 'Cannot be empty',
		},
	],
};
const SERVER_ERROR = { message: 'An error occurred' };

describe('Rebrandly API v1, literal docs examples', () => {
	it('sends the API key in the `apikey` header to api.rebrandly.com/v1, with the Workspace header', async () => {
		respond([200, LINK]);
		const link = await createRebrandlyOperation('links.create')(context(), {
			destination: 'https://contoso.com',
			domainId: 'domain123abc',
			slashtag: 'my-link',
			title: 'My Custom Link',
			workspace: 'd88bfe5fgd14b2ghb44538b9aekpw89',
		});
		expect(link).toMatchObject({
			id: 'abc123def456',
			shortUrl: 'rebrand.ly/my-link',
		});
		expect(sent).toHaveLength(1);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url.href).toBe('https://api.rebrandly.com/v1/links');
		expect(sent[0]?.headers.get('apikey')).toBe(KEY);
		expect(sent[0]?.headers.get('authorization')).toBeNull();
		expect(sent[0]?.headers.get('workspace')).toBe(
			'd88bfe5fgd14b2ghb44538b9aekpw89',
		);
		// The documented "withCustomSlashtag" request body, word for word.
		expect(bodyOf(sent[0])).toEqual({
			destination: 'https://contoso.com',
			domainId: 'domain123abc',
			slashtag: 'my-link',
			title: 'My Custom Link',
		});
	});

	it('sends an OAuth access token as `Authorization: Bearer`, without the apikey header', async () => {
		respond([200, LINK]);
		await createRebrandlyOperation('links.get')(
			context(bindRebrandlyOAuthToken('oauth-access-token-9c2f')),
			{ link_id: 'abc123def456' },
		);
		expect(sent[0]?.url.href).toBe(
			'https://api.rebrandly.com/v1/links/abc123def456',
		);
		expect(sent[0]?.headers.get('authorization')).toBe(
			'Bearer oauth-access-token-9c2f',
		);
		expect(sent[0]?.headers.get('apikey')).toBeNull();
		// No Workspace header unless the caller names one: Rebrandly uses the main workspace.
		expect(sent[0]?.headers.get('workspace')).toBeNull();
	});

	it('parses every documented 2xx example in the spec (links.create, analytics.query)', async () => {
		respond([200, LINK], [200, ANALYTICS]);
		await expect(
			createRebrandlyOperation('links.create')(context(), {
				destination: 'https://contoso.com',
				domainId: 'domain123abc',
			}),
		).resolves.toEqual(LINK);
		await expect(
			createRebrandlyOperation('analytics.query')(context(), {
				metrics: ['clicks'],
				dimension: 'country_code',
			}),
		).resolves.toEqual(ANALYTICS);
	});

	it('pages links with `limit` and the `last` id cursor', async () => {
		respond([200, [LINK]]);
		const links = await createRebrandlyOperation('links.list')(context(), {
			limit: 25,
			last: 'abc123def456',
			orderBy: 'createdAt',
			orderDir: 'desc',
		});
		expect(links).toEqual([LINK]);
		expect(sent[0]?.url.pathname).toBe('/v1/links');
		expect(Object.fromEntries(sent[0]?.url.searchParams ?? [])).toEqual({
			limit: '25',
			last: 'abc123def456',
			orderBy: 'createdAt',
			orderDir: 'desc',
		});
	});

	it('creates links in bulk with the list as the whole body', async () => {
		respond([200, { count: 1, links: [LINK] }]);
		const created = await createRebrandlyOperation('links.bulkCreate')(
			context(),
			{
				links: [
					{
						destination: 'https://contoso.com',
						domain: { id: 'domain123abc' },
						slashtag: 'my-link',
					},
				],
			},
		);
		expect(created).toEqual({ count: 1, links: [LINK] });
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url.href).toBe('https://api.rebrandly.com/v1/links/bulk');
		expect(bodyOf(sent[0])).toEqual([
			{
				destination: 'https://contoso.com',
				domain: { id: 'domain123abc' },
				slashtag: 'my-link',
			},
		]);
	});

	it('queries analytics with comma-joined metrics and filters as `filters[<dimension>][]`', async () => {
		respond([200, ANALYTICS]);
		await createRebrandlyOperation('analytics.query')(context(), {
			metrics: ['clicks', 'human_clicks'],
			dimension: 'country_code',
			period: 'last_30_days',
			filters: { country_code: ['US', 'PL'] },
			sort: { metric: 'clicks', direction: 'desc' },
		});
		const query = sent[0]?.url.search ?? '';
		expect(sent[0]?.url.pathname).toBe('/v1/analytics/query');
		expect(sent[0]?.url.searchParams.get('metrics')).toBe(
			'clicks,human_clicks',
		);
		// The docs' own example: `filters[country_code][]=US&filters[country_code][]=PL`.
		expect(sent[0]?.url.searchParams.getAll('filters[country_code][]')).toEqual(
			['US', 'PL'],
		);
		expect(query).not.toContain('filters%5Bcountry_code%5D=');
		expect(sent[0]?.url.searchParams.get('sort[metric]')).toBe('clicks');
		expect(sent[0]?.url.searchParams.get('sort[direction]')).toBe('desc');
	});
});

describe("Rebrandly's documented error bodies keep their reason and code (Y10/Y51)", () => {
	const create = () =>
		createRebrandlyOperation('links.create')(context(), {
			destination: 'https://contoso.com',
			slashtag: 'my-link',
		});

	it('401: the message and its code; a connection problem', async () => {
		respond([401, UNAUTHORIZED]);
		const error = await failure(create());
		expect(error.message).toBe(
			'Rebrandly 401: Missing OAuth token in request [Unauthorized]',
		);
		expect(errorHandlers.AUTH_ERROR.match(error)).toBe(true);
	});

	it('403 RequiredField: the field and the message; bad input, not a lost connection', async () => {
		respond([403, REQUIRED_FIELD]);
		const error = await failure(create());
		expect(error.message).toBe(
			'Rebrandly 403: slashtag: Cannot be empty [RequiredField]',
		);
		expect(errorHandlers.AUTH_ERROR.match(error)).toBe(false);
		expect(errorHandlers.BAD_REQUEST_ERROR.match(error)).toBe(true);
	});

	it('403 InvalidMinLength: keeps the limit and drops the echoed input', async () => {
		respond([403, MIN_LENGTH]);
		const error = await failure(create());
		expect(error.message).toBe(
			'Rebrandly 403: slashtag: Value cannot be less than 2 characters long (minLength 2) [InvalidMinLength]',
		);
		expect(error.body).not.toHaveProperty('input');
	});

	it('403 OutOfRange: keeps the allowed values', async () => {
		respond([403, OUT_OF_RANGE]);
		const error = await failure(create());
		expect(error.message).toBe(
			'Rebrandly 403: regType: Value is not allowed (allowed: individual, business) [OutOfRange]',
		);
	});

	it('403 AlreadyExists', async () => {
		respond([403, ALREADY_EXISTS]);
		const error = await failure(create());
		expect(error.message).toBe(
			'Rebrandly 403: slashtag: Already exists [AlreadyExists]',
		);
		expect(errorHandlers.BAD_REQUEST_ERROR.match(error)).toBe(true);
	});

	it('403 LimitExceeded: names what ran out; a plan limit, not a lost connection', async () => {
		respond([403, LIMIT_EXCEEDED]);
		const error = await failure(create());
		expect(error.message).toBe(
			'Rebrandly 403: Number of domains exceeded (source: domains) [LimitExceeded]',
		);
		expect(errorHandlers.AUTH_ERROR.match(error)).toBe(false);
	});

	it('403 with no field or input code stays a permission error', async () => {
		respond([403, { code: 'Forbidden', message: 'Forbidden', httpCode: 403 }]);
		const error = await failure(create());
		expect(error.message).toBe('Rebrandly 403: Forbidden');
		expect(errorHandlers.AUTH_ERROR.match(error)).toBe(true);
	});

	it('404 NotFound: the message, the resource type and the code', async () => {
		respond([404, NOT_FOUND]);
		const error = await failure(
			createRebrandlyOperation('domains.get')(context(), {
				domain_id: 'h64fj1f18f61495fle82e072471fq5hg',
			}),
		);
		expect(error.message).toBe(
			'Rebrandly 404: Not found (source: domain) [NotFound]',
		);
		expect(errorHandlers.NOT_FOUND_ERROR.match(error)).toBe(true);
	});

	it('403 InvalidFormat: lists each entry of `errors` with its field and code', async () => {
		respond([403, VALIDATION]);
		const error = await failure(create());
		expect(error.message).toBe(
			'Rebrandly 403: Invalid format: destination: Cannot be empty (RequiredField) (source: link) [InvalidFormat]',
		);
	});

	it('500: the message', async () => {
		respond([500, SERVER_ERROR]);
		const error = await failure(create());
		expect(error.message).toBe('Rebrandly 500: An error occurred');
	});

	it('keeps the description of an OAuth 2 error body (RFC 6749 shape)', async () => {
		respond([
			401,
			{
				error: 'invalid_token',
				error_description: 'The access token provided is invalid',
			},
		]);
		const error = await failure(
			createRebrandlyOperation('account.get')(context(), {}),
		);
		expect(error.message).toBe(
			'Rebrandly 401: The access token provided is invalid (invalid_token)',
		);
	});
});

describe('Rebrandly rate limits (10 a second, 20,000 an hour)', () => {
	it('retries a 429 at the X-rate-limit-reset time, then succeeds', async () => {
		const reset = String(Math.ceil(Date.now() / 1000) + 1);
		respond(
			[
				429,
				{ code: 'TooManyRequests', message: 'Too many requests' },
				{ 'X-rate-limit-reset': reset, 'X-rate-limit-remaining': '0' },
			],
			[200, [LINK]],
		);
		const links = await createRebrandlyOperation('links.list')(context(), {});
		expect(links).toEqual([LINK]);
		expect(sent).toHaveLength(2);
	});

	it('fails a 429 at once when the hourly window resets in 30 minutes', async () => {
		const reset = String(Math.ceil(Date.now() / 1000) + 1800);
		respond([
			429,
			{ code: 'TooManyRequests', message: 'Too many requests' },
			{ 'X-rate-limit-reset': reset },
		]);
		const error = await failure(
			createRebrandlyOperation('links.list')(context(), {}),
		);
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBeGreaterThan(60_000);
		expect(sent).toHaveLength(1);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
	});

	it('stops when the waits of one call would add up past a minute (Y64)', async () => {
		jest.useFakeTimers({ now: Date.UTC(2026, 11, 10, 6, 0, 0) });
		try {
			const start = Math.ceil(Date.now() / 1000);
			const limited = { code: 'TooManyRequests', message: 'Too many requests' };
			// Each reset is 35 seconds away when it arrives: the first wait is
			// allowed, the second would take the call to 70 seconds.
			respond(
				[429, limited, { 'X-rate-limit-reset': String(start + 35) }],
				[429, limited, { 'X-rate-limit-reset': String(start + 70) }],
				[200, [LINK]],
			);
			const pending = failure(
				createRebrandlyOperation('links.list')(context(), {}),
			);
			await jest.advanceTimersByTimeAsync(35_000);
			const error = await pending;
			expect(error.status).toBe(429);
			expect(sent).toHaveLength(2);
		} finally {
			jest.useRealTimers();
		}
	});
});

describe('Rebrandly inputs (Y36, Y47, Y49)', () => {
	it('refuses an unknown key at the top and inside a nested body object, sending nothing (Y36)', async () => {
		respond([200, LINK]);
		const create = createRebrandlyOperation('links.create');
		await expect(
			create(context(), {
				destination: 'https://contoso.com',
				extra: 1,
			} as never),
		).rejects.toThrow(/Invalid input/);
		await expect(
			create(context(), {
				destination: 'https://contoso.com',
				domain: { id: 'domain123abc', extra: 1 },
			} as never),
		).rejects.toThrow(/Invalid input/);
		expect(sent).toHaveLength(0);
	});

	it("names zod's reason for a value outside an enum, never the value (Y47)", async () => {
		await expect(
			createRebrandlyOperation('links.list')(context(), {
				orderDir: 'newest-first',
			} as never),
		).rejects.toThrow(
			/^Invalid input for rebrandly links\.list: orderDir: Invalid option: expected one of "asc"\|"desc"$/,
		);
		expect(sent).toHaveLength(0);
	});

	it("keeps the enum values it sent in Rebrandly's reason and scrubs the free text (Y49)", async () => {
		respond([
			403,
			{
				property: 'orderDir',
				message: 'Ordering desc is not allowed with slashtag spring-banner',
				code: 'OutOfRange',
			},
		]);
		const error = await failure(
			createRebrandlyOperation('links.list')(context(), {
				slashtag: 'spring-banner',
				orderDir: 'desc',
			}),
		);
		expect(error.message).toBe(
			'Rebrandly 403: orderDir: Ordering desc is not allowed with slashtag [REDACTED] [OutOfRange]',
		);
		expect(error.message).not.toContain('spring-banner');
	});

	it('keeps every word of the reason a sent value collides with, and drops only the key (Y79)', async () => {
		respond([
			403,
			{
				property: 'slashtag',
				message: `slashtag is taken by spring-banners on this domain (key ${KEY})`,
				code: 'AlreadyExists',
			},
		]);
		const error = await failure(
			createRebrandlyOperation('links.create')(context(), {
				destination: 'https://contoso.com',
				// A field name, a word under 3 characters, and a word that only
				// sits inside another one in the reason.
				slashtag: 'slashtag',
				title: 'is',
				description: 'banner',
			}),
		);
		expect(error.message).toBe(
			'Rebrandly 403: slashtag: slashtag is taken by spring-banners on this domain (key [REDACTED]) [AlreadyExists]',
		);
	});

	it('keeps a short value sent under `country_code`: `code` alone is not a secret name (Y78)', async () => {
		respond([
			403,
			{
				property: 'filters',
				message: 'No clicks from US or PL in last_30_days',
				code: 'OutOfRange',
			},
		]);
		const error = await failure(
			createRebrandlyOperation('analytics.query')(context(), {
				metrics: ['clicks'],
				dimension: 'country_code',
				period: 'last_30_days',
				filters: { country_code: ['US', 'PL'] },
			}),
		);
		expect(error.message).toBe(
			'Rebrandly 403: filters: No clicks from US or PL in last_30_days [OutOfRange]',
		);
	});

	it('scrubs values sent under secret names, even a vendor word, and keeps `page_number` and `country_code` ones (Y78)', () => {
		const error = withoutRequestData(
			new ApiError(
				{
					method: 'POST',
					url: '/links',
					query: { page_number: 2 },
					body: { otp_code: 'ab', webhook_secret: 'desc', country_code: 'PL' },
				},
				{
					url: 'https://api.rebrandly.com/v1/links',
					ok: false,
					status: 403,
					statusText: 'Forbidden',
					body: {
						property: 'orderDir',
						message: 'Page 2 cannot sort desc with otp_code ab in PL',
						code: 'OutOfRange',
					},
				},
				'Forbidden',
			),
			KEY,
			undefined,
			[],
			['asc', 'desc'],
		);
		expect(error.message).toBe(
			'Rebrandly 403: orderDir: Page 2 cannot sort [REDACTED] with otp_code [REDACTED] in PL [OutOfRange]',
		);
	});
	it('scrubs a short postal code and last name, and a string sent as both a link and a token anywhere (CodeRabbit)', () => {
		const error = withoutRequestData(
			new ApiError(
				{
					method: 'POST',
					url: '/links',
					body: {
						zipCode: '02',
						lastName: 'Li',
						countryCode: 'PL',
						dataSourceUrl: 'lexpad-7f3a9c',
						webhook_token: 'lexpad-7f3a9c',
					},
				},
				{
					url: 'https://api.rebrandly.com/v1/links',
					ok: false,
					status: 403,
					statusText: 'Forbidden',
					body: {
						property: 'zipCode',
						message:
							'Invalid ZIP 02 for Li in PL; token lexpad-7f3a9cZ rejected',
						code: 'InvalidFormat',
					},
				},
				'Forbidden',
			),
			KEY,
		);
		expect(error.message).toBe(
			'Rebrandly 403: zipCode: Invalid ZIP [REDACTED] for [REDACTED] in PL; token [REDACTED]Z rejected [InvalidFormat]',
		);
	});
});

describe('Rebrandly app keys and risk levels', () => {
	it("leaves an app key's `apiKey` out of the list, so listing app keys stays a read (Y27)", async () => {
		respond([
			200,
			[
				{
					id: 'k1a2b3c4d5',
					name: 'Zapier',
					apiKey: 'rebrandly-live-key-value-0f3e',
					scopes: ['links'],
					createdAt: '2024-01-15T10:30:00.000Z',
					updatedAt: '2024-01-15T10:30:00.000Z',
				},
			],
		]);
		const keys = await createRebrandlyOperation('account.listAppKeys')(
			context(),
			{},
		);
		expect(keys).toEqual([
			{
				id: 'k1a2b3c4d5',
				name: 'Zapier',
				scopes: ['links'],
				createdAt: '2024-01-15T10:30:00.000Z',
				updatedAt: '2024-01-15T10:30:00.000Z',
			},
		]);
		expect(JSON.stringify(keys)).not.toContain('rebrandly-live-key-value');
		expect(rebrandlyEndpointMeta['account.listAppKeys'].riskLevel).toBe('read');
	});

	it('rates the searches sent as POST reads, and the writes that move live traffic destructive', () => {
		expect(rebrandlyEndpointMeta['links.searchByBody'].riskLevel).toBe('read');
		expect(rebrandlyEndpointMeta['analytics.query'].riskLevel).toBe('read');
		expect(rebrandlyEndpointMeta['links.bulkUpsert'].riskLevel).toBe(
			'destructive',
		);
		expect(rebrandlyEndpointMeta['linkRotator.replaceAll'].riskLevel).toBe(
			'destructive',
		);
		expect(rebrandlyEndpointMeta['accountDomains.create'].riskLevel).toBe(
			'destructive',
		);
		expect(rebrandlyEndpointMeta['links.create'].riskLevel).toBe('write');
	});

	it('says the rotator replace removes the rules left out (Y73)', () => {
		expect(rebrandlyEndpointMeta['linkRotator.replaceAll'].description).toMatch(
			/Replaces every rotator rule of the link with `rules`: a rule left out is removed/,
		);
	});

	it('rates every write that changes where a live link or domain sends visitors at one level (X46)', () => {
		for (const id of [
			'links.update',
			'links.bulkUpsert',
			'linkRules.create',
			'linkRules.update',
			'linkRotator.create',
			'linkRotator.update',
			'linkRotator.replaceAll',
			'accountDomains.setHomepage',
			'accountDomains.disableHomepage',
			'accountDomains.setFallback',
			'accountDomains.disableFallback',
			// A deep-link app or a tracking script changes what every visitor gets too.
			'links.attachApp',
			'apps.update',
			'links.attachScript',
			'scripts.update',
		] as const) {
			expect([id, rebrandlyEndpointMeta[id].riskLevel]).toEqual([
				id,
				'destructive',
			]);
		}
	});
});
