import type { KeyBuilderContext } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import { scrubErrorText } from './client';
import { itglueEndpoints } from './endpoints';
import type { ItgluePluginOptions, itglueAuthConfig } from './index';
import { itglue, itglueEndpointSchemas } from './index';

type Fixture = {
	id: string;
	args: Record<string, unknown>;
	method: string;
	path: string;
	status: number;
	body?: unknown; // Provider request bodies have different shapes for each fixture.
	response?: unknown; // Fixture payloads model the provider wire response.
	expected?: unknown; // Optional sanitized form if the response contains credential-shaped fields.
};
const cases = require('./wire-cases.json') as readonly Fixture[];

const key = 'mock-credential';
const origin = 'https://api.itglue.com';
function api(credential = key) {
	return createCorsair({ plugins: [itglue({ key: credential })] }).itglue.api;
}

// Entries are generated from independent wire fixtures and looked up by their
// documented operation IDs. Each public operation validates its own arguments.
type FixtureOperation = (args: Record<string, unknown>) => Promise<unknown>;
function invoke(id: string, args: Record<string, unknown>, credential = key) {
	const client = api(credential) as unknown as Record<
		string,
		Record<string, FixtureOperation>
	>;
	const [group, action] = id.split('.');
	const operation = group && action ? client[group]?.[action] : undefined;
	if (!operation) throw new Error('Missing fixture operation');
	return operation(args);
}

describe('IT Glue HTTP API', () => {
	it('covers every registered operation with a wire fixture', () => {
		expect(cases.map((item) => item.id).sort()).toEqual(
			Object.keys(itglueEndpointSchemas).sort(),
		);
	});

	it.each(cases)(
		'$id sends the documented request and retains the response',
		async (fixture) => {
			const { id, args, method, path, body, response, status, expected } =
				fixture;
			const reply =
				response === undefined
					? new Response(null, { status })
					: Response.json(response, { status });
			const fetcher = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(reply);
			await expect(invoke(id, args)).resolves.toEqual(
				expected ?? response ?? { ok: true, status },
			);
			expect(fetcher).toHaveBeenCalledTimes(1);
			const [url, options] = fetcher.mock.calls[0] ?? [];
			expect(String(url)).toBe(origin + path);
			expect(options).toMatchObject({
				method,
				redirect: 'error',
				credentials: 'omit',
			});
			expect(new Headers(options?.headers).get('x-api-key')).toBe(key);
			expect(
				options?.body === undefined
					? undefined
					: JSON.parse(String(options.body)),
			).toEqual(body);
		},
	);

	it.each([
		['default', '', key],
		['default', 'saved-credential', 'saved-credential'],
		['named', 'named-credential', 'named-credential'],
	])(
		'uses the correct key for %s with stored value %s',
		async (tenantId, storedKey, expected) => {
			const plugin = itglue({ key });
			type Context = KeyBuilderContext<
				ItgluePluginOptions,
				typeof itglueAuthConfig
			>;
			const build = plugin.keyBuilder as
				| ((ctx: Context, source: 'endpoint') => Promise<string>)
				| undefined;
			// Model the minimal stored key interface and tenant supplied by the runtime.
			const ctx = {
				tenantId,
				keys: { get_api_key: async () => storedKey },
			} as unknown as Context;
			await expect(build?.(ctx, 'endpoint')).resolves.toBe(expected);
		},
	);

	it('does not fall back to the default key for a named tenant', async () => {
		const plugin = itglue({ key });
		type Context = KeyBuilderContext<
			ItgluePluginOptions,
			typeof itglueAuthConfig
		>;
		const build = plugin.keyBuilder as
			| ((ctx: Context, source: 'endpoint') => Promise<string>)
			| undefined;
		// The key manager exists but the selected account has no stored key.
		const ctx = {
			tenantId: 'named',
			keys: { get_api_key: async () => '' },
		} as unknown as Context;
		await expect(build?.(ctx, 'endpoint')).rejects.toThrow();
	});

	it('redacts numeric and punctuation credentials and bounds a large non-email error', () => {
		const start = performance.now();
		expect(scrubErrorText('A'.repeat(80_000), [])).toBe('[REDACTED]');
		expect(performance.now() - start).toBeLessThan(
			process.env.CI ? 10_000 : 100,
		);
		expect(
			scrubErrorText('Rejected 120304 and !!!', [
				{ value: '120304', secret: true },
				{ value: '!!!', secret: true },
			]),
		).toBe('Rejected [REDACTED] and [REDACTED]');
	});

	it.each(['120304', '!!!'])(
		'redacts the credential but keeps the JSON:API error reason for %s',
		async (credential) => {
			const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
				Response.json(
					{
						errors: [
							{
								title: 'Forbidden',
								detail: `Invalid API key ${credential}`,
								code: 'forbidden',
							},
						],
					},
					{ status: 403 },
				),
			);
			await expect(
				api(credential).organizations.list({ 'filter[name]': '' }),
			).rejects.toMatchObject({
				status: 403,
				message:
					'IT Glue GET /organizations failed (403): Forbidden Invalid API key [REDACTED] forbidden',
				body: { error: 'Forbidden Invalid API key [REDACTED] forbidden' },
			});
			expect(fetcher).toHaveBeenCalledTimes(1);
		},
	);

	it('ignores empty normal and credential echoes', () => {
		expect(
			scrubErrorText('Root value is required', [
				{ value: '', secret: true },
				{ value: '', secret: false },
			]),
		).toBe('Root value is required');
	});

	it('rejects an empty 200 read and preserves numeric fields matching the credential', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 200 }))
			.mockResolvedValueOnce(
				Response.json({ data: [], meta: { 'total-count': 120304 } }),
			);
		await expect(api('120304').organizations.list({})).rejects.toThrow(
			'returned an empty response body',
		);
		await expect(api('120304').organizations.list({})).resolves.toEqual({
			data: [],
			meta: { 'total-count': 120304 },
		});
	});

	it('follows documented pagination by page number and retains links and totals', async () => {
		const next =
			'https://api.itglue.com/organizations?page%5Bnumber%5D=2&page%5Bsize%5D=1';
		const first = {
			data: [
				{ id: '2', type: 'organizations', attributes: { name: 'Happy Frog' } },
			],
			links: { next },
			meta: { 'total-pages': 2 },
		};
		const second = {
			data: [
				{
					id: '6',
					type: 'organizations',
					attributes: { name: 'Kraken Techs' },
				},
			],
			links: { next: null },
		};
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(first))
			.mockResolvedValueOnce(Response.json(second));
		await expect(
			api().organizations.list({ 'page[number]': 1, 'page[size]': 1 }),
		).resolves.toEqual(first);
		await expect(
			api().organizations.list({ 'page[number]': 2, 'page[size]': 1 }),
		).resolves.toEqual(second);
		expect(fetcher.mock.calls.map(([url]) => String(url))).toEqual([
			'https://api.itglue.com/organizations?page%5Bnumber%5D=1&page%5Bsize%5D=1',
			next,
		]);
	});

	it('uses the vendor JSON:API write and bulk delete envelopes', async () => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ data: { id: '2', type: 'organizations' } },
					{ status: 201 },
				),
			)
			.mockResolvedValueOnce(
				Response.json({ data: [{ id: '5' }, { id: '24' }] }),
			);
		await api().organizations.create({
			data: {
				type: 'organizations',
				attributes: { name: 'Happy Frog', 'organization-type-id': 86 },
			},
		});
		await api().organizations.deleteMany({ ids: [5, 24] });
		const [create, remove] = fetcher.mock.calls;
		expect(create?.[0]).toBe('https://api.itglue.com/organizations');
		expect(create?.[1]?.method).toBe('POST');
		expect(new Headers(create?.[1]?.headers).get('Content-Type')).toBe(
			'application/vnd.api+json',
		);
		expect(JSON.parse(String(create?.[1]?.body))).toEqual({
			data: {
				type: 'organizations',
				attributes: { name: 'Happy Frog', 'organization-type-id': 86 },
			},
		});
		expect(remove?.[0]).toBe('https://api.itglue.com/organizations');
		expect(remove?.[1]?.method).toBe('DELETE');
		expect(JSON.parse(String(remove?.[1]?.body))).toEqual({
			data: [
				{ type: 'organizations', attributes: { id: 5 } },
				{ type: 'organizations', attributes: { id: 24 } },
			],
		});
	});

	it.each([
		['default', 'saved-credential', '', 'au', 'saved-credential'],
		['customer', 'customer-credential', 'eu', 'eu', 'customer-credential'],
	])(
		'uses the right region and key for %s',
		async (tenantId, storedKey, storedRegion, region, expectedKey) => {
			const plugin = itglue({ key, region: 'au' });
			type Context = KeyBuilderContext<
				ItgluePluginOptions,
				typeof itglueAuthConfig
			>;
			const keys = {
				get_api_key: async () => storedKey,
				get_region: async () => storedRegion,
			};
			const builder = plugin.keyBuilder as (
				ctx: Context,
				source: 'endpoint',
			) => Promise<string>;
			const endpoint = itglueEndpoints.organizations.list;
			const fetcher = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(Response.json({ data: [] }));
			const ctx = { tenantId, keys, options: plugin.options };
			const resolved = await builder(ctx as unknown as Context, 'endpoint');
			await endpoint(
				{ ...ctx, key: resolved } as Parameters<typeof endpoint>[0],
				{},
			);
			expect(fetcher.mock.calls[0]?.[0]).toBe(
				`https://api.${region}.itglue.com/organizations`,
			);
			expect(
				new Headers(fetcher.mock.calls[0]?.[1]?.headers).get('x-api-key'),
			).toBe(expectedKey);
		},
	);

	it('keeps 429 details without waiting beyond the retry budget', async () => {
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json(
				{
					errors: [{ title: 'Too Many Requests' }],
				},
				{ status: 429, headers: { 'Retry-After': '120' } },
			),
		);
		await expect(api().organizations.list({})).rejects.toMatchObject({
			status: 429,
			retryAfter: 120_000,
		});
		expect(fetcher).toHaveBeenCalledTimes(1);
	});

	it('marks a successful create with an unexpectedly empty body as unverified', async () => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 201 }));
		await expect(
			api().organizations.create({
				data: { type: 'organizations', attributes: { name: 'Test company' } },
			}),
		).resolves.toEqual({ ok: true, status: 201, responseVerified: false });
		expect(fetcher).toHaveBeenCalledTimes(1);
	});
});

it('keeps documented contact details in a successful response and removes secrets', async () => {
	const detail = {
		value: 'jackie@happyfrog.itglue.com',
		'label-name': 'Work',
		primary: true,
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				id: '72',
				type: 'contacts',
				attributes: {
					'contact-emails': [detail],
					password: 'mock-hidden-password',
				},
			},
		}),
	);
	await expect(api().contacts.get({ id: 72 })).resolves.toEqual({
		data: {
			id: '72',
			type: 'contacts',
			attributes: { 'contact-emails': [detail] },
		},
	});
});

it('scans large successful write fallbacks quickly and still masks personal data', async () => {
	const large = Array<string>(8).fill('a'.repeat(8_192));
	const response = {
		unexpected: large,
		note: 'Contact jackie@happyfrog.itglue.com for changes.',
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	const start = performance.now();
	await expect(
		api().organizations.create({
			data: { type: 'organizations', attributes: { name: 'Happy Frog' } },
		}),
	).resolves.toMatchObject({
		ok: true,
		responseVerified: false,
		response: { unexpected: large, note: 'Contact [REDACTED] for changes.' },
	});
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10_000 : 100);
});
