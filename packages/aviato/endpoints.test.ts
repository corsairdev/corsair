import { createCorsair } from 'corsair/core';
import { downloadPublicFile } from 'corsair/http';
import { getAviatoOutputSchema } from './endpoints';
import type { AviatoOperationId } from './endpoints/operation-types';
import { aviato } from './index';
import samples from './response-examples.json';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const key = 'mock-aviato-key';
const plugin = aviato({ key });
const { api } = createCorsair({ plugins: [plugin] }).aviato;
let fetchMock: jest.SpyInstance<
	ReturnType<typeof fetch>,
	Parameters<typeof fetch>
>;

beforeEach(() => {
	fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected fetch in a build-only test'));
});
afterEach(() => jest.restoreAllMocks());

function wire(
	method: string,
	path: string,
	response: unknown,
	payload?: unknown,
	init?: ResponseInit,
) {
	return async (url: string | URL | Request, request?: RequestInit) => {
		expect(String(url)).toBe(`https://data.api.aviato.co${path}`);
		expect(request?.method).toBe(method);
		expect(request?.redirect).toBe('manual');
		expect(new Headers(request?.headers).get('Authorization')).toBe(
			`Bearer ${key}`,
		);
		if (payload === undefined) expect(request?.body).toBeUndefined();
		else {
			expect(new Headers(request?.headers).get('Content-Type')).toBe(
				'application/json',
			);
			expect(JSON.parse(String(request?.body))).toEqual(payload);
		}
		return Response.json(response, init);
	};
}

function responseExample(id: AviatoOperationId): unknown {
	const sample = samples.find((item) => item.id === id);
	if (!sample) throw new Error(`Missing response example for ${id}`);
	return sample.response;
}

it.each(samples)('parses the published $id response', ({ id, response }) => {
	expect(
		getAviatoOutputSchema(id).safeParse(response).error?.issues ?? [],
	).toEqual([]);
});

it('reads credits from the billing endpoint', async () => {
	fetchMock.mockImplementationOnce(
		wire('GET', '/billing/balance', { balance: 1.1, lastTopupBalance: 1.1 }),
	);
	await expect(api.billing.getBalance({})).resolves.toMatchObject({
		balance: 1.1,
	});
});

it.each([
	[
		'company',
		'/company/search',
		api.companies.search,
		'companies.search',
		{ description: { operation: 'fts', value: 'artificial intelligence' } },
	],
	[
		'person',
		'/person/search',
		api.people.search,
		'people.search',
		{ headline: { operation: 'fts', value: 'software engineer' } },
	],
] as const)(
	'posts a %s DSL filter body',
	async (_, path, search, id, filter) => {
		const dsl = { filters: [filter], limit: 10, offset: 0 };
		fetchMock.mockImplementationOnce(
			wire('POST', path, responseExample(id), { dsl }),
		);
		await expect(search({ dsl })).resolves.toHaveProperty('items');
	},
);

it('posts bulk company lookups using the documented JSON object', async () => {
	const values = {
		lookups: [{ linkedinURL: 'https://www.linkedin.com/company/google' }],
	};
	fetchMock.mockImplementationOnce(
		wire(
			'POST',
			'/company/bulk-enrich',
			responseExample('companies.enrichBulk'),
			values,
		),
	);
	await expect(api.companies.enrichBulk(values)).resolves.toHaveProperty(
		'companies.0.lookupSuccessful',
		true,
	);
});

it('posts bulk person lookups in preview mode', async () => {
	const values = { lookups: [{ id: 'personID' }], preview: true };
	fetchMock.mockImplementationOnce(
		wire(
			'POST',
			'/person/bulk/enrich',
			responseExample('people.enrichBulk'),
			values,
		),
	);
	await expect(api.people.enrichBulk(values)).resolves.toHaveProperty(
		'0.lookupSuccessful',
		true,
	);
});

it('posts bulk contact lookups with the documented work filter', async () => {
	const values = { lookups: [{ id: 'personID' }], type: 'work' as const };
	fetchMock.mockImplementationOnce(
		wire(
			'POST',
			'/person/bulk/contact-info',
			responseExample('people.getContactInfoBulk'),
			values,
		),
	);
	await expect(api.people.getContactInfoBulk(values)).resolves.toHaveProperty(
		'0.lookupSuccessful',
		true,
	);
});

it('rejects unexpected nested fields and batches larger than the documented cap', async () => {
	await expect(
		api.people.enrichBulk({
			lookups: Array.from({ length: 21 }, () => ({ id: 'personID' })),
		}),
	).rejects.toThrow('lookups');
	await expect(
		api.people.enrichBulk({
			lookups: [{ id: 'personID', other: true } as never],
		}),
	).rejects.toThrow('lookups');
	expect(fetchMock).not.toHaveBeenCalled();
});

it(
	'retries a search admission error with Retry-After',
	async () => {
		const data = responseExample('people.searchSimple');
		const path = '/person/simple/search?page=1&perPage=1';
		fetchMock
			.mockImplementationOnce(
				wire('GET', path, null, undefined, {
					status: 429,
					headers: { 'Retry-After': '0' },
				}),
			)
			.mockImplementationOnce(wire('GET', path, data));
		await expect(
			api.people.searchSimple({ page: 1, perPage: 1 }),
		).resolves.toEqual(data);
		expect(fetchMock).toHaveBeenCalledTimes(2);
	},
	process.env.CI ? 10_000 : 5_000,
);

it('keeps vendor error reasons while masking the key and echo', async () => {
	fetchMock.mockImplementationOnce(
		wire(
			'GET',
			'/company/enrich?website=example.com',
			{
				message:
					'website example.com was rejected for mock-aviato-key, account owner Jane Doe',
			},
			undefined,
			{ status: 400 },
		),
	);
	const error = await api.companies
		.enrich({ website: 'example.com' })
		.catch((failure: unknown) => failure);
	expect(error).toMatchObject({
		status: 400,
		body: {
			message:
				'website [REDACTED] was rejected for [REDACTED], account owner Jane Doe',
		},
	});
});

it('prefers the scoped tenant key and uses the factory key only for the default tenant', async () => {
	const endpoint = plugin.keyBuilder;
	const ctx = {
		tenantId: 'marketing',
		keys: { get_api_key: async () => 'mock-tenant-key' },
	} as Parameters<NonNullable<typeof plugin.keyBuilder>>[0];
	await expect(endpoint?.(ctx, 'endpoint')).resolves.toBe('mock-tenant-key');
	await expect(
		endpoint?.(
			{ tenantId: 'marketing' } as Parameters<
				NonNullable<typeof plugin.keyBuilder>
			>[0],
			'endpoint',
		),
	).rejects.toThrow();
});

it('keeps enum values in a provider validation reason and joins platforms with commas', async () => {
	fetchMock.mockImplementationOnce(
		wire(
			'GET',
			'/person/ad-email-hashes?platforms=google%2Cmeta&id=personID',
			{ message: 'google, meta and reddit are allowed for personID' },
			undefined,
			{ status: 400 },
		),
	);
	await expect(
		api.people.getAdEmailHashes({
			id: 'personID',
			platforms: ['google', 'meta'],
		}),
	).rejects.toThrow('google, meta and reddit are allowed for [REDACTED]');
});

it('downloads export bytes without exposing the signed URL', async () => {
	const url =
		'https://download.example.com/export.csv?X-Amz-Signature=fake-signature';
	jest.mocked(downloadPublicFile).mockResolvedValueOnce({
		url,
		bytes: Buffer.from('a,b'),
		contentType: 'text/csv',
	});
	fetchMock.mockImplementationOnce(
		wire('GET', '/exports/exportID/download-url?chunk=chunk&expiry=10', url),
	);
	const result = await api.exports.downloadChunk({
		exportID: 'exportID',
		chunk: 'chunk',
	});
	expect(result).toMatchObject({ contentType: 'text/csv', byteLength: 3 });
	expect(result).not.toHaveProperty('url');
	expect(downloadPublicFile).toHaveBeenCalledWith(url, {
		maxBytes: 26214400,
		timeoutMs: 60000,
	});
});

it('retries the documented 503 for search admission', async () => {
	const path = '/person/simple/search?page=1&perPage=1';
	const data = responseExample('people.searchSimple');
	fetchMock
		.mockImplementationOnce(
			wire(
				'GET',
				path,
				{
					message:
						'Search admission or invocation is temporarily unavailable. Retry later.',
				},
				undefined,
				{ status: 503, headers: { 'Retry-After': '0' } },
			),
		)
		.mockImplementationOnce(wire('GET', path, data));
	await expect(
		api.people.searchSimple({ page: 1, perPage: 1 }),
	).resolves.toEqual(data);
	expect(fetchMock).toHaveBeenCalledTimes(2);
});

it('omits signature parameters from the export links listing', async () => {
	fetchMock.mockImplementationOnce(
		wire('GET', '/exports/exportID/download-urls?expiry=10', [
			'https://download.example.com/export.csv?X-Amz-Signature=fake-signature',
		]),
	);
	await expect(
		api.exports.getLinks({ exportID: 'exportID', expiry: 10 }),
	).resolves.toEqual(['https://download.example.com/export.csv']);
	expect(downloadPublicFile).not.toHaveBeenCalled();
});

it('keeps DSL operator and support text when short country values are sent', async () => {
	const dsl = {
		offset: 0,
		limit: 5,
		filters: [{ country: { operation: 'in', value: ['US', 'IN'] } }],
	} as const;
	const message =
		'operation in is not supported. Let us know at support@aviato.co.';
	fetchMock.mockResolvedValueOnce(Response.json({ message }, { status: 400 }));
	await expect(api.companies.search({ dsl } as never)).rejects.toThrow(message);
});

it('keeps the plain-text unauthorized reason', async () => {
	fetchMock.mockResolvedValueOnce(
		new Response('Unauthorized', {
			status: 401,
			headers: { 'Content-Type': 'text/plain' },
		}),
	);
	await expect(api.billing.getBalance({})).rejects.toThrow(
		'Aviato HTTP 401: Unauthorized',
	);
});

it.each([
	'Could not download the file (403).',
	'Download timed out.',
	'File is larger than the 25 MiB limit.',
])('keeps the asset failure reason %s', async (reason) => {
	const url =
		'https://download.example.com/export.csv?X-Amz-Signature=fake-signature';
	fetchMock.mockResolvedValueOnce(Response.json(url));
	jest.mocked(downloadPublicFile).mockRejectedValueOnce(new Error(reason));
	await expect(
		api.exports.downloadChunk({ exportID: 'exportID', chunk: 'chunk' }),
	).rejects.toThrow(reason);
});

it('keeps the reason of a timeout raised in another realm', async () => {
	const url =
		'https://download.example.com/export.csv?X-Amz-Signature=fake-signature';
	fetchMock.mockResolvedValueOnce(Response.json(url));
	// A DOMException from another realm fails `instanceof Error` here.
	jest.mocked(downloadPublicFile).mockRejectedValueOnce({
		name: 'TimeoutError',
		message: `The operation was aborted due to timeout fetching ${url}`,
	});
	await expect(
		api.exports.downloadChunk({ exportID: 'exportID', chunk: 'chunk' }),
	).rejects.toThrow(
		'The operation was aborted due to timeout fetching [REDACTED]',
	);
});

it('preserves an invalid storage redirect reason without retaining its signed URL', async () => {
	const url =
		'https://downloads.example.com/export.csv?X-Amz-Signature=synthetic';
	const invalid = Object.assign(new TypeError('Invalid URL'), {
		code: 'ERR_INVALID_URL',
		base: url,
	});
	jest.mocked(downloadPublicFile).mockRejectedValueOnce(invalid);
	fetchMock.mockResolvedValueOnce(Response.json(url));
	const error = await api.exports
		.downloadChunk({ exportID: 'exportID', chunk: 'chunk' })
		.catch((failure: unknown) => failure);
	expect(error).toMatchObject({
		message: 'Aviato storage returned an invalid redirect URL.',
	});
	expect(error).not.toHaveProperty('base');
	expect(error).not.toHaveProperty('cause');
});

it('reports all allowed search DSL fields when an unknown nested field is sent', async () => {
	await expect(
		api.companies.search({
			dsl: {
				offset: 0,
				limit: 5,
				filters: [{ country: { operation: 'in', value: ['US'] } }],
				bogus: 1,
			},
		} as never),
	).rejects.toMatchObject({
		message:
			'Invalid Aviato input for companies.search: dsl: 1 unknown field; dsl takes offset, limit, sort, nameQuery, filters',
	});
	expect(fetchMock).not.toHaveBeenCalled();
});

it('reports the full set of allowed filter operators', async () => {
	await expect(
		api.companies.search({
			dsl: {
				offset: 0,
				limit: 5,
				filters: [{ country: { operation: 'equals', value: ['US'] } }],
			},
		} as never),
	).rejects.toMatchObject({
		message:
			'Invalid Aviato input for companies.search: dsl.filters.0.<key>.operation: Invalid option: expected one of "eq"|"lt"|"lte"|"gt"|"gte"|"noteq"|"fts"|"in"|"notin"|"geowithin"|"textcontains"',
	});
	expect(fetchMock).not.toHaveBeenCalled();
});

it('strips both Google and Azure storage signatures from export links', async () => {
	fetchMock.mockResolvedValueOnce(
		Response.json([
			'https://storage.example.com/report.csv?X-Goog-Signature=synthetic&X-Goog-Credential=synthetic',
			'https://blob.example.com/report.csv?sig=synthetic&se=2030-01-01&sp=r&sv=2023-11-03',
		]),
	);
	await expect(
		api.exports.getLinks({ exportID: 'exportID', expiry: 60 }),
	).resolves.toEqual([
		'https://storage.example.com/report.csv',
		'https://blob.example.com/report.csv',
	]);
});

it.each([
	[
		'an identifier',
		() => api.companies.enrich({ id: ' ', linkedinID: 'acme-inc' } as never),
	],
	[
		'a person name',
		() =>
			api.people.searchSimple({
				page: 1,
				perPage: 10,
				fullName: ' ',
			} as never),
	],
])(
	'keeps the vendor reason whole when %s is a lone space',
	async (_label, call) => {
		fetchMock.mockResolvedValueOnce(
			Response.json(
				{ message: 'Invalid value: "" (empty) - add a value, then retry.' },
				{ status: 400 },
			),
		);
		await expect(call()).rejects.toMatchObject({
			message:
				'Aviato HTTP 400: Invalid value: "" (empty) - add a value, then retry.',
		});
		expect(fetchMock).toHaveBeenCalledTimes(1);
	},
);

it('masks a caller subdomain of the Aviato domain but keeps its docs host', async () => {
	fetchMock.mockImplementationOnce(
		wire(
			'GET',
			'/company/enrich?website=customer.aviato.co',
			{
				message:
					'website customer.aviato.co was not found; see https://docs.aviato.co/errors',
			},
			undefined,
			{ status: 400 },
		),
	);
	const error = await api.companies
		.enrich({ website: 'customer.aviato.co' })
		.catch((failure: unknown) => failure);
	expect(error).toMatchObject({
		status: 400,
		body: {
			message:
				'website [REDACTED] was not found; see https://docs.aviato.co/errors',
		},
	});
});
