import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { shortenrest, shortenrestEndpointSchemas } from './index';
import { cleanVendorOutput, errorRedactor } from './privacy';

const key = 'unit-shortenrest-credential';
const app = () =>
	createCorsair({ plugins: [shortenrest({ key })] }).shortenrest;
const alias = { domainName: 'your.domain.com', aliasName: 'aBcDe012' };
const createBody = {
	destinations: [
		{ url: 'https://YourDestination.com/ios', os: 'iOS' },
		{ url: 'https://YourDestination.com/usa' },
	],
};
const created = {
	aliasName: 'aBcDe012',
	domainName: 'your.domain.com',
	shortUrl: 'https://your.domain.com/aBcDe012',
};
const aliasData = {
	name: 'aBcDe012',
	domainName: 'your.domain.com',
	createdAt: 1595845801514,
	updatedAt: 1595845801514,
	destinations: createBody.destinations,
	metatags: [{ name: 'og:title', content: 'Spring launch' }],
	snippets: [],
};
const clicksData = {
	clicks: [
		{
			country: 'US',
			os: 'iOS',
			createdAt: 1595845801514,
			domain: 'your.domain.com',
			aliasId: '1588788835614657618',
			alias: 'aBcDe012',
			destination: 'https://YourDestination.com/ios',
			userAgent: 'Mobile Safari',
			browser: 'Safari',
			referrer: 'https://your.domain.com/',
		},
	],
	lastId: '1588788835614657618',
};

function wire(method: string, url: string, body?: unknown, expectedKey = key) {
	const fetch = jest.mocked(globalThis.fetch);
	const last = fetch.mock.lastCall;
	expect(last).toBeDefined();
	expect(String(last?.[0])).toBe(url);
	expect(last?.[1]?.method).toBe(method);
	const headers = new Headers(last?.[1]?.headers);
	expect(headers.get('x-api-key')).toBe(expectedKey);
	expect(last?.[1]?.redirect).toBe('manual');
	if (body === undefined) {
		expect(last?.[1]?.body).toBeUndefined();
	} else {
		expect(headers.get('content-type')).toBe('application/json');
		expect(JSON.parse(String(last?.[1]?.body))).toEqual(body);
	}
}

it('gets a short alias and accepts the documented null result', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json(aliasData))
		.mockResolvedValueOnce(Response.json(null));
	const api = app().api.aliases;
	expect(await api.get(alias)).toEqual(aliasData);
	wire(
		'GET',
		'https://api.shorten.rest/aliases?domainName=your.domain.com&aliasName=aBcDe012',
	);
	expect(await api.get({ aliasName: 'aBcDe012' })).toBeNull();
	wire('GET', 'https://api.shorten.rest/aliases?aliasName=aBcDe012');
});

it('creates a short link using the unwrapped destination object', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(Response.json(created));
	expect(
		await app().api.aliases.create({ ...alias, body: createBody }),
	).toEqual(created);
	wire(
		'POST',
		'https://api.shorten.rest/aliases?domainName=your.domain.com&aliasName=aBcDe012',
		createBody,
	);
});

it('replaces the requested alias properties and accepts an empty 200', async () => {
	const body = { destinations: [{ url: 'https://YourDestination.com/usa' }] };
	jest.mocked(fetch).mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await app().api.aliases.update({ ...alias, body })).toEqual({
		ok: true,
		status: 200,
	});
	wire(
		'PUT',
		'https://api.shorten.rest/aliases?domainName=your.domain.com&aliasName=aBcDe012',
		body,
	);
});

it('deletes the specified alias', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await app().api.aliases.delete(alias)).toEqual({
		ok: true,
		status: 200,
	});
	wire(
		'DELETE',
		'https://api.shorten.rest/aliases?domainName=your.domain.com&aliasName=aBcDe012',
	);
});

it('uses the string cursor from the first alias page in the second request', async () => {
	const first = { aliases: ['aBcDe012'], lastId: '1588788835614657618' };
	const last = { aliases: [] };
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(last));
	const api = app().api.aliases;
	const page = await api.list({ domainName: 'your.domain.com', limit: 100 });
	expect(page).toEqual(first);
	wire(
		'GET',
		'https://api.shorten.rest/aliases/all?domainName=your.domain.com&limit=100',
	);
	expect(
		await api.list({
			domainName: 'your.domain.com',
			limit: 100,
			continueFrom: 'lastId' in page ? (page.lastId ?? undefined) : undefined,
		}),
	).toEqual(last);
	wire(
		'GET',
		'https://api.shorten.rest/aliases/all?domainName=your.domain.com&continueFrom=1588788835614657618&limit=100',
	);
});

it('reads click history and preserves event IDs', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(Response.json(clicksData));
	expect(
		await app().api.clicks.list({
			continueFrom: '1588788835614657618',
			limit: 100,
		}),
	).toEqual(clicksData);
	wire(
		'GET',
		'https://api.shorten.rest/clicks?continueFrom=1588788835614657618&limit=100',
	);
});

it('preserves the documented response shapes', () => {
	const schemas = shortenrestEndpointSchemas;
	expect(schemas['aliases.get'].output.parse(aliasData)).toEqual(aliasData);
	expect(schemas['aliases.get'].output.parse(null)).toBeNull();
	expect(schemas['aliases.create'].output.parse(created)).toEqual(created);
	expect(
		schemas['aliases.list'].output.parse({
			aliases: ['aBcDe012'],
			lastId: '1588788835614657618',
		}),
	).toHaveProperty('lastId');
	expect(schemas['clicks.list'].output.parse(clicksData)).toEqual(clicksData);
});

it('preserves the upstream unauthorized reason and code', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json(
				{ errorMessage: 'User is unauthorized.', errorCode: 403 },
				{ status: 403 },
			),
		);
	await expect(app().api.aliases.list({})).rejects.toMatchObject({
		status: 403,
		message: 'Shorten.REST HTTP 403: 403 User is unauthorized.',
	});
});

it.each(['', '-'])(
	'keeps the complete upstream reason with a blank or punctuation-only alias (%p)',
	async (aliasName) => {
		jest.mocked(fetch).mockResolvedValueOnce(
			Response.json(
				{
					errorMessage: 'Invalid alias: "", check your domain.',
					errorCode: 400,
				},
				{ status: 400 },
			),
		);
		await expect(
			app().api.aliases.create({ aliasName, body: createBody }),
		).rejects.toMatchObject({
			status: 400,
			message:
				'Shorten.REST HTTP 400: 400 Invalid alias: "", check your domain.',
		});
	},
);

it('redacts the credential after protecting the vendor host, and scrubs unrelated contacts', async () => {
	const suppliedKey = 'shorten.rest';
	const api = createCorsair({ plugins: [shortenrest({ key: suppliedKey })] })
		.shortenrest.api;
	jest.mocked(fetch).mockResolvedValueOnce(
		Response.json(
			{
				errorMessage:
					'See https://shorten.rest; reach vendor@client.test or +15551234567.',
				errorCode: 403,
			},
			{ status: 403 },
		),
	);
	await expect(api.aliases.list({})).rejects.toMatchObject({
		message:
			'Shorten.REST HTTP 403: 403 See https://[REDACTED]; reach [REDACTED] or [REDACTED].',
	});
});

it('redacts a punctuation-only credential without changing the vendor reason', async () => {
	const api = createCorsair({ plugins: [shortenrest({ key: '!!!' })] })
		.shortenrest.api;
	jest.mocked(fetch).mockResolvedValueOnce(
		Response.json(
			{
				errorMessage: 'Invalid API key !!!, see https://docs.shorten.rest.',
				errorCode: 403,
			},
			{ status: 403 },
		),
	);
	await expect(api.aliases.list({})).rejects.toMatchObject({
		message:
			'Shorten.REST HTTP 403: 403 Invalid API key [REDACTED], see https://docs.shorten.rest.',
	});
});

it('masks secrets before returning an unexpected write result without replay', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(
		Response.json({
			next: {
				api_key: key,
				token: 'unit-private-token',
				url: 'https://your.domain.com/?sig=private-value',
			},
			shortUrl: 7,
		}),
	);
	expect(await app().api.aliases.create({ body: createBody })).toEqual({
		ok: true,
		status: 200,
		body: {
			next: { url: 'https://your.domain.com/?sig=[REDACTED]' },
			shortUrl: 7,
		},
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('rejects an unknown nested request key without a fetch', async () => {
	const destinations = [{ url: 'https://YourDestination.com/usa', typo: true }];
	await expect(
		app().api.aliases.create({ body: { destinations } }),
	).rejects.toThrow(/unknown|unrecognized/i);
	expect(fetch).not.toHaveBeenCalled();
});

it('caps Retry-After and does not replay a write after a server failure', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json(
				{},
				{
					status: 429,
					headers: { 'Retry-After': '90' },
				},
			),
		)
		.mockResolvedValueOnce(Response.json({}, { status: 503 }));
	await expect(app().api.aliases.list({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 90000,
	});
	await expect(
		app().api.aliases.create({ body: createBody }),
	).rejects.toMatchObject({ status: 503 });
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('uses the default option with empty database keys, then prefers the stored key', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'shortenrest', 'default');
		const corsair = createCorsair({
			plugins: [shortenrest({ key })],
			database: db.db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await corsair.keys.shortenrest.issue_new_dek();
		await corsair.shortenrest.keys.issue_new_dek();
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(new Response(null, { status: 200 }))
			.mockResolvedValueOnce(Response.json({ aliases: [] }));
		expect(await corsair.shortenrest.api.aliases.list({})).toEqual({
			ok: true,
			status: 200,
		});
		wire('GET', 'https://api.shorten.rest/aliases/all');
		await corsair.shortenrest.keys.set_api_key('unit-stored-shortenrest');
		await corsair.shortenrest.api.aliases.list({});
		wire(
			'GET',
			'https://api.shorten.rest/aliases/all',
			undefined,
			'unit-stored-shortenrest',
		);
	} finally {
		db.cleanup();
	}
});

it('preserves phone-shaped aliases as identifiers in a listing', async () => {
	const aliases = ['212-555-0123'];
	jest.mocked(fetch).mockResolvedValueOnce(Response.json({ aliases }));
	expect(await app().api.aliases.list({})).toEqual({ aliases });
});

it('masks a caller-controlled parameter key during validation', async () => {
	const parameters = { 'client@private.test': 42 } as unknown as Record<
		string,
		string
	>;
	await expect(
		app().api.aliases.create({
			body: {
				...createBody,
				snippets: [{ id: 'tracking', parameters }],
			},
		}),
	).rejects.toThrow(/parameters\.\*.*expected string/);
	expect(fetch).not.toHaveBeenCalled();
});

it('rejects a broken response stream on reads and warns before retrying accepted writes', async () => {
	const interrupted = () =>
		new Response(
			new ReadableStream({
				start(controller) {
					controller.error(new Error('fixture stream interrupted'));
				},
			}),
		);
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(interrupted())
		.mockResolvedValueOnce(interrupted());
	await expect(app().api.aliases.list({})).rejects.toThrow(
		'Shorten.REST response body could not be read.',
	);
	await expect(
		app().api.aliases.create({ body: createBody }),
	).resolves.toMatchObject({
		ok: true,
		status: 200,
		body: { warning: expect.stringContaining('Check the provider') },
	});
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('redacts numeric and punctuation-only secrets from vendor text and numeric echoes', () => {
	const scrub = errorRedactor(['87654'], {
		options: { PIN: 63214, password: '!?%', limit: 42 },
	});
	expect(scrub('87654 63214 !?% %21%3F%25 42')).toBe(
		'[REDACTED] [REDACTED] [REDACTED] [REDACTED] 42',
	);
	expect(scrub('echo=' + encodeURIComponent('!?%'))).toBe('echo=[REDACTED]');
	expect(cleanVendorOutput({ result: 87654, count: 42 }, ['87654'])).toEqual({
		result: '[REDACTED]',
		count: 42,
	});
});

it('redacts the complete submitted text before rewriting URLs', () => {
	const value =
		'Appointment request for Test Person https://example.com/?token=opaque';
	const scrub = errorRedactor([], { content: value });
	expect(scrub('Invalid text: ' + value)).toBe('Invalid text: [REDACTED]');
	expect(scrub('See https://example.com/?token=opaque')).toBe(
		'See https://example.com/?token=[REDACTED]',
	);
});

it('preserves phone-shaped aliases in working short links', async () => {
	const shortUrl = 'https://go.example.com/212-555-0123';
	jest.mocked(fetch).mockResolvedValueOnce(Response.json({ shortUrl }));
	await expect(
		app().api.aliases.create({ body: createBody }),
	).resolves.toMatchObject({ shortUrl });
});

it('preserves query credential redaction when a submitted field matches the parameter name', () => {
	const ambiguous = errorRedactor([], { description: 'token' });
	expect(ambiguous('See https://example.com/?token=secret-value')).toBe(
		'See https://example.com/?[REDACTED]=[REDACTED]',
	);
	const encoded = errorRedactor(['!?%'], {});
	expect(encoded('Reflected %21%3f%25')).toBe('Reflected [REDACTED]');
});
