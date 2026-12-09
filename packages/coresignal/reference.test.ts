import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { coresignal } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const key = 'mock-coresignal-key';
const plugin = coresignal({ key });
const { api } = createCorsair({ plugins: [plugin] }).coresignal;

afterEach(() => jest.restoreAllMocks());

function mockWire(
	method: string,
	url: string,
	response: Response,
	body?: Record<string, unknown>,
) {
	return async (input: string | URL | Request, init?: RequestInit) => {
		expect(String(input)).toBe(url);
		expect(init?.method).toBe(method);
		expect(new Headers(init?.headers).get('apikey')).toBe(key);
		if (body) expect(JSON.parse(String(init?.body))).toEqual(body);
		else expect(init?.body).toBeUndefined();
		return response;
	};
}

it('collects the requested company fields with the tenant key', async () => {
	const data = { id: 3771705, company_name: 'Thermo Fisher Scientific' };
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			mockWire(
				'GET',
				'https://api.coresignal.com/cdapi/v2/company_multi_source/enrich?website=thermofisher.com&fields=id&fields=company_name',
				Response.json(data),
			),
		);
	await expect(
		api.companies.enrich({
			website: 'thermofisher.com',
			fields: ['id', 'company_name'],
		}),
	).resolves.toEqual(data);
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('uses the response cursor to fetch another page of company IDs', async () => {
	const query = {
		query_string: { query: '3D printing', default_field: 'description' },
	};
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			mockWire(
				'POST',
				'https://api.coresignal.com/cdapi/v2/company_multi_source/search/es_dsl?items_per_page=1',
				Response.json([3771705], {
					headers: {
						'x-next-page-after': '"2025-03-03",3771705',
						'x-total-pages': '2',
						'x-total-results': '2',
					},
				}),
				{ query },
			),
		)
		.mockImplementationOnce(
			mockWire(
				'POST',
				'https://api.coresignal.com/cdapi/v2/company_multi_source/search/es_dsl?items_per_page=1&after=%222025-03-03%22%2C3771705',
				Response.json([6428995], {
					headers: { 'x-total-pages': '2', 'x-total-results': '2' },
				}),
				{ query },
			),
		);
	const page = await api.companies.search({ query, items_per_page: 1 });
	expect(page).toEqual({
		items: [3771705],
		nextCursor: '"2025-03-03",3771705',
		totalPages: 2,
		totalResults: 2,
	});
	await expect(
		api.companies.search({ query, items_per_page: 1, after: page.nextCursor }),
	).resolves.toEqual({
		items: [6428995],
		nextCursor: null,
		totalPages: 2,
		totalResults: 2,
	});
	expect(fetchMock).toHaveBeenCalledTimes(2);
});

it('submits a bounded export and preserves its request ID', async () => {
	const body = {
		es_dsl_query: {
			query: { query_string: { query: 'New York', default_field: 'location' } },
		},
		limit: 3,
	};
	const data = { request_id: '433869ec-0a98-4dcd-9b13-db4df58260f5' };
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			mockWire(
				'POST',
				'https://api.coresignal.com/cdapi/v2/data_requests/job_multi_source/es_dsl',
				Response.json(data, { status: 201 }),
				body,
			),
		);
	await expect(api.jobs.startByQuery(body)).resolves.toEqual(data);
	await expect(api.jobs.startByQuery({ ...body, limit: 101 })).rejects.toThrow(
		'limit',
	);
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('deletes a subscription without sending a JSON body', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			mockWire(
				'DELETE',
				'https://api.coresignal.com/cdapi/v2/subscriptions/c8e295c0-2f85-473d-8bef-350526e6b30a',
				new Response(null, { status: 204 }),
			),
		);
	await expect(
		api.subscriptions.delete({
			subscription_id: 'c8e295c0-2f85-473d-8bef-350526e6b30a',
		}),
	).resolves.toEqual({ success: true });
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('maps Coresignal’s insufficient-credit response without retrying', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			mockWire(
				'GET',
				'https://api.coresignal.com/cdapi/v2/company_multi_source/collect/3771705',
				Response.json({ detail: 'Insufficient credits' }, { status: 402 }),
			),
		);
	const error = await api.companies
		.get({ company_id: 3771705 })
		.catch((failure: unknown) => failure);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 402,
		message: expect.stringContaining('Insufficient credits'),
	});
	expect(errorHandlers.BAD_REQUEST_ERROR.match(error as Error)).toBe(true);
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('does not retry a rate limit that asks the client to wait an hour', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			mockWire(
				'GET',
				'https://api.coresignal.com/cdapi/v2/company_multi_source/collect/3771705',
				Response.json(
					{ detail: 'Too many requests' },
					{ status: 429, headers: { 'Retry-After': '3600' } },
				),
			),
		);
	await expect(
		api.companies.get({ company_id: 3771705 }),
	).rejects.toMatchObject({ status: 429, retryAfter: 3600000 });
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('uses a named tenant’s stored key ahead of the default tenant’s factory key', async () => {
	const ctx = {
		tenantId: 'research',
		keys: { get_api_key: async () => 'mock-research-key' },
	} as Parameters<NonNullable<typeof plugin.keyBuilder>>[0];
	await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
		'mock-research-key',
	);
});
