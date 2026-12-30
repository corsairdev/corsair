import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { StatsigContext } from './index';
import { createStatsigOperation } from './index';

const ctx = {
	key: 'statsig-console-fixture',
	options: {},
	$getAccountId: async () => 'test-account',
} as StatsigContext;
const gate = {
	id: 'a_gate',
	name: 'A Gate',
	description: 'description',
	isEnabled: true,
	rules: [],
};
afterEach(() => jest.restoreAllMocks());

it('follows the next-page number in the Console API response', async () => {
	const first = {
		message: 'Gates listed successfully.',
		data: [gate],
		pagination: {
			all: '',
			itemsPerPage: 1,
			nextPage: 'https://statsigapi.net/console/v1/gates?page=2&limit=1',
			pageNumber: 1,
			previousPage: null,
			totalItems: 2,
		},
	};
	const last = {
		message: 'Gates listed successfully.',
		data: [],
		pagination: { ...first.pagination, nextPage: null, pageNumber: 2 },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(last));
	const list = createStatsigOperation('gates.list');
	const result = await list(ctx, { limit: 1, page: 1 });
	expect(result).toEqual(first);
	if (!result?.pagination?.nextPage)
		throw new Error('Expected a Statsig next page URL');
	const page = Number(
		new URL(result.pagination.nextPage).searchParams.get('page'),
	);
	await expect(list(ctx, { limit: 1, page })).resolves.toEqual(last);
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://statsigapi.net/console/v1/gates?limit=1&page=1',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://statsigapi.net/console/v1/gates?limit=1&page=2',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('classifies the documented forbidden-resource body', async () => {
	const body = { status: 403, message: 'Forbidden resource' };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(body, { status: 403 }));
	const outcome = await createStatsigOperation('gates.list')(ctx, {}).catch(
		(error: unknown) => error,
	);
	expect(fetch).toHaveBeenCalledWith(
		'https://statsigapi.net/console/v1/gates',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(outcome).toBeInstanceOf(ApiError);
	expect(outcome).toMatchObject({
		status: 403,
		message: 'Statsig 403: Forbidden resource',
	});
	expect(errorHandlers.AUTH_ERROR.match(outcome as Error)).toBe(true);
});

it('creates a disabled gate using the documented Console API fields', async () => {
	const answer = {
		message: 'Gate created successfully.',
		data: { ...gate, isEnabled: false },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(answer, { status: 201 }));
	await expect(
		createStatsigOperation('gates.create')(ctx, {
			name: 'A Gate',
			isEnabled: false,
			description: 'description',
		}),
	).resolves.toEqual(answer);
	expect(fetch).toHaveBeenCalledWith(
		'https://statsigapi.net/console/v1/gates',
		expect.objectContaining({
			method: 'POST',
			body: '{"name":"A Gate","isEnabled":false,"description":"description"}',
		}),
	);
});

it('deletes a named feature gate and preserves the documented success body', async () => {
	const body = { message: 'Gate deleted successfully.' };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(body));
	await expect(
		createStatsigOperation('gates.delete')(ctx, { id: 'a_gate' }),
	).resolves.toEqual(body);
	expect(fetch).toHaveBeenCalledWith(
		'https://statsigapi.net/console/v1/gates/a_gate',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('sends the Console API key and version on the documented gate read', async () => {
	const body = { message: 'Gate read successfully.', data: gate };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(body));
	await expect(
		createStatsigOperation('gates.get')(ctx, { id: 'a_gate' }),
	).resolves.toEqual(body);
	expect(fetch).toHaveBeenCalledWith(
		'https://statsigapi.net/console/v1/gates/a_gate',
		expect.objectContaining({ method: 'GET' }),
	);
	const headers = new Headers(fetch.mock.calls[0]?.[1]?.headers);
	expect(headers.get('STATSIG-API-KEY')).toBe('statsig-console-fixture');
	expect(headers.get('STATSIG-API-VERSION')).toBe('20240601');
});
