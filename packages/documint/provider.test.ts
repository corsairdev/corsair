import { createCorsair } from 'corsair/core';
import { documint } from './index';
import examples from './response-examples.json';

const accountApi = () =>
	createCorsair({ plugins: [documint({ key: 'mock-key' })] }).documint.api;
const templateId = '5f861bf738f0eb0017f70ba1';

afterEach(() => jest.restoreAllMocks());

it('sends the collection’s merge body directly and returns its published document', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(examples['documents.create']));
	const document = await accountApi().documents.create({
		id: templateId,
		preview: true,
		active: true,
		data: { test_var: 'test string' },
	});

	const [input, init] = fetch.mock.calls[0]!;
	expect(String(input)).toBe(
		'https://api.documint.me/1/templates/5f861bf738f0eb0017f70ba1/content?preview=true&active=true',
	);
	expect(init?.method).toBe('POST');
	expect(new Headers(init?.headers).get('api_key')).toBe('mock-key');
	expect(JSON.parse(String(init?.body))).toEqual({ test_var: 'test string' });
	expect(document.fileExtension).toBe('pdf');
	expect(document.url).toBe(examples['documents.create'].url);
});

it('preserves nested template data and sends explicit false flags', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(examples['documents.create']));
	const data = {
		customer: { name: 'Sample', notes: null },
		items: [{ quantity: 2 }, { quantity: 1 }],
	};
	await accountApi().documents.create({ id: templateId, active: false, data });
	expect(new URL(String(fetch.mock.calls[0]?.[0])).search).toBe(
		'?active=false',
	);
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual(data);
});

it('passes list search and page controls and parses the published template list', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(examples['templates.list']));
	const result = await accountApi().templates.list({
		limit: 25,
		page: 2,
		name: 'Sales Contract',
		select: 'id,name',
		sort: '-createdAt',
	});
	const url = new URL(String(fetch.mock.calls[0]?.[0]));
	expect(url.pathname).toBe('/1/templates');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '25',
		page: '2',
		name: 'Sales Contract',
		select: 'id,name',
		sort: '-createdAt',
	});
	expect(result.result?.[0]?.name).toBe('Sales Contract');
});

it('sends the documented template update and accepts an empty success', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(
		accountApi().templates.update({ id: templateId, name: 'Updated Template' }),
	).resolves.toEqual({ success: true });
	const [input, init] = fetch.mock.calls[0]!;
	expect(String(input)).toBe(
		'https://api.documint.me/1/templates/5f861bf738f0eb0017f70ba1',
	);
	expect(init?.method).toBe('PUT');
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Updated Template' });
});

it('rejects unknown operation fields before sending merge data', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const input = {
		id: templateId,
		data: { test_var: 'test string' },
		callback: 'https://example.com/callback',
	};
	await expect(accountApi().documents.create(input)).rejects.toThrow(
		'1 unknown field',
	);
	expect(fetch).not.toHaveBeenCalled();
});

it('keeps the provider’s unauthenticated error reason', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				code: 'UNAUTHORIZED',
				message:
					'Please sign in or provide valid API credentials to access this resource',
				status: 'error',
			},
			{ status: 401 },
		),
	);
	await expect(accountApi().templates.list({})).rejects.toThrow(
		'Please sign in or provide valid API credentials to access this resource',
	);
});

it.each([Infinity, -Infinity, NaN])(
	'rejects a non-finite number in nested merge data',
	async (total) => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			accountApi().documents.create({
				id: templateId,
				data: { line_items: [{ summary: { total } }] },
			}),
		).rejects.toThrow('Invalid input');
		expect(fetch).not.toHaveBeenCalled();
	},
);

it('keeps the sort field and the authentication error codes from the provider', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{
					code: 'INVALID_SORT_FIELD',
					message: 'Invalid sort field name',
					status: 'error',
				},
				{ status: 400 },
			),
		)
		.mockResolvedValueOnce(
			Response.json(
				{
					code: 'API_KEY_INVALID',
					message: 'Failed to authenticate API key',
					status: 'error',
				},
				{ status: 401 },
			),
		);
	await expect(
		accountApi().templates.list({ sort: 'name', select: 'name' }),
	).rejects.toThrow('Invalid sort field name (INVALID_SORT_FIELD)');
	await expect(accountApi().templates.list({})).rejects.toThrow(
		'Failed to authenticate API key (API_KEY_INVALID)',
	);
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('omits undefined properties in nested objects when serializing merge data', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(examples['documents.create']));
	await accountApi().documents.create({
		id: templateId,
		data: { customer: { name: 'Sample', notes: undefined } },
	});
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
		customer: { name: 'Sample' },
	});
});

it('gets a selected template and deletes it using the collection’s literal routes', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ result: { name: 'Sales Contract' } }),
		)
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const client = accountApi().templates;
	await expect(
		client.get({ id: templateId, select: 'name' }),
	).resolves.toHaveProperty('result.name', 'Sales Contract');
	await expect(client.delete({ id: templateId })).resolves.toEqual({
		success: true,
	});
	expect(fetch.mock.calls.map(([url, init]) => [url, init?.method])).toEqual([
		[
			'https://api.documint.me/1/templates/5f861bf738f0eb0017f70ba1?select=name',
			'GET',
		],
		['https://api.documint.me/1/templates/5f861bf738f0eb0017f70ba1', 'DELETE'],
	]);
});

it('scrubs merge values under names that also appear in API schemas or queries', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				code: 'INVALID_DATA',
				message: 'Rejected sample-customer, sample-sort and sample-select',
			},
			{ status: 400 },
		),
	);
	await expect(
		accountApi().documents.create({
			id: templateId,
			data: {
				schema: { type: 'object', customer: 'sample-customer' },
				sort: 'sample-sort',
				select: 'sample-select',
			},
		}),
	).rejects.toThrow('Rejected [REDACTED], [REDACTED] and [REDACTED]');
});

it('sends the documented template filter operators without escaping them as query keys', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(examples['templates.list']));
	await accountApi().templates.list({
		page: 2,
		name: '/.*test.*/ig',
		filters: [
			{ field: 'createdAt', operator: 'lt', value: '2025-01-01' },
			{ field: 'updatedAt', operator: 'gte', value: '2024-01-01' },
			{ field: 'name', operator: 'notIn', value: ['Draft & Notes', 'Test'] },
			{ field: 'description', operator: 'missing' },
			{ field: 'name', operator: 'regex', value: '/^(Sales|Legal)$/i' },
		],
	});
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://api.documint.me/1/templates?page=2&name=%2F.*test.*%2Fig&createdAt<2025-01-01&updatedAt>=2024-01-01&name!=Draft%20%26%20Notes,Test&!description&name=%2F%5E(Sales%7CLegal)%24%2Fi',
	);
});

it('scrubs echoed template filter data without erasing the filter field', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				code: 'INVALID_FILTER',
				message: 'Filter name rejects private-contract.',
				status: 'error',
			},
			{ status: 400 },
		),
	);
	const error: unknown = await accountApi()
		.templates.list({
			filters: [{ field: 'name', operator: 'ne', value: 'private-contract' }],
		})
		.catch((failure: unknown) => failure);
	expect(error).toHaveProperty(
		'message',
		'Documint 400: Filter name rejects [REDACTED]. (INVALID_FILTER)',
	);
	expect(JSON.stringify(error)).not.toContain('private-contract');
});

it('rejects a comma in equality and identifies the extra field on an existence filter', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		accountApi().templates.list({
			filters: [{ field: 'name', operator: 'eq', value: 'Smith, Jones NDA' }],
		}),
	).rejects.toThrow('filters.0.value');
	const invalidFilter = {
		field: 'description',
		operator: 'exists' as const,
		value: 'extra',
	};
	await expect(
		accountApi().templates.list({ filters: [invalidFilter] }),
	).rejects.toThrow('unknown field (value)');
	expect(fetch).not.toHaveBeenCalled();
});
