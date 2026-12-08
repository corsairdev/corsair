import { errorHandlers } from './error-handlers';
import type { FloatContext } from './index';
import { createFloatOperation } from './index';

const context = {
	key: 'float-test-token',
	options: {},
	$getAccountId: async () => 'test-account',
} as FloatContext;

afterEach(() => jest.restoreAllMocks());

it('uses the numbered page headers to fetch the next list page', async () => {
	const first = [{ people_id: 12345, name: 'Sarah-Jane Smith' }];
	const second = [{ people_id: 12346, name: 'Rae Stone' }];
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(first, {
				headers: {
					'X-Pagination-Current-Page': '1',
					'X-Pagination-Page-Count': '2',
				},
			}),
		)
		.mockResolvedValueOnce(
			Response.json(second, {
				headers: {
					'X-Pagination-Current-Page': '2',
					'X-Pagination-Page-Count': '2',
				},
			}),
		);
	const list = createFloatOperation('people.list');
	const page = await list(context, { page: 1, perPage: 1 });
	expect(page).toEqual({ items: first, nextCursor: '2' });
	if (!page.nextCursor) throw new Error('Float did not return the next page');
	await expect(
		list(context, { page: page.nextCursor, perPage: 1 }),
	).resolves.toEqual({ items: second, nextCursor: null });
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://api.float.com/v3/people?page=1&per-page=1',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://api.float.com/v3/people?page=2&per-page=1',
		expect.objectContaining({ method: 'GET' }),
	);
	const headers = new Headers(fetch.mock.calls[0]?.[1]?.headers);
	expect(headers.get('authorization')).toBe('Bearer float-test-token');
	expect(headers.get('user-agent')).toBe('Corsair SDK (support@corsair.dev)');
});

it('uses the documented JSON body to add a person', async () => {
	const person = { people_id: 12345, name: 'Sarah-Jane Smith' };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(person, { status: 201 }));
	await expect(
		createFloatOperation('people.create')(context, {
			name: 'Sarah-Jane Smith',
		}),
	).resolves.toEqual(person);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.float.com/v3/people',
		expect.objectContaining({
			method: 'POST',
			body: '{"name":"Sarah-Jane Smith"}',
		}),
	);
});

it('accepts the documented empty delete response', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await expect(
		createFloatOperation('people.delete')(context, { people_id: 12345 }),
	).resolves.toEqual({ success: true });
	expect(fetch).toHaveBeenCalledWith(
		'https://api.float.com/v3/people/12345',
		expect.objectContaining({ method: 'DELETE' }),
	);
});

it('maps an unauthorized response and retains its provider diagnostics', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json({ message: 'Unauthorized' }, { status: 401 }),
		);
	const error = await createFloatOperation('people.list')(context, {}).catch(
		(value: unknown) => value,
	);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.float.com/v3/people',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(error).toMatchObject({
		status: 401,
		message: 'Float 401: Unauthorized',
	});
	expect(errorHandlers.AUTH_ERROR.match(error as Error)).toBe(true);
});

it('builds the documented date-filtered allocation URL', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json([]));
	await createFloatOperation('allocations.list')(context, {
		start_date: '2017-04-01',
		end_date: '2017-06-01',
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://api.float.com/v3/tasks?start_date=2017-04-01&end_date=2017-06-01',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('preserves the Delete Log cursor and has-more flag', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ data: [] },
				{
					headers: {
						'X-Pagination-Next-Cursor': 'MTIzNDU=',
						'X-Pagination-Has-More': 'true',
					},
				},
			),
		)
		.mockResolvedValueOnce(
			Response.json(
				{ data: [] },
				{
					headers: {
						'X-Pagination-Has-More': 'false',
					},
				},
			),
		);
	const operation = createFloatOperation('deleted.tasks.list');
	const first = await operation(context, { limit: 50 });
	expect(first).toEqual({ data: [], nextCursor: 'MTIzNDU=', hasMore: true });
	if (!first.nextCursor)
		throw new Error('Float did not return a Delete Log cursor');
	await expect(
		operation(context, { cursor: first.nextCursor, limit: 50 }),
	).resolves.toEqual({ data: [], nextCursor: null, hasMore: false });
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		expect.stringMatching(/^https:\/\/api\.float\.com\/v3\/deleted\/tasks\?/),
		expect.objectContaining({ method: 'GET' }),
	);
	const url = new URL(String(fetch.mock.calls[1]?.[0]));
	expect(url.searchParams.get('cursor')).toBe('MTIzNDU=');
	expect(url.searchParams.get('limit')).toBe('50');
});

it('sends a writable JSON body for a documented client PATCH', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ client_id: 7, name: 'Northwind' }));
	await expect(
		createFloatOperation('clients.update')(context, {
			client_id: 7,
			name: 'Northwind',
		}),
	).resolves.toEqual({
		client_id: 7,
		name: 'Northwind',
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://api.float.com/v3/clients/7',
		expect.objectContaining({
			method: 'PATCH',
			body: '{"name":"Northwind"}',
		}),
	);
});

it('returns an empty status page only for the documented no-content response', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await expect(
		createFloatOperation('statuses.list')(context, {}),
	).resolves.toEqual({ items: [], nextCursor: null });
});

it('rejects a numbered page before the documented first page', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		createFloatOperation('clients.list')(context, { page: 0 }),
	).rejects.toThrow(/page/);
	await expect(
		createFloatOperation('clients.list')(context, { page: '0' }),
	).rejects.toThrow(/page/);
	expect(fetch).not.toHaveBeenCalled();
});
