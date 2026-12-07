import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { prospeo } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const api = createCorsair({ plugins: [prospeo({ key: 'prospeo-fixture' })] })
	.prospeo.api;

afterEach(() => jest.restoreAllMocks());

function wire(
	url: string,
	method: string,
	response: unknown,
	body?: unknown,
	status = 200,
) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			expect(String(input)).toBe(url);
			expect(init?.method).toBe(method);
			expect(new Headers(init?.headers).get('X-KEY')).toBe('prospeo-fixture');
			if (body === undefined) expect(init?.body).toBeUndefined();
			else {
				expect(new Headers(init?.headers).get('Content-Type')).toBe(
					'application/json',
				);
				expect(JSON.parse(String(init?.body))).toEqual(body);
			}
			return Response.json(response, { status });
		});
}

it('reads the current plan and balance using the account key', async () => {
	const response = {
		error: false,
		response: {
			current_plan: 'STARTER',
			current_team_members: 1,
			remaining_credits: 99,
			used_credits: 1,
			next_quota_renewal_days: 25,
			next_quota_renewal_date: '2023-06-18 20:52:28+00:00',
		},
	};
	wire('https://api.prospeo.io/account-information', 'GET', response);
	await expect(api.account.get({})).resolves.toEqual(response);
});

it('paginates the company search without changing its filters', async () => {
	const filters = { company_industry: { include: ['Software Development'] } };
	const first = {
		error: false,
		free: false,
		results: [{ company: { name: 'Example Corp' } }],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_page: 2,
			total_count: 26,
		},
	};
	const second = {
		error: false,
		free: false,
		results: [{ company: { name: 'Example Labs' } }],
		pagination: {
			current_page: 2,
			per_page: 25,
			total_page: 2,
			total_count: 26,
		},
	};
	const fetchMock = wire(
		'https://api.prospeo.io/search-company',
		'POST',
		first,
		{ filters, page: 1 },
	);
	wire('https://api.prospeo.io/search-company', 'POST', second, {
		filters,
		page: 2,
	});
	const page = await api.companies.search({ filters, page: 1 });
	expect(page).toEqual(first);
	await expect(
		api.companies.search({
			filters,
			page: (page?.pagination?.current_page ?? 0) + 1,
		}),
	).resolves.toEqual(second);
	expect(fetchMock).toHaveBeenCalledTimes(2);
});

it('classifies the documented 400 invalid key response without leaking request data', async () => {
	wire(
		'https://api.prospeo.io/enrich-person',
		'POST',
		{
			error: true,
			error_code: 'INVALID_API_KEY',
			filter_error: 'private-fixture@example.test',
		},
		{ data: { email: 'private-fixture@example.test' } },
		400,
	);
	const result = api.people.enrich({
		data: { email: 'private-fixture@example.test' },
	});
	await expect(result).rejects.toBeInstanceOf(ApiError);
	await expect(result).rejects.toMatchObject({
		status: 400,
		message: 'Prospeo HTTP 400: INVALID_API_KEY',
		body: undefined,
	});
	await expect(result.catch(errorHandlers.AUTH_ERROR.match)).resolves.toBe(
		true,
	);
	await expect(
		result.catch((error: unknown) => JSON.stringify(error)),
	).resolves.not.toContain('private-fixture');
});

it('uses the documented location suggestion request', async () => {
	const body = { location_search: 'united states' };
	const response = {
		error: false,
		location_suggestions: [{ name: 'United States', type: 'COUNTRY' }],
		job_title_suggestions: null,
		technology_suggestions: null,
		industry_suggestions: null,
		naics_suggestions: null,
		sic_suggestions: null,
	};
	wire('https://api.prospeo.io/search-suggestions', 'POST', response, body);
	await expect(api.filters.suggest(body)).resolves.toEqual(response);
});

it('keeps the caller identifier on a synchronous company enrichment result', async () => {
	const body = {
		data: [{ identifier: 'record-1', company_website: 'example.org' }],
	};
	const response = {
		error: false,
		total_cost: 1,
		matched: [{ identifier: 'record-1', company: { name: 'Example' } }],
		not_matched: [],
		invalid_datapoints: [],
	};
	wire('https://api.prospeo.io/bulk-enrich-company', 'POST', response, body);
	await expect(api.companies.enrichMany(body)).resolves.toEqual(response);
});
