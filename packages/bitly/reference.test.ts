import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { bitlyErrorMessage } from './client';
import { errorHandlers } from './error-handlers';
import { BITLY_DEFAULT_SCOPES, bitly } from './index';

// Literal requests and responses from Bitly's API v4 docs (dev.bitly.com:
// Getting started's shorten call, the Bitlink id `bit.ly/12a4b6c`, group
// `Ba1bc23dE4F`, the Error object and the rate-limit page), independent of the
// generated route table.
const originalFetch = global.fetch;
afterEach(() => {
	global.fetch = originalFetch;
});

const token = 'fixture-access-token';

type Call = { url: string; method?: string; headers: Headers; body?: string };
function record(response: (call: Call) => Response) {
	const calls: Call[] = [];
	global.fetch = jest.fn(async (input, init) => {
		const call = {
			url: String(input),
			method: init?.method,
			headers: new Headers(init?.headers),
			body: init?.body === undefined ? undefined : String(init.body),
		};
		calls.push(call);
		return response(call);
	});
	return calls;
}

const api = () => createCorsair({ plugins: [bitly({ key: token })] }).bitly.api;

const bitlink = {
	created_at: '1970-01-01T00:00:00+0000',
	id: 'bit.ly/12a4b6c',
	link: 'https://bit.ly/12a4b6c',
	custom_bitlinks: [],
	long_url: 'https://dev.bitly.com',
	archived: false,
	tags: [],
	deeplinks: [],
	references: { group: 'https://api-ssl.bitly.com/v4/groups/Ba1bc23dE4F' },
};

const failure = async (promise: Promise<unknown>) =>
	promise.then(
		() => undefined,
		(reason: Error) => reason,
	);

describe('Bitly requests', () => {
	it("shortens a link as Bitly's getting-started call does", async () => {
		const calls = record(() => Response.json(bitlink));
		const result = await api().bitlinks.shorten({
			long_url: 'https://dev.bitly.com',
			domain: 'bit.ly',
			group_guid: 'Ba1bc23dE4F',
		});
		expect(result).toMatchObject({
			id: 'bit.ly/12a4b6c',
			link: 'https://bit.ly/12a4b6c',
		});
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		expect(calls[0]?.url).toBe('https://api-ssl.bitly.com/v4/shorten');
		expect(calls[0]?.headers.get('authorization')).toBe(`Bearer ${token}`);
		expect(calls[0]?.headers.get('content-type')).toContain('application/json');
		expect(JSON.parse(calls[0]?.body ?? '{}')).toEqual({
			long_url: 'https://dev.bitly.com',
			domain: 'bit.ly',
			group_guid: 'Ba1bc23dE4F',
		});
	});

	it('keeps the slash of a bitlink id in the route', async () => {
		const calls = record(() => Response.json(bitlink));
		await api().bitlinks.get({ bitlink: 'bit.ly/12a4b6c' });
		expect(calls[0]?.url).toBe(
			'https://api-ssl.bitly.com/v4/bitlinks/bit.ly/12a4b6c',
		);
	});

	it("pages through a group's links with the search_after token Bitly returns", async () => {
		// BitlinksPagination: `next` (a URL), `search_after` ("Token used to
		// search next batch, only use response from API as input value") and `size`.
		const second = {
			...bitlink,
			id: 'bit.ly/9z8y7x6',
			link: 'https://bit.ly/9z8y7x6',
		};
		const calls = record((call) =>
			Response.json(
				new URL(call.url).searchParams.has('search_after')
					? {
							links: [second],
							pagination: { next: '', search_after: '', size: 1 },
						}
					: {
							links: [bitlink],
							pagination: {
								next: 'https://api-ssl.bitly.com/v4/groups/Ba1bc23dE4F/bitlinks?size=1&search_after=MTcwMDAwMDAwMA',
								search_after: 'MTcwMDAwMDAwMA',
								size: 1,
							},
						},
			),
		);
		const first = await api().bitlinks.list({
			group_guid: 'Ba1bc23dE4F',
			size: 1,
		});
		const next = await api().bitlinks.list({
			group_guid: 'Ba1bc23dE4F',
			size: 1,
			search_after: first.pagination?.search_after ?? undefined,
		});
		expect(first.links?.map((link) => link.id)).toEqual(['bit.ly/12a4b6c']);
		expect(next.links?.map((link) => link.id)).toEqual(['bit.ly/9z8y7x6']);
		expect(next.pagination?.search_after).toBe('');
		const urls = calls.map((call) => new URL(call.url));
		expect(urls.map((url) => url.pathname)).toEqual([
			'/v4/groups/Ba1bc23dE4F/bitlinks',
			'/v4/groups/Ba1bc23dE4F/bitlinks',
		]);
		expect(urls.map((url) => url.searchParams.get('size'))).toEqual(['1', '1']);
		expect(urls.map((url) => url.searchParams.get('search_after'))).toEqual([
			null,
			'MTcwMDAwMDAwMA',
		]);
	});

	it('deletes a link and returns the ids Bitly deleted', async () => {
		// LinkDeletionResponse, the spec's example.
		const calls = record(() =>
			Response.json({ links_deleted: [{ id: 'bit.ly/12a4b6c' }] }),
		);
		const result = await api().bitlinks.delete({ bitlink: 'bit.ly/12a4b6c' });
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('DELETE');
		expect(calls[0]?.url).toBe(
			'https://api-ssl.bitly.com/v4/bitlinks/bit.ly/12a4b6c',
		);
		expect(calls[0]?.headers.get('authorization')).toBe(`Bearer ${token}`);
		expect(calls[0]?.body).toBeUndefined();
		expect(result).toEqual({ links_deleted: [{ id: 'bit.ly/12a4b6c' }] });
	});

	it('takes a full short link and drops its scheme', async () => {
		const calls = record(() => Response.json(bitlink));
		await api().bitlinks.get({ bitlink: 'https://bit.ly/12a4b6c' });
		await api().bitlinks.get({ bitlink: 'HTTP://bit.ly/12a4b6c' });
		expect(calls.map((call) => call.url)).toEqual([
			'https://api-ssl.bitly.com/v4/bitlinks/bit.ly/12a4b6c',
			'https://api-ssl.bitly.com/v4/bitlinks/bit.ly/12a4b6c',
		]);
	});

	it('encodes each part of a bitlink id and refuses one that climbs out of the route', async () => {
		const calls = record(() => Response.json(bitlink));
		await api().customBitlinks.get({
			custom_bitlink: 'chauncey.ly/spring sale?',
		});
		expect(calls[0]?.url).toBe(
			'https://api-ssl.bitly.com/v4/custom_bitlinks/chauncey.ly/spring%20sale%3F',
		);
		for (const id of ['bit.ly/../user', 'bit.ly//12a4b6c', 'bit.ly/']) {
			await expect(api().bitlinks.get({ bitlink: id })).rejects.toThrow(
				'Invalid Bitly link id',
			);
		}
		expect(calls).toHaveLength(1);
	});

	it('reads clicks per unit of time', async () => {
		const calls = record(() =>
			Response.json({
				link_clicks: [{ clicks: 3, date: '2026-12-01T00:00:00+0000' }],
				units: 7,
				unit: 'day',
				unit_reference: '2026-12-08T00:00:00+0000',
			}),
		);
		await api().bitlinks.getClicks({
			bitlink: 'bit.ly/12a4b6c',
			unit: 'day',
			units: 7,
		});
		const url = new URL(calls[0]?.url ?? '');
		expect(url.pathname).toBe('/v4/bitlinks/bit.ly/12a4b6c/clicks');
		expect(url.searchParams.get('unit')).toBe('day');
		expect(url.searchParams.get('units')).toBe('7');
	});

	it('sends unit_reference as given, encoded once', async () => {
		const calls = record(() => Response.json({ link_clicks: [] }));
		await api().bitlinks.getClicks({
			bitlink: 'bit.ly/12a4b6c',
			unit: 'day',
			units: 7,
			unit_reference: '2022-02-02T15:53:02+0000',
		});
		expect(calls[0]?.url).toContain(
			'unit_reference=2022-02-02T15%3A53%3A02%2B0000',
		);
		expect(
			new URL(calls[0]?.url ?? '').searchParams.get('unit_reference'),
		).toBe('2022-02-02T15:53:02+0000');
	});

	it('creates a link from long_url or adds a keyword by bitlink_id, never both', async () => {
		const calls = record(() => Response.json(bitlink));
		await api().bitlinks.create({ long_url: 'https://dev.bitly.com' });
		await api().bitlinks.create({
			bitlink_id: 'bit.ly/12a4b6c',
			keyword: 'spring',
		});
		expect(calls).toHaveLength(2);
		const both = await failure(
			api().bitlinks.create({
				long_url: 'https://dev.bitly.com',
				bitlink_id: 'bit.ly/12a4b6c',
			}),
		);
		expect(both?.message).toMatch(/not both/);
		await expect(
			api().bitlinks.create({ title: 'Spring sale' }),
		).rejects.toThrow(/not both/);
		expect(calls).toHaveLength(2);
	});

	it('sends a QR code whose destination names only a site', async () => {
		const calls = record(() =>
			Response.json(
				{ qrcode_id: 'Qo9id25Ux0', group_guid: 'Ba1bc23dE4F' },
				{ status: 201 },
			),
		);
		await api().qrCodes.create({
			group_guid: 'Ba1bc23dE4F',
			destination: { site_id: 'Sb1cd23eF5G' },
		});
		expect(calls).toHaveLength(1);
		expect(JSON.parse(calls[0]?.body ?? '{}')).toMatchObject({
			destination: { site_id: 'Sb1cd23eF5G' },
		});
	});

	it.each([
		['bitlinks.updateMany', 'links', (n: number) => `bit.ly/${n}`],
		['qrCodes.updateMany', 'qr_code_ids', (n: number) => `Qo9id25Ux${n}`],
	] as const)('sends at most 100 ids in %s', async (id, field, idFor) => {
		const calls = record(() => Response.json({ links: [] }));
		const ids = (count: number) =>
			Array.from({ length: count }, (_, n) => idFor(n));
		const update = (count: number) =>
			id === 'bitlinks.updateMany'
				? api().bitlinks.updateMany({
						group_guid: 'Ba1bc23dE4F',
						action: 'archive',
						archive: true,
						links: ids(count),
					})
				: api().qrCodes.updateMany({
						group_guid: 'Ba1bc23dE4F',
						action: 'archive',
						archive: true,
						qr_code_ids: ids(count),
					});
		await update(100);
		expect(JSON.parse(calls[0]?.body ?? '{}')[field]).toHaveLength(100);
		await expect(update(101)).rejects.toThrow();
		expect(calls).toHaveLength(1);
	});
});

// Answers from the live sweep on a Bitly Free account (12-08), trimmed: Bitly's
// public site templates, a new site's metrics, and a deleted link.
describe('Bitly answers that differ from the spec', () => {
	it('reads site templates whose button shape and shadow are numbers', async () => {
		record(() =>
			Response.json([
				{
					template_guid: 'Tp4i0GcGmf0',
					content: { display_name: '', description: '' },
					appearance: {
						layout_v2: 4,
						theme_id: 0,
						font: 'Lora',
						background_color: '#FFFFFF',
						default_button_shape: 3,
						default_button_shadow: 0,
					},
				},
			]),
		);
		await expect(api().sites.listTemplates({})).resolves.toMatchObject([
			{ appearance: { default_button_shape: 3, default_button_shadow: 0 } },
		]);
	});

	it('reads site metrics over time whose dates are timestamps', async () => {
		const calls = record(() =>
			Response.json({
				unit_reference: '2026-12-08T20:44:59+0000',
				unit: 'month',
				units: 1,
				clicks: [{ date: '2026-12-01T00:00:00+0000', clicks: 0 }],
			}),
		);
		await expect(
			api().siteMetrics.getViewsOverTime({
				site: ['M0123456789'],
				unit: 'month',
				units: 1,
			}),
		).resolves.toMatchObject({
			clicks: [{ date: '2026-12-01T00:00:00+0000', clicks: 0 }],
		});
		const url = new URL(calls[0]?.url ?? '');
		expect(url.pathname).toBe('/v4/aggregate/sites/views/over_time');
		expect(url.searchParams.getAll('site')).toEqual(['M0123456789']);
	});

	it('takes the 204 a site without links answers for its link performance', async () => {
		record(() => new Response(null, { status: 204 }));
		await expect(
			api().sites.getLinkPerformance({
				site_id: 'M0123456789',
				unit: 'month',
				units: 1,
			}),
		).resolves.toEqual({ success: true });
	});

	it('refuses a JSON link performance answer that carries the empty marker', async () => {
		record(() => Response.json({ success: false }));
		await expect(
			api().sites.getLinkPerformance({
				site_id: 'M0123456789',
				unit: 'month',
				units: 1,
			}),
		).rejects.toThrow();
	});

	it('reads a deleted link (410 LINK_IS_DELETED) as not found', async () => {
		record(() =>
			Response.json(
				{
					message: 'LINK_IS_DELETED',
					resource: 'bitlinks',
					description: 'The link provided is deleted.',
				},
				{ status: 410 },
			),
		);
		const error = await failure(
			api().bitlinks.get({ bitlink: 'bit.ly/12a4b6c' }),
		);
		expect(error?.message).toBe(
			'Bitly 410: LINK_IS_DELETED: The link provided is deleted.',
		);
		expect(errorHandlers.NOT_FOUND_ERROR.match(error as Error)).toBe(true);
	});
});

describe('Bitly errors', () => {
	it('keeps the code, the description and each field error of an Error body', () => {
		expect(
			bitlyErrorMessage(400, 'Bad Request', {
				message: 'INVALID_ARG_LONG_URL',
				resource: 'bitlinks',
				description: 'The value provided is invalid.',
				errors: [{ field: 'long_url', error_code: 'invalid' }],
			}),
		).toBe(
			'Bitly 400: INVALID_ARG_LONG_URL: The value provided is invalid. (long_url: invalid)',
		);
		expect(
			bitlyErrorMessage(403, 'Forbidden', {
				message: 'FORBIDDEN',
				resource: 'bitlinks',
				description: 'You are currently forbidden to access this resource.',
			}),
		).toBe(
			'Bitly 403: FORBIDDEN: You are currently forbidden to access this resource.',
		);
	});

	it.each([
		['RATE_LIMIT_EXCEEDED', 'You have exceeded your rate limit.'],
		['API_USAGE_LIMIT_EXCEEDED', undefined],
	])('raises a 429 %s at once, without retrying', async (code, description) => {
		const calls = record(() =>
			Response.json(
				{ message: code, ...(description ? { description } : {}) },
				{ status: 429 },
			),
		);
		const error = await failure(
			api().bitlinks.shorten({ long_url: 'https://dev.bitly.com' }),
		);
		expect(error?.message).toContain(code);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error as Error)).toBe(true);
		expect(calls).toHaveLength(1);
	});

	it.each([
		[410, 'NOT_FOUND_ERROR', 'GONE'],
		[417, 'BAD_REQUEST_ERROR', 'DNS_CONFIGURATION_ERROR'],
	] as const)('maps Bitly %s to %s', (status, handler, message) => {
		const error = new ApiError(
			{ method: 'GET', url: '/bitlinks/{bitlink}' },
			{
				url: 'https://api-ssl.bitly.com/v4/bitlinks/bit.ly/12a4b6c',
				ok: false,
				status,
				statusText: '',
				body: { message },
			},
			`Bitly ${status}: ${message}`,
		);
		expect(errorHandlers[handler].match(error)).toBe(true);
	});

	it('keeps the token out of the error', async () => {
		record(() =>
			Response.json(
				{ message: 'FORBIDDEN', description: `Token ${token} is not allowed.` },
				{ status: 403 },
			),
		);
		const error = await failure(api().user.get({}));
		expect(error?.message).toContain('FORBIDDEN');
		expect(JSON.stringify(error)).not.toContain(token);
		expect(error?.message).not.toContain(token);
	});

	it('keeps a token that core refuses as a header value out of the error', async () => {
		const calls = record(() => Response.json({}));
		const broken = `${token}\nline-break-tail`;
		const error = await failure(
			createCorsair({ plugins: [bitly({ key: broken })] }).bitly.api.user.get(
				{},
			),
		);
		expect(calls).toHaveLength(0);
		expect(error).toBeInstanceOf(Error);
		expect(error?.message).toContain('[REDACTED]');
		expect(error?.message).not.toContain('line-break-tail');
		expect(error?.message).not.toContain(token);
	});

	it('keeps a bitlink id out of the error in the form the caller gave it', async () => {
		const id = 'brand.example/spring sale';
		record(() =>
			Response.json(
				{ message: 'NOT_FOUND', description: `No link ${id} in this group.` },
				{ status: 404 },
			),
		);
		const error = await failure(api().bitlinks.get({ bitlink: id }));
		expect(error?.message).toContain('NOT_FOUND');
		expect(error?.message).not.toContain('spring sale');
		expect(JSON.stringify((error as ApiError | undefined)?.body)).not.toContain(
			'spring sale',
		);
	});
});

describe('Bitly accounts and sign-in', () => {
	type KeyBuilder = (
		ctx: Record<string, unknown>,
		source: string,
	) => Promise<string>;
	const keyBuilderOf = (plugin: ReturnType<typeof bitly>) =>
		plugin.keyBuilder as unknown as KeyBuilder;

	it("uses the key option for the default tenant and a named tenant's stored token", async () => {
		const keyBuilder = keyBuilderOf(bitly({ key: token }));
		const keys = { get_api_key: jest.fn(async () => 'fixture-tenant-token') };
		await expect(
			keyBuilder(
				{ authType: 'api_key', tenantId: 'default', keys },
				'endpoint',
			),
		).resolves.toBe(token);
		await expect(
			keyBuilder(
				{ authType: 'api_key', tenantId: 'northwind', keys },
				'endpoint',
			),
		).resolves.toBe('fixture-tenant-token');
	});

	it('uses a Bitly OAuth token as is: it has no expiry and no refresh token', async () => {
		const calls = record(() => Response.json({}));
		const keys = {
			get_integration_credentials: async () => ({
				client_id: 'fixture-client-id',
				client_secret: 'fixture-client-secret',
			}),
			get_access_token: async () => token,
			get_expires_at: async () => null,
			get_refresh_token: async () => null,
		};
		await expect(
			keyBuilderOf(bitly())(
				{ authType: 'oauth_2', tenantId: 'northwind', keys },
				'endpoint',
			),
		).resolves.toBe(token);
		expect(calls).toHaveLength(0);
	});

	it("uses Bitly's authorize and token URLs with no scopes", () => {
		expect(BITLY_DEFAULT_SCOPES).toEqual([]);
		expect(bitly().oauthConfig).toMatchObject({
			providerName: 'Bitly',
			authUrl: 'https://bitly.com/oauth/authorize',
			tokenUrl: 'https://api-ssl.bitly.com/oauth/access_token',
			tokenAuthMethod: 'body',
			scopes: [],
		});
	});
});

describe('Bitly risk levels', () => {
	it.each([
		['bitlinks.expand', 'read'],
		['groups.createExport', 'read'],
		['bitlinks.shorten', 'write'],
		['bitlinks.update', 'destructive'],
		['bitlinks.updateMany', 'destructive'],
		['customBitlinks.update', 'destructive'],
		// Moves the group to another organization and sets its branded domains.
		['groups.update', 'destructive'],
		['qrCodes.update', 'destructive'],
		['qrCodes.redirect', 'destructive'],
		['domains.purchase', 'destructive'],
		['sites.publish', 'destructive'],
		['webhooks.get', 'destructive'],
		['webhooks.list', 'destructive'],
		['webhooks.create', 'destructive'],
	])('%s is %s', (path, risk) => {
		const meta = bitly().endpointMeta as unknown as Record<
			string,
			{ riskLevel: string }
		>;
		expect(meta[path]?.riskLevel).toBe(risk);
	});
});
